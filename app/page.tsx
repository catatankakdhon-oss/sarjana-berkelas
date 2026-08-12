'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import RealtimeClock from '@/components/RealtimeClock';
import NewBadge from '@/components/NewBadge';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function HomePage() {
  const [settings, setSettings] = useState({});
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      // Ambil Pengaturan Web
      const { data: settingsData } = await supabase.from('settings').select('*').eq('id', 1).single();
      if (settingsData) setSettings(settingsData);

      // Ambil Daftar Karya/Ebook
      const { data: booksData } = await supabase.from('books').select('*').order('created_at', { ascending: false });
      if (booksData) setBooks(booksData);

      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-[#003366] font-semibold">
        Memuat Sarjana Berkelas...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* BILAH PENGUMUMAN (ANNOUNCEMENT BAR) */}
      {settings.is_announcement_active && settings.announcement_text && (
        <div className="bg-[#003366] text-white text-xs py-2 px-4 text-center font-medium shadow-inner">
          📢 {settings.announcement_text}
        </div>
      )}

      {/* HEADER / NAVBAR */}
      <header className="bg-white border-b border-[#E6F2FF] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-[#003366] tracking-tight">
            {settings.site_title || 'Sarjana Berkelas'}
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/settings"
              className="text-xs font-semibold text-[#0066CC] hover:text-[#003366] transition"
            >
              Panel Admin
            </Link>
            <Link
              href="/membership"
              className="bg-[#0066CC] hover:bg-[#003366] text-white text-xs px-4 py-2 rounded-full font-semibold transition shadow-sm"
            >
              Berlangganan
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <main className="mb-auto">
        <section className="max-w-4xl mx-auto text-center px-4 pt-12 pb-8">
          <div className="mb-4">
            <RealtimeClock />
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#003366] leading-tight mb-4">
            {settings.hero_headline || 'Navigasi Kehidupan Pascakampus'}
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            {settings.hero_subtitle || 'Temukan inspirasi, habit tracker, dan karya literasi digital untuk sarjana.'}
          </p>
        </section>

        {/* KATALOG KARYA / EBOOK */}
        <section className="max-w-6xl mx-auto px-4 py-8">
          <h2 className="text-xl font-bold text-[#003366] mb-6 border-b border-[#E6F2FF] pb-2">
            Katalog Karya & Bacaan
          </h2>

          {books.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-dashed border-gray-300 text-center text-gray-500">
              Belum ada karya yang diunggah. Tambahkan karya melalui panel admin.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <div key={book.id} className="bg-white border border-[#E6F2FF] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <NewBadge createdAt={book.created_at} />
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${book.is_free ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-800'}`}>
                        {book.is_free ? 'GRATIS' : 'MEMBER'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#003366] mb-2">{book.title}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-4">{book.description}</p>
                    <Link
                      href={`/baca/${book.id}`}
                      className="block text-center bg-[#E6F2FF] hover:bg-[#0066CC] hover:text-white text-[#0066CC] font-semibold text-xs py-2 rounded-lg transition"
                    >
                      BACA SEKARANG
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}