import { createClient } from '@supabase/supabase-js';

export async function POST(req) {
  try {
    const { userId, bookId, chapterIndex } = await req.json();
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    // 1. Verifikasi Status Wajib Login
    if (!userId) {
      return Response.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Silakan login terlebih dahulu untuk membaca.' },
        { status: 401 }
      );
    }

    // 2. Ambil data karya dari tabel books
    const { data: book, error: bookError } = await supabase
      .from('books')
      .select('*')
      .eq('id', bookId)
      .single();

    if (!book) {
      return Response.json({ success: false, message: 'Karya tidak ditemukan' }, { status: 404 });
    }

    // 3. Jika Karya Berstatus GRATIS (cukup terverifikasi login)
    if (book.is_free) {
      return Response.json({ success: true, book });
    }

    // 4. Jika Karya Khusus Member: Periksa tanggal kadaluwarsa langganan
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    const now = new Date();
    const expiresAt = new Date(profile?.subscription_expires_at);

    const isAccessValid = profile?.is_subscribed && expiresAt > now;

    // Jika masa langganan sudah habis (Auto-Lock Guard)
    if (!isAccessValid) {
      if (profile?.is_subscribed && expiresAt <= now) {
        // Otomatis matikan status langganan di database jika sudah melewati masa berlaku
        await supabase
          .from('profiles')
          .update({ is_subscribed: false })
          .eq('id', userId);
      }

      return Response.json(
        { success: false, error: 'EXPIRED', message: 'Masa berlangganan Anda telah habis.' },
        { status: 403 }
      );
    }

    // 5. Jika Mode Upload PDF, buatkan URL Sementara (Signed URL 60 menit) dari Private Storage
    if (book.upload_mode === 'pdf') {
      const { data: signedUrlData, error: urlError } = await supabase.storage
        .from('books-pdf')
        .createSignedUrl(book.pdf_path, 3600); // URL berlaku 1 jam

      if (urlError) {
        return Response.json({ success: false, message: 'Gagal memuat file PDF' }, { status: 500 });
      }

      return Response.json({ success: true, upload_mode: 'pdf', pdfSignedUrl: signedUrlData.signedUrl });
    }

    // 6. Jika Mode Teks biasa, kirimkan konten teks bab yang diminta
    return Response.json({
      success: true,
      upload_mode: 'text',
      content: book.content ? book.content[chapterIndex || 0] : ''
    });

  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}