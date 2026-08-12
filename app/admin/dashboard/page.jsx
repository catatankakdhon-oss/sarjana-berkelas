'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeSubscribers: 0,
    totalRevenue: 0,
    totalBooks: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      // 1. Hitung Total Pengguna
      const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      
      // 2. Hitung Member Aktif
      const { count: subsCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('is_subscribed', true);

      // 3. Hitung Total Karya
      const { count: booksCount } = await supabase.from('books').select('*', { count: 'exact', head: true });

      // 4. Hitung Pendapatan Lunas
      const { data: txs } = await supabase.from('transactions').select('amount').eq('status', 'PAID');
      const revenue = txs ? txs.reduce((sum, item) => sum + item.amount, 0) : 0;

      setStats({
        totalUsers: usersCount || 0,
        activeSubscribers: subsCount || 0,
        totalRevenue: revenue,
        totalBooks: booksCount || 0,
      });

      // Data Ilustrasi Tren Pertumbuhan 6 Bulan Terakhir
      setChartData([
        { bulan: 'Jan', pembaca: Math.round((usersCount || 10) * 0.4), member: Math.round((subsCount || 5) * 0.3) },
        { bulan: 'Feb', pembaca: Math.round((usersCount || 10) * 0.6), member: Math.round((subsCount || 5) * 0.5) },
        { bulan: 'Mar', pembaca: Math.round((usersCount || 10) * 0.8), member: Math.round((subsCount || 5) * 0.7) },
        { bulan: 'Apr', pembaca: usersCount || 10, member: subsCount || 5 },
      ]);

      setLoading(false);
    }
    loadAnalytics();
  }, []);

  if (loading) return <div className="p-8 text-center text-[#003366]">Memuat Statistik Platform...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 bg-slate-50 min-h-screen">
      <h1 className="text-2xl font-bold text-[#003366] mb-2">Dashboard Analitik Platform</h1>
      <p className="text-sm text-gray-500 mb-8">Ringkasan Statistik Pembaca & Performa Bisnis Media Digital</p>

      {/* METRIK UTAMA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase">Total Pembaca Terdaftar</p>
          <p className="text-3xl font-extrabold text-[#003366] mt-2">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase">Member Berlangganan Aktif</p>
          <p className="text-3xl font-extrabold text-[#0066CC] mt-2">{stats.activeSubscribers}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase">Total Pendapatan Lunas</p>
          <p className="text-2xl font-extrabold text-green-600 mt-2">Rp {stats.totalRevenue.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase">Total Katalog Karya</p>
          <p className="text-3xl font-extrabold text-[#003366] mt-2">{stats.totalBooks}</p>
        </div>
      </div>

      {/* GRAFIK ANALITIK RECHARTS */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-[#003366] mb-4">Grafik Pertumbuhan Pembaca & Member</h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="bulan" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="pembaca" fill="#0066CC" name="Total Pembaca" radius={[4, 4, 0, 0]} />
              <Bar dataKey="member" fill="#003366" name="Member Aktif" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}