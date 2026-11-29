import React, { useEffect, useState } from 'react';
import { Download, Calendar, DollarSign, ShoppingBag, CheckCircle2, TrendingUp, Filter } from 'lucide-react';
import api from '../../services/api';
import { formatRupiah, formatDate } from '../../utils/formatters';

export default function AdminReportsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('semua');

  const fetchReports = () => {
    setLoading(true);
    const params = {};
    if (startDate) params.start_date = startDate;
    if (endDate) params.end_date = endDate;
    if (statusFilter !== 'semua') params.status = statusFilter;

    api.get('/admin/reports/sales', { params })
      .then((res) => {
        if (res.data.success) {
          setData(res.data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, [statusFilter]);

  const handleExportCsv = () => {
    const token = localStorage.getItem('rb_admin_token');
    const baseUrl = import.meta.env.VITE_API_URL || '/api/v1';
    let url = `${baseUrl}/admin/reports/export-csv?`;
    if (startDate) url += `start_date=${startDate}&`;
    if (endDate) url += `end_date=${endDate}&`;
    
    window.open(url, '_blank');
  };

  const summary = data?.summary || { total_transactions: 0, total_income: 0, successful_orders: 0 };
  const orders = data?.orders || [];

  const renderStatusBadge = (status) => {
    const statusMap = {
      pending: 'bg-amber-50 text-amber-800 border-amber-200',
      waiting_payment: 'bg-sky-50 text-sky-800 border-sky-200',
      waiting_verification: 'bg-purple-50 text-purple-800 border-purple-200',
      paid: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold',
      processing: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      shipped: 'bg-teal-50 text-teal-800 border-teal-200',
      completed: 'bg-emerald-100 text-emerald-950 border-emerald-300 font-extrabold',
      cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
    };

    return (
      <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusMap[status] || 'bg-stone-100 text-stone-700 border-stone-200'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-[#1B4D3E] tracking-tight">
            Laporan Penjualan
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Ringkasan transaksi pemesanan bibit dan rekapitulasi data penjualan kebun
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-xs transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 active:scale-95 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Ekspor Data CSV</span>
        </button>
      </div>

      {/* Date Filter Bar */}
      <div className="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-stone-700">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-stone-500 font-medium">Dari:</span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-[#F9F7F2] border border-stone-300 rounded-xl px-3 py-1.5 text-xs text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-stone-500 font-medium">Sampai:</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-[#F9F7F2] border border-stone-300 rounded-xl px-3 py-1.5 text-xs text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </div>

          <button
            type="button"
            onClick={fetchReports}
            className="inline-flex items-center gap-1.5 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-4 py-2 rounded-xl font-bold transition-all shadow-2xs active:scale-95"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Terapkan Filter</span>
          </button>
        </div>

        {(startDate || endDate) && (
          <button
            type="button"
            onClick={() => {
              setStartDate('');
              setEndDate('');
              fetchReports();
            }}
            className="text-stone-400 hover:text-stone-700 text-xs font-bold underline"
          >
            Reset Rentang Tanggal
          </button>
        )}
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Total Transaksi */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Total Transaksi</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <p className="font-serif text-3xl font-extrabold text-stone-900 mt-3">
            {summary.total_transactions}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">Seluruh pesanan masuk</p>
        </div>

        {/* Total Pendapatan */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Total Pendapatan</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E] mt-3">
            {formatRupiah(summary.total_income)}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">Akumulasi penjualan tuntas</p>
        </div>

        {/* Pesanan Selesai / Lunas */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">Pesanan Selesai</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p className="font-serif text-3xl font-extrabold text-stone-900 mt-3">
            {summary.successful_orders}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">Pesanan lunas & terkirim</p>
        </div>

      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead className="border-b border-stone-200 text-xs font-bold text-stone-600 bg-stone-50/80 uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">No. Pesanan</th>
                <th className="py-4 px-6">Waktu Transaksi</th>
                <th className="py-4 px-6">Nama Pelanggan</th>
                <th className="py-4 px-6">Pengambilan</th>
                <th className="py-4 px-6">Total Nilai</th>
                <th className="py-4 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="w-6 h-6 border-2 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-medium">Memuat data transaksi...</span>
                    </div>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-500">
                    <div className="max-w-xs mx-auto space-y-1">
                      <p className="font-serif font-bold text-base text-stone-800">
                        Tidak ada transaksi
                      </p>
                      <p className="text-xs text-stone-400">
                        Belum ada riwayat transaksi pada rentang tanggal yang dipilih.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-6 font-mono font-bold text-stone-900 text-xs sm:text-sm">
                      <span className="bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200/70">
                        {o.order_number}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-xs text-stone-600">{formatDate(o.created_at)}</td>
                    <td className="py-3.5 px-6 font-bold text-stone-900 text-xs sm:text-sm">{o.customer_name}</td>
                    <td className="py-3.5 px-6 capitalize text-xs text-stone-600">
                      {o.delivery_method === 'delivery' ? 'Dikirim' : 'Ambil di kebun'}
                    </td>
                    <td className="py-3.5 px-6 font-bold text-[#1B4D3E] text-xs sm:text-sm">
                      {formatRupiah(o.total_amount || o.subtotal)}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      {renderStatusBadge(o.status)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
