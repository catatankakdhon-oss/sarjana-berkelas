'use client';
import { useEffect } from 'react';

export default function ContentProtector({ children, userEmail, watermarkText }) {
  useEffect(() => {
    // 1. Matikan Klik Kanan
    const handleContextMenu = (e) => e.preventDefault();

    // 2. Matikan Shortcut Ctrl+C, Ctrl+P, Ctrl+S, Inspect Element (F12)
    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's' || e.key === 'p')) ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="select-none print:hidden relative" style={{ userSelect: 'none', WebkitUserSelect: 'none' }}>
      {/* Watermark Email & Teks Kustom melayang transparan */}
      <div className="pointer-events-none fixed inset-0 z-50 flex flex-wrap items-center justify-around opacity-10 select-none">
        {[...Array(12)].map((_, i) => (
          <p key={i} className="text-xs text-gray-600 transform -rotate-12 font-mono">
            {userEmail} • {watermarkText || 'Hak Cipta Sarjana Berkelas'}
          </p>
        ))}
      </div>
      {children}
    </div>
  );
}