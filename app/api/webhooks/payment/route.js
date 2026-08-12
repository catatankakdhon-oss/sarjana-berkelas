import { createClient } from '@supabase/supabase-js';

// Menggunakan Service Role Key agar server memiliki hak akses memperbarui profil user
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  try {
    const body = await req.json();

    // Cek apakah status transaksi berstatus LUNAS (settlement atau PAID)
    if (body.transaction_status === 'settlement' || body.status === 'PAID') {
      const orderId = body.order_id;

      // 1. Cari data transaksi di tabel transactions
      const { data: transaction, error: txError } = await supabase
        .from('transactions')
        .select('*')
        .eq('order_id', orderId)
        .single();

      if (transaction) {
        // 2. Hitung penambahan masa aktif berdasarkan paket
        let addDays = 90; // Default Paket 3 Bulan
        if (transaction.tier === '6_month') addDays = 180; // Paket 6 Bulan
        if (transaction.tier === '12_month') addDays = 365; // Paket 12 Bulan

        const now = new Date();
        const expiresAt = new Date(now.setDate(now.getDate() + addDays));

        // 3. Update status transaksi menjadi PAID
        await supabase
          .from('transactions')
          .update({ status: 'PAID' })
          .eq('order_id', orderId);

        // 4. Update profil pengguna menjadi Member Aktif dan perbarui tanggal kadaluwarsa
        await supabase
          .from('profiles')
          .update({
            is_subscribed: true,
            subscription_tier: transaction.tier,
            subscription_expires_at: expiresAt.toISOString()
          })
          .eq('id', transaction.user_id);

        return Response.json({ success: true, message: 'Langganan berhasil diaktifkan' });
      }
    }

    return Response.json({ message: 'Notikasi diterima tetapi diabaikan (belum lunas)' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}