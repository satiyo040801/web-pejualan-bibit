import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Tag, 
  BookOpen, 
  AlertCircle, 
  ArrowRight, 
  Sprout, 
  Package, 
  Globe, 
  AlertTriangle,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  Edit2
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatPriceRange } from '../../utils/formatters';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then((res) => {
        if (res.data.success) {
          setData(res.data.data);
        }
      })
      .catch((err) => console.error('Error fetching dashboard:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="space-y-2">
          <div className="h-9 w-64 bg-stone-200 rounded-xl" />
          <div className="h-4 w-48 bg-stone-200 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-stone-200 rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-stone-200 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 h-80 bg-stone-200 rounded-3xl" />
          <div className="lg:col-span-4 h-80 bg-stone-200 rounded-3xl" />
        </div>
      </div>
    );
  }

  const stats = data?.stats || {};
  const products = data?.products_overview || [];
  const incomplete = data?.incomplete_products || [];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-200">
      
      {/* 1. Header Banner with Live Garden Status Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E] tracking-tight">
              Halo, {user?.name || 'Pak Zainuri'}
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100/80 text-emerald-800 border border-emerald-200/60 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Kebun Aktif</span>
            </span>
          </div>
          <p className="text-sm text-stone-600 mt-1">
            Ringkasan ketersediaan bibit dan aktivitas usaha kebun Anda hari ini
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/produk/tambah"
            className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-sm transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Bibit Baru</span>
          </Link>
        </div>
      </div>

      {/* 2. Four Interactive Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Stat 1: Jenis bibit */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-5 sm:p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">
              Jenis Bibit
            </span>
            <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <Sprout className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E] mt-3">
            {stats.total_products || 0}
          </p>
          <p className="text-[11px] text-stone-400 mt-1 flex items-center gap-1">
            <span>Varietas buah & perkebunan</span>
          </p>
        </div>

        {/* Stat 2: Total stok */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-5 sm:p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">
              Total Stok
            </span>
            <div className="w-9 h-9 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <Package className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E] mt-3">
            {(stats.total_stock || 0).toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-stone-400 mt-1 flex items-center gap-1">
            <span>Batang bibit siap tanam</span>
          </p>
        </div>

        {/* Stat 3: Tampil di web */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-5 sm:p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">
              Tampil di Web
            </span>
            <div className="w-9 h-9 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E] mt-3">
            {stats.active_products || 0}
          </p>
          <p className="text-[11px] text-stone-400 mt-1 flex items-center gap-1">
            <span>Dapat dipesan pelanggan</span>
          </p>
        </div>

        {/* Stat 4: Perlu dilengkapi */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-5 sm:p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">
              Perlu Dilengkapi
            </span>
            <div className="w-9 h-9 rounded-2xl bg-rose-50 text-[#B93826] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#B93826] mt-3">
            {stats.incomplete_count ?? incomplete.length}
          </p>
          <p className="text-[11px] text-rose-500 font-medium mt-1 flex items-center gap-1">
            <span>Belum ada stok atau harga</span>
          </p>
        </div>

      </div>

      {/* 3. Four Shortcut Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <Link
          to="/admin/produk/tambah"
          className="bg-white hover:bg-emerald-50/40 border border-stone-200/90 rounded-2xl p-4 flex items-center justify-between transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 group active:scale-98"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center shrink-0 group-hover:bg-[#1B4D3E] group-hover:text-white transition-colors duration-200 shadow-inner">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-stone-900 group-hover:text-[#1B4D3E] transition-colors">
                Tambah produk
              </p>
              <p className="text-xs text-stone-500">Bibit atau hasil kebun baru</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#1B4D3E] group-hover:translate-x-0.5 transition-all" />
        </Link>

        <Link
          to="/admin/stok-harga"
          className="bg-white hover:bg-emerald-50/40 border border-stone-200/90 rounded-2xl p-4 flex items-center justify-between transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 group active:scale-98"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center shrink-0 group-hover:bg-[#1B4D3E] group-hover:text-white transition-colors duration-200 shadow-inner">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-stone-900 group-hover:text-[#1B4D3E] transition-colors">
                Perbarui stok
              </p>
              <p className="text-xs text-stone-500">Setelah ada penjualan</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#1B4D3E] group-hover:translate-x-0.5 transition-all" />
        </Link>

        <Link
          to="/admin/stok-harga"
          className="bg-white hover:bg-emerald-50/40 border border-stone-200/90 rounded-2xl p-4 flex items-center justify-between transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 group active:scale-98"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center shrink-0 group-hover:bg-[#1B4D3E] group-hover:text-white transition-colors duration-200 shadow-inner">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-stone-900 group-hover:text-[#1B4D3E] transition-colors">
                Ubah harga
              </p>
              <p className="text-xs text-stone-500">Sesuaikan harga bibit</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#1B4D3E] group-hover:translate-x-0.5 transition-all" />
        </Link>

        <Link
          to="/admin/panduan-tanam"
          className="bg-white hover:bg-emerald-50/40 border border-stone-200/90 rounded-2xl p-4 flex items-center justify-between transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 group active:scale-98"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center shrink-0 group-hover:bg-[#1B4D3E] group-hover:text-white transition-colors duration-200 shadow-inner">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-stone-900 group-hover:text-[#1B4D3E] transition-colors">
                Edit panduan
              </p>
              <p className="text-xs text-stone-500">Cara tanam & rawat</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#1B4D3E] group-hover:translate-x-0.5 transition-all" />
        </Link>

      </div>

      {/* 4. Two Column Layout: Table (Left) & Alert Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Table: Stok & harga saat ini (Clear, Clean, Perfectly Proportioned Layout) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4D3E]">
                  Stok & Harga Saat Ini
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-[#1B4D3E] border border-emerald-200/70 shadow-2xs">
                  {products.length} Varietas
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-1">
                Ketersediaan fisik bibit di kebun dan rentang harga jual aktif
              </p>
            </div>
            <Link 
              to="/admin/stok-harga" 
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#1B4D3E] hover:bg-[#143B2F] transition-all shadow-2xs hover:shadow-xs active:scale-95 self-start sm:self-auto"
            >
              <span>Edit Cepat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[580px] border-collapse">
              <thead>
                <tr className="border-b border-stone-200/80 text-[11px] font-bold text-stone-500 uppercase tracking-wider bg-stone-50/70">
                  <th className="py-3 px-3.5 rounded-l-xl w-[40%]">Produk</th>
                  <th className="py-3 px-3.5 w-[30%]">Harga Jual</th>
                  <th className="py-3 px-3.5 w-[15%]">Stok Kebun</th>
                  <th className="py-3 px-3.5 text-right rounded-r-xl w-[15%]">Status Web</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-xs sm:text-sm">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-10 text-center text-stone-400">
                      Belum ada data produk.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id} className="hover:bg-emerald-50/30 transition-colors group">
                      
                      {/* Column 1: Produk (Photo + Name + Category/ID) */}
                      <td className="py-3 px-3.5">
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-xl bg-[#D9E8CE] border border-stone-200/60 flex items-center justify-center text-emerald-900/60 overflow-hidden shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                            {p.primary_image?.image_path ? (
                              <img src={p.primary_image.image_path} alt={p.name} className="w-full h-full object-cover" />
                            ) : (
                              <Sprout className="w-4 h-4 text-emerald-800/40" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link 
                              to={`/admin/produk/edit/${p.id}`}
                              className="font-bold text-stone-900 text-xs sm:text-sm hover:text-[#1B4D3E] transition-colors truncate block"
                              title={p.name}
                            >
                              {p.name}
                            </Link>
                            <span className="text-[11px] text-stone-400 font-medium block truncate">
                              {p.category?.name || 'Bibit Tanaman'}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Column 2: Harga (Single Line, Never Wraps) */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        {p.price_min > 0 ? (
                          <span className="font-bold text-stone-900 text-xs sm:text-sm">
                            {formatPriceRange(p.price_min, p.price_max)}
                          </span>
                        ) : (
                          <span className="inline-block text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md text-xs font-semibold">
                            Belum diisi
                          </span>
                        )}
                      </td>

                      {/* Column 3: Stok (Bold Number + Unit Badge, Never Wraps) */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        {p.stock > 0 ? (
                          <span className="inline-flex items-baseline gap-1">
                            <span className="font-extrabold text-stone-900 text-sm">
                              {p.stock.toLocaleString('id-ID')}
                            </span>
                            <span className="text-[11px] text-stone-400 font-normal">
                              btg
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200/80 px-2.5 py-0.5 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            <span>Habis</span>
                          </span>
                        )}
                      </td>

                      {/* Column 4: Status Web */}
                      <td className="py-3 px-3.5 text-right whitespace-nowrap">
                        {p.is_active ? (
                          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full shadow-2xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Tampil di web</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-500 border border-stone-200 text-xs font-medium px-2 py-0.5 rounded-full">
                            Disembunyikan
                          </span>
                        )}
                      </td>

                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Card: Perlu dilengkapi (Balanced & Clean) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 shadow-2xs">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1B4D3E]">
                Perlu Dilengkapi
              </h2>
              <span className="text-[11px] text-stone-400">
                {incomplete.length} produk butuh perhatian
              </span>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            Harga dan stok produk berikut perlu dilengkapi agar dapat tampil sempurna dan bisa dipesan pelanggan di katalog website:
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {incomplete.length > 0 ? (
              incomplete.map((item) => (
                <Link
                  key={item.id}
                  to={`/admin/produk/edit/${item.id}`}
                  className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-xs px-3 py-1.5 rounded-xl transition-all hover:scale-102 shadow-2xs"
                  title="Klik untuk lengkapi produk ini"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="truncate max-w-[150px]">{item.name}</span>
                </Link>
              ))
            ) : (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 flex items-center gap-2 w-full shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Seluruh data produk sudah lengkap!</span>
              </div>
            )}
          </div>

          <div className="pt-3">
            <Link
              to="/admin/stok-harga"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#1B4D3E] hover:bg-[#143B2F] text-white py-3 px-6 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-150 shadow-xs hover:shadow-md active:scale-95"
            >
              <span>Lengkapi sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
