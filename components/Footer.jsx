'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [settings, setSettings] = useState({});

  useEffect(() => {
    async function getSettings() {
      const { data } = await supabase.from('settings').select('*').eq('id', 1).single();
      if (data) setSettings(data);
    }
    getSettings();
  }, []);

  return (
    <footer className="bg-white border-t border-[#E6F2FF] pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-[#003366] mb-3">{settings.site_title || 'Sarjana Berkelas'}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{settings.about_text}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#003366] uppercase mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/artikel" className="hover:text-[#0066CC]">Artikel</Link></li>
              <li><Link href="/ebook" className="hover:text-[#0066CC]">E-Book</Link></li>
              <li><Link href="/pustaka" className="hover:text-[#0066CC]">Pustaka Saya</Link></li>
              <li><Link href="/membership" className="hover:text-[#0066CC]">Berlangganan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#003366] uppercase mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/terms" className="hover:text-[#0066CC]">Syarat & Ketentuan</Link></li>
              <li><Link href="/privacy" className="hover:text-[#0066CC]">Kebijakan Privasi</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#003366] uppercase mb-4">Hubungi Kami</h4>
            <div className="flex gap-3 mb-3">
              {settings.instagram_url && (
                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#E6F2FF] text-[#0066CC] rounded-full hover:bg-[#0066CC] hover:text-white transition">
                  <Instagram size={18} />
                </a>
              )}
              {settings.whatsapp_url && (
                <a href={settings.whatsapp_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#E6F2FF] text-[#0066CC] rounded-full hover:bg-[#0066CC] hover:text-white transition">
                  <MessageCircle size={18} />
                </a>
              )}
              {settings.contact_email && (
                <a href={`mailto:${settings.contact_email}`} className="p-2 bg-[#E6F2FF] text-[#0066CC] rounded-full hover:bg-[#0066CC] hover:text-white transition">
                  <Mail size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {currentYear} {settings.site_title || 'Sarjana Berkelas'}. Hak Cipta Dilindungi.</p>
          <p className="mt-2 md:mt-0">Navigasi Kehidupan Pascakampus.</p>
        </div>
      </div>
    </footer>
  );
}