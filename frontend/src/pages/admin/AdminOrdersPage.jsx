import React, { useEffect, useState, useMemo } from 'react';
import {
  Search,
  Eye,
  CheckCircle,
  CheckCircle2,
  XCircle,
  Check,
  MessageSquare,
  AlertTriangle,
  RotateCcw,
  Trash2,
  X,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  User,
  Truck,
  Package,
} from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmContext';
import { formatRupiah, formatDate } from '../../utils/formatters';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('semua');
  const [searchTerm, setSearchTerm] = useState('');

  // Bulk Selection State
  const [selectedIds, setSelectedIds] = useState([]);
  const [isDeletingBatch, setIsDeletingBatch] = useState(false);

  // Selected order for modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [shippingCostInput, setShippingCostInput] = useState(0);
  const [updating, setUpdating] = useState(false);
  const { toast } = useToast();
  const { confirm } = useConfirm();

  const statusList = [
    { id: 'semua', label: 'Semua Pesanan' },
    { id: 'abandoned', label: '⚠️ Belum Lanjut WA' },
    { id: 'pending', label: 'Menunggu Konfirmasi' },
    { id: 'waiting_verification', label: 'Verifikasi Bukti' },
    { id: 'waiting_payment', label: 'Menunggu Bayar' },
    { id: 'paid', label: 'Sudah Dibayar' },
    { id: 'processing', label: 'Diproses' },
    { id: 'shipped', label: 'Dikirim' },
    { id: 'completed', label: 'Selesai' },
    { id: 'cancelled', label: 'Dibatalkan' },
  ];

  const fetchOrders = () => {
    setLoading(true);
    const params = {};
    if (statusFilter !== 'semua') params.status = statusFilter;
    if (searchTerm.trim()) params.search = searchTerm.trim();

    api
      .get('/admin/orders', { params })
      .then((res) => {
        if (res.data.success) {
          setOrders(res.data.data || []);
          // Clear any selected ids that are no longer in the list
          setSelectedIds((prev) =>
            prev.filter((id) => (res.data.data || []).some((o) => o.id === id))
          );
        }
      })
      .catch((err) => {
        console.error('Error fetching orders:', err);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  // Bulk Selection Handlers
  const isAllSelected = useMemo(() => {
    return orders.length > 0 && orders.every((o) => selectedIds.includes(o.id));
  }, [orders, selectedIds]);

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(orders.map((o) => o.id));
    }
  };

  const handleToggleSelectOne = (id, e) => {
    e?.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Single Delete Handler
  const handleDeleteSingle = async (order, e) => {
    e?.stopPropagation();
    const ok = await confirm({
      title: `Hapus Pesanan #${order.order_number}?`,
      message: 'Data pesanan akan dihapus secara permanen. Jika pesanan belum dibatalkan, kuota stok bibit di kebun akan otomatis dipulihkan.',
      confirmText: 'Hapus Pesanan',
      cancelText: 'Batal',
      type: 'danger',
    });
    if (!ok) return;

    try {
      const res = await api.delete(`/admin/orders/${order.id}`);
      if (res.data.success) {
        showToast(res.data.message || 'Pesanan berhasil dihapus.', 'success');
        setSelectedIds((prev) => prev.filter((id) => id !== order.id));
        if (selectedOrder?.id === order.id) {
          setSelectedOrder(null);
        }
        fetchOrders();
      }
    } catch (err) {
      toast.error('Gagal menghapus pesanan: ' + (err.response?.data?.message || err.message));
    }
  };

  // Batch Delete Handler
  const handleDeleteBatch = async () => {
    if (selectedIds.length === 0) return;
    const ok = await confirm({
      title: `Hapus ${selectedIds.length} Pesanan Terpilih?`,
      message: `HAPUS MASSAL: Seluruh stok bibit untuk pesanan yang belum selesai akan otomatis dikembalikan ke kebun. Tindakan ini tidak dapat dibatalkan.`,
      confirmText: `Hapus ${selectedIds.length} Pesanan`,
      cancelText: 'Batal',
      type: 'danger',
    });
    if (!ok) return;

    setIsDeletingBatch(true);
    try {
      const res = await api.post('/admin/orders/batch-delete', { ids: selectedIds });
      if (res.data.success) {
        showToast(res.data.message || `${selectedIds.length} pesanan berhasil dihapus.`, 'success');
        setSelectedIds([]);
        if (selectedOrder && selectedIds.includes(selectedOrder.id)) {
          setSelectedOrder(null);
        }
        fetchOrders();
      }
    } catch (err) {
      toast.error('Gagal menghapus pesanan terpilih: ' + (err.response?.data?.message || err.message));
    } finally {
      setIsDeletingBatch(false);
    }
  };

  const showToast = (text, type = 'success') => {
    if (type === 'error') {
      toast.error(text);
    } else {
      toast.success(text);
    }
  };

  const handleOpenDetail = (order) => {
    setSelectedOrder(order);
    setShippingCostInput(order.shipping_cost || 0);
  };

  const handleVerifyPayment = async (action) => {
    if (!selectedOrder?.payment?.id) return;
    setUpdating(true);
    try {
      const res = await api.post(`/admin/payments/${selectedOrder.payment.id}/verify`, {
        action,
        admin_notes:
          action === 'approve'
            ? 'Pembayaran telah diverifikasi sah oleh admin.'
            : 'Bukti transfer tidak valid atau dana belum masuk rekening.',
      });

      if (res.data.success) {
        showToast(res.data.message, 'success');
        fetchOrders();
        const refreshed = await api.get(`/admin/orders/${selectedOrder.id}`);
        setSelectedOrder(refreshed.data.data);
      }
    } catch (err) {
      toast.error('Gagal memverifikasi: ' + (err.response?.data?.message || err.message));
    } finally {
      setUpdating(false);
    }
  };

  const handleUpdateStatus = async (newStatus, reason = '') => {
    if (!selectedOrder) return;

    if (newStatus === 'cancelled') {
      const ok = await confirm({
        title: `Batalkan Pesanan #${selectedOrder.order_number}?`,
        message: 'Stok fisik bibit yang dipesan akan otomatis DIKEMBALIKAN ke database ketersediaan kebun.',
        confirmText: 'Batalkan Pesanan',
        cancelText: 'Kembali',
        type: 'warning',
      });
      if (!ok) return;
    }

    setUpdating(true);
    try {
      const res = await api.patch(`/admin/orders/${selectedOrder.id}/status`, {
        status: newStatus,
        shipping_cost: shippingCostInput,
        reason: reason || (newStatus === 'cancelled' ? 'Dibatalkan manual oleh Admin Pak Zainuri' : ''),
      });

      if (res.data.success) {
        showToast(
          newStatus === 'cancelled'
            ? `Pesanan berhasil dibatalkan dan stok bibit otomatis dikembalikan ke kebun.`
            : `Status pesanan berhasil diubah menjadi ${newStatus}.`,
          'success'
        );
        fetchOrders();
        setSelectedOrder(res.data.data);
      }
    } catch (err) {
      toast.error('Gagal update status: ' + (err.response?.data?.message || err.message));
    } finally {
      setUpdating(false);
    }
  };

  const getFollowUpWaLink = (order) => {
    if (!order?.customer_phone) return '#';
    let clean = order.customer_phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) clean = '62' + clean.slice(1);
    if (!clean.startsWith('62')) clean = '62' + clean;

    const itemsSummary =
      order.items?.map((i) => `${i.product_name} (${i.quantity} bibit)`).join(', ') || 'bibit tanaman';
    const text = encodeURIComponent(
      `Halo Bapak/Ibu ${order.customer_name},\n` +
      `Kami dari Rumah Bibit Desa Pengadangan (Pak Zainuri). Kami melihat Anda sempat memilih pesanan bibit di website:\n` +
      `• Pesanan: ${itemsSummary}\n` +
      `• No. Pesanan: #${order.order_number}\n\n` +
      `Apakah ada yang ingin ditanyakan terkait ketersediaan bibit, ongkos kirim, atau cara pembayarannya? Kami siap membantu. Terima kasih 🙏`
    );
    return `https://wa.me/${clean}?text=${text}`;
  };

  // Status badge styling with Indonesian clean labels
  const renderStatusBadge = (status) => {
    const statusMap = {
      pending: {
        label: 'Menunggu Konfirmasi',
        className: 'bg-amber-50 text-amber-800 border-amber-200/80',
      },
      waiting_payment: {
        label: 'Menunggu Bayar',
        className: 'bg-sky-50 text-sky-800 border-sky-200/80',
      },
      waiting_verification: {
        label: 'Verifikasi Bukti',
        className: 'bg-purple-50 text-purple-800 border-purple-200/80 animate-pulse font-bold',
      },
      paid: {
        label: 'Sudah Dibayar',
        className: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold',
      },
      processing: {
        label: 'Sedang Diproses',
        className: 'bg-indigo-50 text-indigo-800 border-indigo-200/80 font-medium',
      },
      shipped: {
        label: 'Dalam Pengiriman',
        className: 'bg-teal-50 text-teal-800 border-teal-200/80 font-medium',
      },
      completed: {
        label: 'Selesai',
        className: 'bg-emerald-100 text-emerald-950 border-emerald-300 font-extrabold',
      },
      cancelled: {
        label: 'Dibatalkan',
        className: 'bg-rose-50 text-rose-700 border-rose-200/80 font-medium',
      },
    };

    const current = statusMap[status] || {
      label: status,
      className: 'bg-stone-100 text-stone-700 border-stone-200',
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs border font-medium whitespace-nowrap transition-colors ${current.className}`}
      >
        {current.label}
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
            Manajemen Pesanan & Bukti Transfer
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Kelola pesanan masuk, pantau status WhatsApp, verifikasi transfer, dan pulihkan stok bibit otomatis.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 hover:border-stone-300 text-xs font-semibold shadow-xs transition-all active:scale-95"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#1B4D3E]' : ''}`} />
          <span>Muat Ulang</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar Container */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Horizontal Scroll Filter Tabs (Scrollbar Hidden cleanly) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden w-full lg:max-w-3xl">
          {statusList.map((s) => {
            const active = statusFilter === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 active:scale-95 shrink-0 ${
                  active
                    ? 'bg-[#1B4D3E] text-white shadow-sm ring-2 ring-[#1B4D3E]/20'
                    : 'bg-white border border-stone-200/90 text-stone-700 hover:bg-stone-50 hover:text-stone-900 shadow-2xs'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Search Input Box */}
        <div className="relative w-full lg:w-80 shrink-0">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchOrders()}
            placeholder="Cari No. Order, Nama, WA..."
            className="w-full bg-white border border-stone-300 rounded-xl pl-9 pr-8 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E] shadow-2xs transition-all"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                fetchOrders();
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Floating Bulk Action Bar (Appears smoothly when items are selected) */}
      {selectedIds.length > 0 && (
        <div className="sticky top-4 z-30 p-3 sm:p-4 bg-stone-900/95 backdrop-blur-md text-white rounded-2xl shadow-xl flex flex-wrap items-center justify-between gap-3 border border-stone-700 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-emerald-500 text-stone-950 font-extrabold text-xs flex items-center justify-center">
              {selectedIds.length}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-stone-100">
              {selectedIds.length} pesanan dipilih
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
            >
              Batal Pilih
            </button>
            <button
              type="button"
              disabled={isDeletingBatch}
              onClick={handleDeleteBatch}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold transition-all shadow-sm active:scale-95"
            >
              {isDeletingBatch ? (
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
              <span>Hapus {selectedIds.length} Terpilih</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Table Container (Desktop / Tablet) */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[850px]">
            <thead className="border-b border-stone-200 text-xs font-bold text-stone-600 bg-stone-50/80 select-none">
              <tr>
                {/* Select All Checkbox */}
                <th className="py-4 px-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                    disabled={orders.length === 0}
                    className="w-4 h-4 rounded-md border-stone-300 text-[#1B4D3E] focus:ring-[#1B4D3E] cursor-pointer accent-[#1B4D3E]"
                    title="Pilih semua pesanan di halaman ini"
                  />
                </th>
                <th className="py-4 px-4 whitespace-nowrap min-w-[130px]">No. Pesanan</th>
                <th className="py-4 px-4 min-w-[170px]">Pembeli</th>
                <th className="py-4 px-4 whitespace-nowrap min-w-[130px]">Status WA</th>
                <th className="py-4 px-4 whitespace-nowrap min-w-[130px]">Total (Rp)</th>
                <th className="py-4 px-4 whitespace-nowrap min-w-[150px]">Status Pesanan</th>
                <th className="py-4 px-4 whitespace-nowrap min-w-[140px]">Bukti Bayar</th>
                <th className="py-4 px-4 text-right whitespace-nowrap min-w-[180px]">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-stone-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="w-6 h-6 border-2 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-medium">Memuat data pesanan...</span>
                    </div>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-stone-500">
                    <div className="max-w-xs mx-auto space-y-1">
                      <p className="font-serif font-bold text-base text-stone-800">
                        Tidak ada pesanan ditemukan
                      </p>
                      <p className="text-xs text-stone-400">
                        Belum ada pesanan pada status filter ini atau kata kunci tidak cocok.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((o) => {
                  const isChecked = selectedIds.includes(o.id);
                  return (
                    <tr
                      key={o.id}
                      onClick={() => handleToggleSelectOne(o.id)}
                      className={`cursor-pointer transition-all duration-150 ${
                        isChecked
                          ? 'bg-emerald-50/60 hover:bg-emerald-50/90'
                          : 'hover:bg-stone-50/80'
                      }`}
                    >
                      {/* Checkbox row */}
                      <td
                        className="py-3.5 px-4 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => handleToggleSelectOne(o.id, e)}
                          className="w-4 h-4 rounded-md border-stone-300 text-[#1B4D3E] focus:ring-[#1B4D3E] cursor-pointer accent-[#1B4D3E]"
                        />
                      </td>

                      {/* No. Pesanan */}
                      <td className="py-3.5 px-4 font-mono font-bold text-stone-900 text-xs sm:text-sm whitespace-nowrap">
                        <span className="bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200/70">
                          {o.order_number}
                        </span>
                      </td>

                      {/* Pembeli */}
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-stone-900 text-xs sm:text-sm truncate max-w-[200px]">
                          {o.customer_name}
                        </p>
                        <p className="text-[11px] text-stone-500 font-mono mt-0.5">
                          {o.customer_phone}
                        </p>
                      </td>

                      {/* Status WA */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {o.wa_redirected_at ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                            <Check className="w-3 h-3 text-emerald-600" />
                            WA Dibuka
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                            <AlertTriangle className="w-3 h-3 text-amber-600" />
                            Belum Klik WA
                          </span>
                        )}
                      </td>

                      {/* Total */}
                      <td className="py-3.5 px-4 font-bold text-stone-900 text-xs sm:text-sm whitespace-nowrap">
                        {formatRupiah(o.total_amount || o.subtotal)}
                      </td>

                      {/* Status Pesanan */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {renderStatusBadge(o.status)}
                      </td>

                      {/* Bukti Transfer */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {o.payment?.proof_image ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                            Ada Bukti ({o.payment.status})
                          </span>
                        ) : (
                          <span className="text-xs text-stone-400">Belum ada</span>
                        )}
                      </td>

                      {/* Aksi Kolom (Rapi, Sejajar, Responsif) */}
                      <td
                        className="py-3.5 px-4 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {/* Follow-up WA button */}
                          <a
                            href={getFollowUpWaLink(o)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Chat WhatsApp calon pembeli"
                            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-2xs transition-all active:scale-95"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span className="hidden xl:inline">Follow-up</span>
                          </a>

                          {/* Detail button */}
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(o)}
                            title="Buka rincian pesanan & verifikasi"
                            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-semibold shadow-2xs transition-all active:scale-95"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Detail</span>
                          </button>

                          {/* Hapus button */}
                          <button
                            type="button"
                            onClick={(e) => handleDeleteSingle(o, e)}
                            title="Hapus data pesanan ini"
                            className="inline-flex items-center justify-center w-8 h-8 rounded-xl text-stone-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all active:scale-95"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail & Verification Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-stone-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-2xl font-bold text-[#1B4D3E]">
                    Pesanan #{selectedOrder.order_number}
                  </h3>
                  {renderStatusBadge(selectedOrder.status)}
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  Waktu Pemesanan: {formatDate(selectedOrder.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center text-sm font-bold transition-colors"
              >
                ✕
              </button>
            </div>

            {/* WA Tracking Status Banner */}
            <div
              className={`p-4 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                selectedOrder.wa_redirected_at
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {selectedOrder.wa_redirected_at ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                )}
                <div>
                  <p className="font-bold">
                    {selectedOrder.wa_redirected_at
                      ? 'Calon Pembeli Sudah Buka WhatsApp'
                      : 'Belum Terhubung ke WhatsApp'}
                  </p>
                  <p className="text-[11px] opacity-80 mt-0.5">
                    {selectedOrder.wa_redirected_at
                      ? `Terakhir dialihkan pada ${formatDate(selectedOrder.wa_redirected_at)}`
                      : 'Pesanan tersimpan di sistem saat pengisian form, tetapi pembeli belum menekan kirim pesan.'}
                  </p>
                </div>
              </div>
              <a
                href={getFollowUpWaLink(selectedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-xl font-bold text-xs shrink-0 flex items-center justify-center gap-1.5 shadow-xs transition-all active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat WA Pembeli</span>
              </a>
            </div>

            {/* Customer Details Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-stone-50 border border-stone-200/70 p-4 rounded-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-stone-500 font-semibold">
                  <User className="w-3.5 h-3.5" />
                  <span>Data Pembeli:</span>
                </div>
                <p className="text-stone-900 font-bold text-sm">{selectedOrder.customer_name}</p>
                <p className="text-stone-600 font-mono">No. WA: {selectedOrder.customer_phone}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-stone-500 font-semibold">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Metode Pengambilan:</span>
                </div>
                <p className="text-stone-900 font-bold capitalize">
                  {selectedOrder.delivery_method === 'delivery'
                    ? 'Dikirim ke Alamat'
                    : 'Ambil Langsung di Kebun'}
                </p>
                <p className="text-stone-600">{selectedOrder.delivery_address || '-'}</p>
                {selectedOrder.notes && (
                  <p className="text-stone-500 italic mt-1 bg-white p-2 rounded-lg border border-stone-200">
                    Catatan: {selectedOrder.notes}
                  </p>
                )}
              </div>
            </div>

            {/* Items Ordered List */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase">
                <Package className="w-3.5 h-3.5 text-[#1B4D3E]" />
                <span>Rincian Bibit Dipesan:</span>
              </div>
              <div className="divide-y divide-stone-100 border border-stone-200 rounded-2xl p-4 bg-white">
                {selectedOrder.items?.map((it) => (
                  <div
                    key={it.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex justify-between items-center text-xs"
                  >
                    <div>
                      <p className="font-bold text-stone-900 text-sm">{it.product_name}</p>
                      <p className="text-stone-500">
                        {it.variety_name ? `Varietas ${it.variety_name} · ` : ''}
                        {it.plant_size || 'Ukuran sedang'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-stone-700">
                        {formatRupiah(it.price)} × {it.quantity} bibit
                      </p>
                      <p className="font-bold text-[#1B4D3E] text-sm">{formatRupiah(it.subtotal)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ongkir & Total Calculator */}
            <div className="space-y-2 text-xs bg-[#F9F7F2] p-4 rounded-2xl border border-stone-200/80">
              <div className="flex justify-between items-center">
                <span className="text-stone-600 font-medium">Subtotal Bibit:</span>
                <span className="font-bold text-stone-900">{formatRupiah(selectedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-stone-600 font-medium">Ongkos Kirim Disepakati (Rp):</span>
                <input
                  type="number"
                  value={shippingCostInput}
                  onChange={(e) => setShippingCostInput(parseInt(e.target.value) || 0)}
                  className="w-36 bg-white border border-stone-300 rounded-lg px-3 py-1.5 text-right text-xs font-bold focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-stone-300/80 text-sm">
                <span className="font-bold text-stone-900">Total Keseluruhan:</span>
                <span className="font-extrabold text-[#B93826] text-base">
                  {formatRupiah(selectedOrder.subtotal + parseFloat(shippingCostInput || 0))}
                </span>
              </div>
            </div>

            {/* Payment Proof Section (if exists) */}
            {selectedOrder.payment?.proof_image && (
              <div className="border border-purple-200 bg-purple-50/50 p-4 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-purple-900 uppercase">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Bukti Transfer Pembeli:</span>
                  </div>
                  <span className="text-xs font-semibold text-purple-700">
                    Pengirim: {selectedOrder.payment.sender_name} ({selectedOrder.payment.sender_bank || '-'})
                  </span>
                </div>

                <div className="max-h-64 rounded-xl overflow-hidden bg-white border border-purple-100 flex items-center justify-center p-2 shadow-inner">
                  <img
                    src={selectedOrder.payment.proof_image}
                    alt="Bukti Transfer"
                    className="max-h-60 object-contain rounded-lg"
                  />
                </div>

                {selectedOrder.payment.status === 'pending' && (
                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() => handleVerifyPayment('approve')}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95"
                    >
                      ✓ Verifikasi Sah (Set: Dibayar)
                    </button>
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() => handleVerifyPayment('reject')}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95"
                    >
                      ✕ Tolak Bukti Transfer
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Quick Status Updater */}
            <div className="pt-4 border-t border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-stone-700">Ubah Status:</span>
                  {[
                    { id: 'waiting_payment', label: 'Menunggu Bayar' },
                    { id: 'processing', label: 'Diproses' },
                    { id: 'shipped', label: 'Dikirim' },
                    { id: 'completed', label: 'Selesai' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      disabled={updating || selectedOrder.status === st.id}
                      onClick={() => handleUpdateStatus(st.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                        selectedOrder.status === st.id
                          ? 'bg-[#1B4D3E] text-white shadow-xs'
                          : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {/* Tombol Batalkan & Kembalikan Stok */}
                  {selectedOrder.status !== 'cancelled' && (
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() =>
                        handleUpdateStatus(
                          'cancelled',
                          'Dibatalkan manual oleh admin via modal detail'
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold transition-all active:scale-95"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
                      <span>Batalkan & Kembalikan Stok</span>
                    </button>
                  )}

                  {/* Tombol Hapus Pesanan di Dalam Modal */}
                  <button
                    type="button"
                    onClick={(e) => handleDeleteSingle(selectedOrder, e)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-all active:scale-95"
                    title="Hapus data pesanan ini secara permanen"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-600" />
                    <span>Hapus Pesanan</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
