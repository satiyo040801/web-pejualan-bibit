import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Sprout, X, RefreshCw, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmContext';
import { formatPriceRange } from '../../utils/formatters';

export default function AdminProductListPage() {
  const { toast } = useToast();
  const { confirm } = useConfirm();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('semua');

  const fetchProducts = () => {
    setLoading(true);
    const params = {};
    if (searchTerm.trim()) params.search = searchTerm.trim();
    if (categoryFilter !== 'semua') params.category = categoryFilter;

    api.get('/admin/products', { params })
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.data || []);
        }
      })
      .catch((err) => console.error('Error fetching admin products:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [categoryFilter]);

  const handleDelete = async (id, name) => {
    const ok = await confirm({
      title: `Hapus Produk "${name}"?`,
      message: 'Data produk bibit dan seluruh varietas serta foto terkait akan dihapus secara permanen dari katalog website.',
      confirmText: 'Hapus Produk',
      cancelText: 'Batal',
      type: 'danger',
    });
    if (!ok) return;

    try {
      await api.delete(`/admin/products/${id}`);
      toast.success(`Produk "${name}" berhasil dihapus.`);
      fetchProducts();
    } catch (err) {
      toast.error('Gagal menghapus produk: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-extrabold text-[#1B4D3E] tracking-tight">
              Katalog Produk
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#1B4D3E] border border-emerald-200">
              {products.length} Item
            </span>
          </div>
          <p className="text-sm text-stone-600 mt-1">
            Kelola seluruh varietas bibit tanaman dan komoditas kebun
          </p>
        </div>

        <Link
          to="/admin/produk/tambah"
          className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-xs transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Produk</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchProducts()}
            placeholder="Cari nama produk bibit..."
            className="w-full bg-white border border-stone-300 rounded-xl pl-10 pr-9 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E] shadow-2xs transition-all"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                fetchProducts();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none]">
          {[
            { id: 'semua', label: 'Semua Produk' },
            { id: 'bibit', label: 'Bibit Tanaman' },
            { id: 'hasil-kebun', label: 'Hasil Kebun' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 active:scale-95 ${
                categoryFilter === cat.id
                  ? 'bg-[#1B4D3E] text-white shadow-xs ring-2 ring-[#1B4D3E]/20'
                  : 'bg-white border border-stone-200/90 text-stone-700 hover:bg-stone-50 hover:text-stone-900 shadow-2xs'
              }`}
            >
              {cat.label}
            </button>
          ))}

          <button
            type="button"
            onClick={fetchProducts}
            title="Muat ulang"
            className="p-2 rounded-xl bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 transition-colors shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#1B4D3E]' : ''}`} />
          </button>
        </div>

      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead className="border-b border-stone-200 text-xs font-bold text-stone-600 bg-stone-50/80 uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">Produk</th>
                <th className="py-4 px-6">Kategori</th>
                <th className="py-4 px-6">Rentang Harga</th>
                <th className="py-4 px-6">Stok Fisik</th>
                <th className="py-4 px-6">Status Web</th>
                <th className="py-4 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="w-6 h-6 border-2 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-medium">Memuat data produk...</span>
                    </div>
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-500">
                    <div className="max-w-xs mx-auto space-y-3">
                      <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
                        <Sprout className="w-6 h-6" />
                      </div>
                      <p className="font-serif font-bold text-base text-stone-800">
                        Tidak ada produk ditemukan
                      </p>
                      <p className="text-xs text-stone-500">
                        Coba gunakan kata kunci lain atau tambahkan produk bibit baru.
                      </p>
                      <Link
                        to="/admin/produk/tambah"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B4D3E] text-white text-xs font-bold shadow-xs hover:bg-[#143B2F] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah Sekarang</span>
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50/80 transition-colors group">
                    
                    {/* Foto & Nama */}
                    <td className="py-3.5 px-6">
                      <div className="flex items-center space-x-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-[#D9E8CE] border border-stone-200/60 flex items-center justify-center text-emerald-900/60 overflow-hidden shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                          {p.primary_image?.image_path ? (
                            <img src={p.primary_image.image_path} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <Sprout className="w-5 h-5 text-emerald-800/40" />
                          )}
                        </div>
                        <div>
                          <Link 
                            to={`/admin/produk/edit/${p.id}`}
                            className="font-bold text-stone-900 text-sm hover:text-[#1B4D3E] transition-colors line-clamp-1"
                          >
                            {p.name}
                          </Link>
                          <p className="text-[11px] text-stone-400">
                            ID: #{p.id} · {p.plant_size || 'Ukuran Sedang'}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Kategori */}
                    <td className="py-3.5 px-6 text-stone-600 font-medium text-xs">
                      <span className="bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200/70 capitalize">
                        {p.category?.name || 'Bibit'}
                      </span>
                    </td>

                    {/* Harga */}
                    <td className="py-3.5 px-6 text-stone-800 font-semibold text-xs sm:text-sm">
                      {p.price_min > 0 ? (
                        formatPriceRange(p.price_min, p.price_max)
                      ) : (
                        <span className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md text-xs font-semibold">
                          [belum diisi]
                        </span>
                      )}
                    </td>

                    {/* Stok */}
                    <td className="py-3.5 px-6 text-stone-800 text-xs sm:text-sm">
                      {p.stock > 0 ? (
                        <span className="font-bold text-stone-900">
                          {p.stock.toLocaleString('id-ID')} <span className="text-stone-400 font-normal text-xs">btg</span>
                        </span>
                      ) : (
                        <span className="text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md text-xs font-semibold">
                          Habis
                        </span>
                      )}
                    </td>

                    {/* Status badge */}
                    <td className="py-3.5 px-6">
                      {p.is_active && p.price_min > 0 ? (
                        <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>Tampil di web</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full shadow-2xs">
                          <AlertCircle className="w-3 h-3 text-amber-600" />
                          <span>Belum lengkap</span>
                        </span>
                      )}
                    </td>

                    {/* Actions: Ubah & Hapus */}
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Link
                          to={`/admin/produk/edit/${p.id}`}
                          title="Edit produk ini"
                          className="inline-flex items-center gap-1 h-8 px-3 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white font-semibold text-xs transition-all duration-150 shadow-2xs active:scale-95"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Ubah</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id, p.name)}
                          title="Hapus produk"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-xl text-stone-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all duration-150 active:scale-95"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
