'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    site_title: '',
    hero_headline: '',
    hero_subtitle: '',
    announcement_text: '',
    is_announcement_active: true,
    instagram_url: '',
    whatsapp_url: '',
    contact_email: '',
    about_text: '',
    price_3_month: 60000,
    price_6_month: 110000,
    price_12_month: 200000,
    enable_watermark: true,
    watermark_text: '',
    enable_anti_copy: true,
    about_page_content: '',
    terms_page_content: '',
    privacy_page_content: '',
    is_maintenance_mode: false,
  });

  useEffect(() => {
    async function fetchSettings() {
      const { data, error } = await supabase.from('settings').select('*').eq('id', 1).single();
      if (data) setForm(data);
      setLoading(false);
    }
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const { error } = await supabase
      .from('settings')
      .update({ ...form, updated_at: new Date().toISOString() })
      .eq('id', 1);

    setSaving(false);
    if (error) {
      setMessage('Gagal menyimpan perubahan: ' + error.message);
    } else {
      setMessage('Pengaturan berhasil diperbarui!');
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-[#003366]">Memuat Pengaturan Admin...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#003366]">Pusat Kendali Admin</h1>
          <p className="text-sm text-gray-500">Kelola Pengaturan Situs, Branding, & Fitur Platform</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-[#0066CC] hover:bg-[#003366] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition shadow"
        >
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-lg mb-6 text-sm font-medium ${message.includes('Gagal') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-800'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* TABEL 1: BRANDING & LANDING PAGE */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-[#003366] border-b pb-2">1. Branding & Teks Utama</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Judul Situs</label>
              <input
                type="text"
                name="site_title"
                value={form.site_title || ''}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Headline Utama (Hero)</label>
              <input
                type="text"
                name="hero_headline"
                value={form.hero_headline || ''}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Subtitle Beranda</label>
            <input
              type="text"
              name="hero_subtitle"
              value={form.hero_subtitle || ''}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-md text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Teks Bilah Pengumuman (Banner)</label>
            <input
              type="text"
              name="announcement_text"
              value={form.announcement_text || ''}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-md text-sm"
            />
          </div>
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="is_announcement_active"
              name="is_announcement_active"
              checked={form.is_announcement_active || false}
              onChange={handleChange}
              className="w-4 h-4 text-[#0066CC]"
            />
            <label htmlFor="is_announcement_active" className="text-sm text-gray-700 font-medium">
              Tampilkan Bilah Pengumuman di Atas Web
            </label>
          </div>
        </div>

        {/* TABEL 2: HARGA BERLANGGANAN */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-[#003366] border-b pb-2">2. Pengaturan Harga Paket Langganan (Rp)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Paket 3 Bulan (Rp)</label>
              <input
                type="number"
                name="price_3_month"
                value={form.price_3_month || 0}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Paket 6 Bulan (Rp)</label>
              <input
                type="number"
                name="price_6_month"
                value={form.price_6_month || 0}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Paket 12 Bulan (Rp)</label>
              <input
                type="number"
                name="price_12_month"
                value={form.price_12_month || 0}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
          </div>
        </div>

        {/* TABEL 3: KEAMANAN & PROTECTION */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-[#003366] border-b pb-2">3. Proteksi Hak Cipta & Keamanan</h2>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Teks Watermark Khusus</label>
            <input
              type="text"
              name="watermark_text"
              value={form.watermark_text || ''}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-md text-sm"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                name="enable_watermark"
                checked={form.enable_watermark || false}
                onChange={handleChange}
                className="w-4 h-4 text-[#0066CC]"
              />
              Aktifkan Watermark Transparan
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                name="enable_anti_copy"
                checked={form.enable_anti_copy || false}
                onChange={handleChange}
                className="w-4 h-4 text-[#0066CC]"
              />
              Aktifkan Proteksi Anti Copy & Klik Kanan
            </label>
            <label className="flex items-center gap-2 text-sm text-red-600 font-bold">
              <input
                type="checkbox"
                name="is_maintenance_mode"
                checked={form.is_maintenance_mode || false}
                onChange={handleChange}
                className="w-4 h-4 text-red-600"
              />
              Aktifkan Mode Perbaikan (Maintenance Mode)
            </label>
          </div>
        </div>

        {/* TABEL 4: SOSIAL MEDIA & KONTAK */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-[#003366] border-b pb-2">4. Kontak & Media Sosial</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">URL Instagram</label>
              <input
                type="text"
                name="instagram_url"
                value={form.instagram_url || ''}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Link WhatsApp</label>
              <input
                type="text"
                name="whatsapp_url"
                value={form.whatsapp_url || ''}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Email Kontak</label>
              <input
                type="text"
                name="contact_email"
                value={form.contact_email || ''}
                onChange={handleChange}
                className="w-full p-2.5 border rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}