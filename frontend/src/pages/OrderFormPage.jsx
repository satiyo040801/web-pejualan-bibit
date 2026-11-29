import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Minus,
  Plus,
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  AlertCircle,
  Clock,
  CheckCircle,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import OrderStepper from '../components/common/OrderStepper';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useConfirm } from '../context/ConfirmContext';
import { useSettings } from '../context/SettingsContext';
import NotificationAlert from '../components/common/NotificationAlert';
import { formatRupiah } from '../utils/formatters';
import api from '../services/api';

export default function OrderFormPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { confirm } = useConfirm();
  const { ownerName } = useSettings();
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartExpiredNotice,
    dismissExpiredNotice,
    saveOrderToHistory,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('pickup'); // 'pickup' | 'delivery'
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Real-time stock validation state
  const [stockIssues, setStockIssues] = useState([]);
  const [isValidatingStock, setIsValidatingStock] = useState(false);

  // Periksa ketersediaan stok setiap kali item atau kuantitas berubah
  useEffect(() => {
    if (items.length === 0) {
      setStockIssues([]);
      return;
    }

    let isMounted = true;
    const checkStock = async () => {
      setIsValidatingStock(true);
      try {
        const payload = {
          items: items.map((it) => ({
            product_id: it.product_id,
            variety_id: it.variety_id || null,
            quantity: it.quantity,
          })),
        };
        const res = await api.post('/orders/validate-stock', payload);
        if (isMounted && res.data.success) {
          const issues = (res.data.items || []).filter((it) => !it.is_available);
          setStockIssues(issues);
        }
      } catch (err) {
        console.warn('Gagal memeriksa validasi stok real-time:', err);
      } finally {
        if (isMounted) setIsValidatingStock(false);
      }
    };

    const timer = setTimeout(checkStock, 300);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [items]);

  // PILAR 2: Tampilan Keranjang Kosong yang Elegan (Empty Cart State)
  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        {/* Notifikasi Keranjang Kadaluwarsa (> 24 Jam) jika ada */}
        {cartExpiredNotice && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-300 rounded-2xl flex items-start justify-between gap-3 shadow-xs">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-amber-900">Keranjang Diperbarui Otomatis</p>
                <p className="text-xs text-amber-800 mt-0.5">
                  Keranjang belanja Anda di-reset otomatis karena sudah didiamkan lebih dari 1 hari untuk memastikan informasi stok dan harga bibit tetap akurat.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissExpiredNotice}
              className="text-xs font-bold text-amber-800 hover:text-amber-950 px-2 py-1 bg-amber-200/60 rounded-lg shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-stone-200/80 p-8 sm:p-14 shadow-xs text-center flex flex-col items-center">
          {/* Branded Icon Badge */}
          <div className="w-24 h-24 rounded-full bg-[#1B4D3E]/10 border border-[#1B4D3E]/20 flex items-center justify-center text-[#1B4D3E] mb-6 shadow-inner">
            <ShoppingBag className="w-12 h-12" />
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1B4D3E]">
            Keranjang Belanja Anda Masih Kosong
          </h1>

          <p className="text-stone-600 text-sm sm:text-base max-w-lg mt-3 leading-relaxed">
            Silakan pilih bibit buah atau perkebunan unggulan langsung dari kebun Desa Pengadangan terlebih dahulu.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
            <Link
              to="/katalog"
              className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#153D31] text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
            >
              <span>Mulai Belanja di Katalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/konfirmasi-pembayaran"
              className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-6 py-3.5 rounded-full font-semibold text-sm transition-colors"
            >
              <span>Cek Status Pesanan</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Nama lengkap harus diisi.');
      toast.error('Nama lengkap harus diisi.');
      return;
    }
    if (!customerPhone.trim()) {
      setErrorMsg('Nomor WhatsApp harus diisi.');
      toast.error('Nomor WhatsApp harus diisi.');
      return;
    }
    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      setErrorMsg('Alamat atau kota tujuan harus diisi jika memilih pengiriman.');
      toast.error('Alamat atau kota tujuan harus diisi jika memilih pengiriman.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // 1. Validasi Stok Real-Time Terkini sebelum submit
      const validatePayload = {
        items: items.map((it) => ({
          product_id: it.product_id,
          variety_id: it.variety_id || null,
          quantity: it.quantity,
        })),
      };

      const valRes = await api.post('/orders/validate-stock', validatePayload);
      if (!valRes.data.all_available) {
        const issues = (valRes.data.items || []).filter((it) => !it.is_available);
        setStockIssues(issues);
        const issueNames = issues.map((i) => i.message).join(' | ');
        setErrorMsg(`Pemesanan tidak dapat dilanjutkan: ${issueNames}`);
        setIsSubmitting(false);
        return;
      }

      // 2. Jika stok valid, kirim order ke backend
      const orderPayload = {
        customer_name: customerName,
        customer_phone: customerPhone,
        delivery_method: deliveryMethod,
        delivery_address: deliveryMethod === 'delivery' ? deliveryAddress : 'Ambil langsung di kebun',
        notes: notes,
        items: items.map((it) => ({
          product_id: it.product_id,
          variety_id: it.variety_id || null,
          variety_name: it.variety_name || null,
          plant_size: it.plant_size || 'Sedang',
          quantity: it.quantity,
        })),
      };

      const res = await api.post('/orders', orderPayload);
      if (res.data.success) {
        // Simpan nomor pesanan ke riwayat lokal di HP pelanggan
        saveOrderToHistory(res.data.order);

        // Bersihkan keranjang
        clearCart();

        // Arahkan ke halaman pratinjau WhatsApp dengan detail order
        navigate('/order-preview', {
          state: {
            order: res.data.order,
            whatsappUrl: res.data.whatsapp_url,
            whatsappMessage: res.data.whatsapp_message,
          },
        });
      }
    } catch (err) {
      console.error('Error submitting order:', err);
      const msg = err.response?.data?.message || 'Terjadi kesalahan saat memproses pesanan. Silakan periksa kembali data Anda.';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 md:py-10 space-y-6 sm:space-y-8">
      {/* Stepper (Web – 4 Data pemesan.png) */}
      <OrderStepper currentStep={2} />

      {/* Notifikasi Keranjang Kadaluwarsa (> 24 Jam) */}
      {cartExpiredNotice && (
        <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl flex items-start justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-900">Keranjang Diperbarui Otomatis</p>
              <p className="text-xs text-amber-800 mt-0.5">
                Keranjang belanja Anda di-reset otomatis karena sudah didiamkan lebih dari 1 hari untuk memastikan informasi stok dan harga bibit tetap akurat.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissExpiredNotice}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 px-2 py-1 bg-amber-200/60 rounded-lg shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Heading */}
      <div className="space-y-1">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E]">
          Data pemesan
        </h1>
        <p className="text-stone-600 text-sm sm:text-base">
          Isi singkat saja. Pesanan diteruskan langsung ke WhatsApp {ownerName || 'Pak Zainuri'}.
        </p>
      </div>

      {/* Peringatan Stok Tidak Mencukupi */}
      {stockIssues.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-300 rounded-2xl flex items-start gap-3 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-red-800">Perhatian: Ketersediaan Stok Fisik di Kebun</p>
            <ul className="text-xs text-red-700 list-disc list-inside space-y-0.5">
              {stockIssues.map((issue, idx) => (
                <li key={idx}>{issue.message}</li>
              ))}
            </ul>
            <p className="text-xs text-red-600 font-medium pt-1">
              Silakan kurangi jumlah pesanan sebelum melanjutkan ke WhatsApp.
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <NotificationAlert
          type="error"
          title="Pemesanan Belum Dapat Dilanjutkan"
          message={errorMsg}
          onClose={() => setErrorMsg('')}
        />
      )}

      {/* Grid: Form (Left) & Order Summary (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nama lengkap */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-800">
                Nama lengkap *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="contoh: Budi Santoso"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            {/* Nomor WhatsApp */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-800">
                Nomor WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="08xx xxxx xxxx"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            {/* Cara menerima bibit */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-800">
                Cara menerima bibit
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    deliveryMethod === 'pickup'
                      ? 'bg-[#1B4D3E] text-white shadow-xs'
                      : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  Ambil di kebun
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    deliveryMethod === 'delivery'
                      ? 'bg-[#1B4D3E] text-white shadow-xs'
                      : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  Dikirim
                </button>
              </div>
            </div>

            {/* Alamat atau kota tujuan (jika dikirim) */}
            {deliveryMethod === 'delivery' && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-stone-800">
                  Alamat atau kota tujuan (jika dikirim) *
                </label>
                <input
                  type="text"
                  required={deliveryMethod === 'delivery'}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="contoh: Selong, Lombok Timur"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
            )}

            {/* Catatan untuk penjual */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-800">
                Catatan untuk penjual
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="contoh: butuh bibit siap tanam untuk lahan 1 hektar"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>
          </form>
        </div>

        {/* Right: Order Summary Card (Web – 4 Data pemesan.png) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1B4D3E]">
                Pesanan Anda
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {items.reduce((sum, it) => sum + it.quantity, 0)} bibit dipilih
              </p>
            </div>
            <div className="flex items-center gap-3">
              {isValidatingStock && (
                <span className="text-xs text-stone-400 animate-pulse font-medium">
                  Mengecek stok...
                </span>
              )}
              {/* Tombol Kosongkan Keranjang */}
              <button
                type="button"
                onClick={async () => {
                  const ok = await confirm({
                    title: 'Kosongkan Keranjang Belanja?',
                    message: 'Semua bibit yang sudah Anda pilih akan dihapus dari keranjang belanja.',
                    confirmText: 'Kosongkan Keranjang',
                    cancelText: 'Batal',
                    type: 'warning',
                  });
                  if (ok) {
                    clearCart();
                    toast.info('Keranjang belanja telah dikosongkan.');
                  }
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-stone-400 hover:text-red-600 transition-colors py-1 px-2 rounded-lg hover:bg-red-50 cursor-pointer"
                title="Kosongkan seluruh keranjang"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Kosongkan</span>
              </button>
            </div>
          </div>

          {/* List Item Pesanan */}
          <div className="space-y-4 divide-y divide-stone-100">
            {items.map((item, idx) => {
              const itemIssue = stockIssues.find((s) => s.product_id === item.product_id);
              return (
                <div key={idx} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#D9E8CE] shrink-0 flex items-center justify-center font-bold text-xs text-emerald-900/60 overflow-hidden">
                      {item.image ? (
                        <img src={item.image} alt={item.product_name} className="w-full h-full object-cover" />
                      ) : (
                        'Foto'
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-stone-900 truncate">
                        {item.product_name}
                      </h3>
                      <p className="text-xs text-stone-500 truncate">
                        {item.variety_name ? `${item.variety_name} · ` : ''}{item.plant_size || 'Ukuran sedang'}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-semibold text-[#B93826]">
                          {formatRupiah(item.price)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-[11px] text-stone-400">
                            (Total: {formatRupiah(item.subtotal || item.price * item.quantity)})
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Counter - / + */}
                    <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-[#F9F7F2] shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          if (item.quantity <= 1) {
                            const ok = await confirm({
                              title: 'Hapus Bibit dari Keranjang?',
                              message: `Apakah Anda yakin ingin menghapus "${item.product_name}" dari keranjang belanja?`,
                              confirmText: 'Hapus',
                              cancelText: 'Batal',
                              type: 'danger',
                            });
                            if (ok) {
                              removeFromCart(idx);
                              toast.info(`"${item.product_name}" dihapus dari keranjang.`);
                            }
                          } else {
                            updateQuantity(idx, item.quantity - 1);
                          }
                        }}
                        className="p-1.5 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                        title={item.quantity <= 1 ? "Hapus bibit" : "Kurangi jumlah"}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-stone-900 min-w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(idx, item.quantity + 1)}
                        className="p-1.5 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                        title="Tambah jumlah"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Tombol Hapus per Item */}
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await confirm({
                          title: 'Hapus Bibit dari Keranjang?',
                          message: `Apakah Anda yakin ingin menghapus "${item.product_name}" dari keranjang belanja?`,
                          confirmText: 'Hapus',
                          cancelText: 'Batal',
                          type: 'danger',
                        });
                        if (ok) {
                          removeFromCart(idx);
                          toast.info(`"${item.product_name}" dihapus dari keranjang.`);
                        }
                      }}
                      className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors shrink-0 cursor-pointer"
                      title="Hapus item ini"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Stock validation badge per item */}
                  {itemIssue ? (
                    <div className="text-[11px] font-medium text-red-600 bg-red-50 px-2.5 py-1 rounded-md flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{itemIssue.message}</span>
                    </div>
                  ) : (
                    <div className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Stok di kebun siap</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Subtotal & Kesepakatan */}
          <div className="border-t border-stone-100 pt-4 space-y-2">
            <div className="flex justify-between text-sm font-semibold text-stone-800">
              <span>Perkiraan Total Bibit:</span>
              <span className="text-[#1B4D3E] font-bold">
                {formatRupiah(items.reduce((s, it) => s + (it.subtotal || it.price * it.quantity), 0))}
              </span>
            </div>
            <div className="flex justify-between text-xs text-stone-500">
              <span>Status kesepakatan:</span>
              <span className="text-stone-800 font-medium">Bahas via WhatsApp</span>
            </div>
            <p className="text-xs text-stone-500">
              Total dan ongkir disepakati langsung dengan {ownerName || 'Pak Zainuri'} lewat WhatsApp.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || stockIssues.length > 0}
              className="w-full bg-[#B93826] hover:bg-[#9E2D1D] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 px-6 rounded-full font-bold text-sm sm:text-base transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Memvalidasi & Memproses...</span>
                </>
              ) : stockIssues.length > 0 ? (
                <span>Stok Tidak Cukup</span>
              ) : (
                <span>Lanjut ke WhatsApp</span>
              )}
            </button>

            <div className="text-center">
              <Link
                to="/katalog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Tambah / Ganti bibit</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
