import React, { useEffect, useState } from 'react';
import { Minus, Plus, AlertCircle, Check, Save, RotateCcw } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import NotificationAlert from '../../components/common/NotificationAlert';
import { formatShortDate } from '../../utils/formatters';

export default function AdminStockPricePage() {
  const { toast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  const fetchProducts = () => {
    setLoading(true);
    api.get('/admin/products')
      .then((res) => {
        if (res.data.success) {
          // Keep a local editable clone
          setProducts(res.data.data.map((p) => ({
            id: p.id,
            name: p.name,
            price_min: p.price_min || 0,
            price_max: p.price_max || p.price_min || 0,
            stock: p.stock || 0,
            updated_at: p.updated_at,
          })));
          setHasChanges(false);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handlePriceChange = (id, newPrice) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, price_min: parseInt(newPrice) || 0, price_max: parseInt(newPrice) || 0 } : p))
    );
    setHasChanges(true);
  };

  const handleStockChange = (id, newStock) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, parseInt(newStock) || 0) } : p))
    );
    setHasChanges(true);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setSuccessMsg('');
    try {
      const itemsPayload = products.map((p) => ({
        id: p.id,
        stock: p.stock,
        price_min: p.price_min,
        price_max: p.price_max,
      }));

      await api.patch('/admin/products/bulk-stock-price', { items: itemsPayload });
      setSuccessMsg('Stok dan harga seluruh bibit berhasil diperbarui secara instan.');
      toast.success('Stok dan harga seluruh bibit berhasil diperbarui secara instan.');
      setHasChanges(false);
      setTimeout(() => setSuccessMsg(''), 4500);
      fetchProducts();
    } catch (err) {
      toast.error('Gagal menyimpan perubahan: ' + (err.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-200">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-[#1B4D3E] tracking-tight">
            Stok & Harga Cepat
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Sesuaikan jumlah bibit siap jual dan harga langsung dalam satu tabel terpusat
          </p>
        </div>

        {hasChanges && (
          <div className="flex items-center gap-2 animate-in fade-in zoom-in duration-150">
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Semua'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Info Banner */}
      <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 text-xs sm:text-sm text-amber-900 flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
          <span>Perubahan harga & stok akan langsung sinkron ke katalog web pembeli setelah Anda menekan <strong>Simpan semua</strong>.</span>
        </div>
        {hasChanges && (
          <span className="text-xs font-bold text-amber-800 bg-amber-200/60 px-2.5 py-1 rounded-lg shrink-0">
            Ada Perubahan
          </span>
        )}
      </div>

      {successMsg && (
        <NotificationAlert
          type="success"
          title="Pembaruan Berhasil"
          message={successMsg}
          onClose={() => setSuccessMsg('')}
        />
      )}

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead className="border-b border-stone-200 text-xs font-bold text-stone-600 bg-stone-50/80 uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 w-1/4">Nama Produk</th>
                <th className="py-4 px-6 w-1/3">Harga Pokok (Rp)</th>
                <th className="py-4 px-6 w-1/4">Stok Fisik (Batang)</th>
                <th className="py-4 px-6 text-right">Terakhir Diubah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-12 text-center text-stone-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="w-6 h-6 border-2 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-medium">Memuat inventaris produk...</span>
                    </div>
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50/70 transition-colors">
                    
                    <td className="py-4 px-6 font-bold text-stone-900 text-sm">
                      {p.name}
                    </td>

                    {/* Harga Input */}
                    <td className="py-4 px-6">
                      <div className="relative max-w-xs">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400">Rp</span>
                        <input
                          type="number"
                          value={p.price_min || ''}
                          onChange={(e) => handlePriceChange(p.id, e.target.value)}
                          placeholder="0"
                          className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-10 pr-3 py-2 text-sm font-semibold text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E] focus:bg-white transition-all shadow-2xs"
                        />
                      </div>
                    </td>

                    {/* Stok Counter Controls (- [stok] +) */}
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => handleStockChange(p.id, p.stock - 1)}
                          className="w-8 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center font-bold transition-all active:scale-90"
                          title="Kurangi stok"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="number"
                          min="0"
                          value={p.stock}
                          onChange={(e) => handleStockChange(p.id, e.target.value)}
                          className="w-24 text-center font-bold bg-[#F9F7F2] border border-stone-300 rounded-xl py-1.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E] focus:bg-white transition-all shadow-2xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleStockChange(p.id, p.stock + 1)}
                          className="w-8 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center font-bold transition-all active:scale-90"
                          title="Tambah stok"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-right text-xs text-stone-500 font-medium whitespace-nowrap">
                      {formatShortDate(p.updated_at)}
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Actions Bar */}
        <div className="p-5 sm:p-6 bg-stone-50/80 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-stone-600 font-medium">
            {hasChanges ? 'Perubahan belum disimpan di server' : 'Seluruh data stok & harga mutakhir'}
          </p>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={fetchProducts}
              disabled={!hasChanges || saving}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 font-bold text-xs transition-colors disabled:opacity-50 active:scale-95 shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-[#1B4D3E] hover:bg-[#143B2F] text-white font-bold text-xs transition-colors shadow-xs disabled:opacity-70 active:scale-95"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Menyimpan...' : 'Simpan semua'}</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
