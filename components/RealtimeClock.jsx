'use client';
import { useState, useEffect } from 'react';

export default function RealtimeClock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formattedDate = now.toLocaleDateString('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      });
      const formattedTime = now.toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      });
      setTime(`${formattedDate} • ${formattedTime} WIB`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!time) return <div className="h-6"></div>;

  return (
    <div className="inline-flex items-center gap-2 bg-[#E6F2FF] text-[#003366] px-4 py-1.5 rounded-full text-xs font-medium border border-[#0066CC]/20 shadow-sm">
      <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
      <span>{time}</span>
    </div>
  );
}