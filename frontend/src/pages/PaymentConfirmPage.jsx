import React, { useState, useEffect } from 'react';
import { Upload, CheckCircle2, Building, Search, Clock, Sparkles, MessageSquare, AlertCircle, Copy, MessageCircle } from 'lucide-react';
import api from '../services/api';
import BankLogo from '../components/common/BankLogo';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import NotificationAlert from '../components/common/NotificationAlert';
import { formatRupiah, formatDate } from '../utils/formatters';

export default function PaymentConfirmPage() {
  const { lastOrderNumber, recentOrders } = useCart();
  const { getWhatsAppUrl, getPaymentWhatsAppUrl, ownerName } = useSettings();
  const { toast } = useToast();

  const [bankAccounts, setBankAccounts] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [orderNumber, setOrderNumber] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderBank, setSenderBank] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedBankId, setSelectedBankId] = useState('');
  const [notes, setNotes] = useState('');
  const [proofFile, setProofFile] = useState(null);
  const [proofPreview, setProofPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [confirmedOrderNo, setConfirmedOrderNo] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Order lookup status
  const [searchOrderNo, setSearchOrderNo] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  // Auto-fill dari riwayat pesanan lokal di HP
  useEffect(() => {
    if (lastOrderNumber) {
      setOrderNumber(lastOrderNumber);
      setSearchOrderNo(lastOrderNumber);
      // Lakukan tracking otomatis untuk pesanan terakhir agar langsung muncul
      fetchTrackOrder(lastOrderNumber);
    }
  }, [lastOrderNumber]);

  useEffect(() => {
    api.get('/bank-accounts')
      .then((res) => {
        if (res.data.success) {
          setBankAccounts(res.data.data);
          if (res.data.data.length > 0) {
            setSelectedBankId(res.data.data[0].id);
          }
        }
      })
      .catch((err) => console.error('Error fetching bank accounts:', err));
  }, []);

  const handleCopyAccount = (id, num) => {
    try {
      navigator.clipboard.writeText(num);
      setCopiedId(id);
      toast.info(`Nomor rekening ${num} berhasil disalin ke clipboard!`);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback
      setCopiedId(id);
      toast.info(`Nomor rekening ${num} berhasil disalin ke clipboard!`);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 3 * 1024 * 1024) {
        setErrorMsg('Ukuran file maksimal 3MB.');
        toast.error('Ukuran file maksimal 3MB.');
        return;
      }
      setProofFile(file);
      setProofPreview(URL.createObjectURL(file));
      setErrorMsg('');
    }
  };

  const handleConfirmSubmit = async (e) => {
    e.preventDefault();
    if (!proofFile) {
      setErrorMsg('Silakan pilih foto atau file bukti transfer.');
      toast.error('Silakan pilih foto atau file bukti transfer.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const formData = new FormData();
      formData.append('order_number', orderNumber.trim());
      formData.append('bank_account_id', selectedBankId);
      formData.append('amount', amount);
      formData.append('sender_name', senderName);
      formData.append('sender_bank', senderBank);
      formData.append('proof_image', proofFile);
      if (notes) formData.append('notes', notes);

      const res = await api.post('/payments/confirm', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setSuccessMsg(res.data.message);
        setConfirmedOrderNo(orderNumber.trim());
        toast.success('Bukti transfer berhasil dikirim! Menunggu verifikasi admin.');
        // Refresh tracking jika nomor pesanan sama
        if (searchOrderNo.trim() === orderNumber.trim()) {
          fetchTrackOrder(orderNumber.trim());
        }
        // Reset form
        setOrderNumber('');
        setSenderName('');
        setSenderBank('');
        setAmount('');
        setNotes('');
        setProofFile(null);
        setProofPreview(null);
      }
    } catch (err) {
      console.error('Error confirming payment:', err);
      const msg = err.response?.data?.message || 'Gagal mengunggah bukti transfer. Pastikan nomor pesanan benar.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fetchTrackOrder = async (orderNoToSearch) => {
    if (!orderNoToSearch || !orderNoToSearch.trim()) return;
    setTrackingLoading(true);
    setTrackedOrder(null);
    try {
      const res = await api.get(`/orders/${orderNoToSearch.trim()}`);
      if (res.data.success) {
        setTrackedOrder(res.data.data);
      }
    } catch {
      setTrackedOrder('not_found');
    } finally {
      setTrackingLoading(false);
    }
  };

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    fetchTrackOrder(searchOrderNo);
  };

  const handleSelectRecentOrder = (orderNo) => {
    setSearchOrderNo(orderNo);
    setOrderNumber(orderNo);
    fetchTrackOrder(orderNo);
  };

  const handleResumeWhatsApp = (order) => {
    if (!order) return;
    if (order.id) {
      api.patch(`/orders/${order.id}/wa-redirected`).catch(() => {});
    }
    const defaultMsg = `Halo ${ownerName}, saya mau melanjutkan pesanan bibit No. Pesanan #${order.order_number}. Mohon konfirmasi stok dan ongkos kirimnya. Terima kasih.`;
    const targetUrl = order.whatsapp_url || getWhatsAppUrl(defaultMsg);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const statusLabels = {
    pending: { label: 'Menunggu WhatsApp / Konfirmasi', color: 'bg-amber-100 text-amber-800' },
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-blue-100 text-blue-800' },
    waiting_verification: { label: 'Menunggu Verifikasi Admin', color: 'bg-purple-100 text-purple-800' },
    paid: { label: 'Sudah Dibayar (Lunas)', color: 'bg-emerald-100 text-emerald-800' },
    processing: { label: 'Bibit Sedang Dipersiapkan', color: 'bg-indigo-100 text-indigo-800' },
    shipped: { label: 'Sedang Dikirim / Siap Diambil', color: 'bg-teal-100 text-teal-800' },
    completed: { label: 'Pesanan Selesai', color: 'bg-emerald-200 text-emerald-900' },
    cancelled: { label: 'Pesanan Dibatalkan', color: 'bg-red-100 text-red-800' },
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 md:py-10 space-y-10 sm:space-y-12">
      
      {/* Title */}
      <div className="space-y-1">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E]">
          Informasi Pembayaran & Konfirmasi
        </h1>
        <p className="text-stone-600 text-sm sm:text-base">
          Lakukan transfer ke rekening resmi Rumah Bibit, lalu upload bukti transfer di sini.
        </p>
      </div>

      {/* 1. Rekening Bank Toko */}
      {bankAccounts.length === 0 ? (
        <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 sm:p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto shadow-2xs">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
              Rekening Pembayaran Sedang Diperbarui
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mt-1">
              Nomor rekening transfer saat ini sedang diperbarui oleh pengelola. Anda dapat menanyakan langsung nomor rekening tujuan transfer ke WhatsApp {ownerName || 'Pak Zainuri'}.
            </p>
          </div>
          <div className="pt-2">
            <a
              href={getWhatsAppUrl(`Halo ${ownerName}, saya mau minta nomor rekening tujuan pembayaran bibit tanaman.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#B93826] hover:bg-[#9E2D1D] text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Rekening via WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bankAccounts.map((acc) => (
            <div key={acc.id} className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-xs space-y-4 hover:border-[#1B4D3E]/40 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BankLogo bankName={acc.bank_name} size="md" />
                  <div>
                    <h3 className="font-bold text-base text-stone-900 leading-tight">{acc.bank_name}</h3>
                    <p className="text-[11px] text-stone-500 font-medium">Rekening Resmi</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
                  Aktif
                </span>
              </div>

              <div>
                <p className="text-xs text-stone-500 font-medium mb-1">Nomor Rekening</p>
                <div className="flex items-center justify-between gap-2 bg-stone-50 p-2.5 rounded-xl border border-stone-200/60">
                  <p className="text-lg sm:text-xl font-mono font-bold text-stone-900 tracking-wider select-all">
                    {acc.account_number}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(acc.id, acc.account_number)}
                    className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-[#1B4D3E] hover:bg-emerald-50 hover:border-emerald-200 transition-all active:scale-95 shrink-0"
                    title="Salin nomor rekening"
                  >
                    {copiedId === acc.id ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs text-stone-500 font-medium">Atas Nama</p>
                <p className="text-sm font-semibold text-stone-800">{acc.account_holder}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Grid: Form Upload Bukti (Left) & Cek Status Pesanan (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Upload Bukti */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-[#1B4D3E]">
              Formulir Konfirmasi Transfer
            </h2>
            {lastOrderNumber && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                Terisi Otomatis
              </span>
            )}
          </div>

          {successMsg && (
            <NotificationAlert
              type="success"
              title="Bukti Transfer Berhasil Dikirim"
              message={successMsg}
              onClose={() => setSuccessMsg('')}
              action={
                confirmedOrderNo && (
                  <div className="flex flex-wrap items-center justify-between gap-2 w-full pt-1">
                    <p className="text-xs text-emerald-900 font-medium">
                      Ingin konfirmasi lebih cepat kepada Pak {ownerName}?
                    </p>
                    <a
                      href={getPaymentWhatsAppUrl(confirmedOrderNo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Konfirmasi ke WhatsApp ({confirmedOrderNo})</span>
                    </a>
                  </div>
                )
              }
            />
          )}

          {errorMsg && (
            <NotificationAlert
              type="error"
              title="Gagal Mengunggah Bukti"
              message={errorMsg}
              onClose={() => setErrorMsg('')}
            />
          )}

          <form onSubmit={handleConfirmSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-stone-700 uppercase">
                    Nomor Pesanan *
                  </label>
                  {lastOrderNumber && orderNumber !== lastOrderNumber && (
                    <button
                      type="button"
                      onClick={() => setOrderNumber(lastOrderNumber)}
                      className="text-[11px] text-[#1B4D3E] font-bold hover:underline"
                    >
                      Pakai {lastOrderNumber}
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  required
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="contoh: RB-202611-0001"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 uppercase">
                  Nominal Transfer (Rp) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="contoh: 90000"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 uppercase">
                  Nama Pemilik Rekening Pengirim *
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Nama sesuai buku tabungan"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 uppercase">
                  Bank Pengirim
                </label>
                <input
                  type="text"
                  value={senderBank}
                  onChange={(e) => setSenderBank(e.target.value)}
                  placeholder="contoh: BRI / BCA / BNI / Mandiri"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase">
                Rekening Tujuan Rumah Bibit
              </label>
              <div className="flex items-center gap-3">
                {(() => {
                  const curr = bankAccounts.find((b) => String(b.id) === String(selectedBankId));
                  return curr ? <BankLogo bankName={curr.bank_name} size="md" /> : null;
                })()}
                <select
                  value={selectedBankId}
                  onChange={(e) => setSelectedBankId(e.target.value)}
                  className="flex-1 bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                >
                  {bankAccounts.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.bank_name} - {acc.account_number} (a.n. {acc.account_holder})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* File Upload Box */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase">
                Unggah Bukti Transfer (Foto / Screenshot) *
              </label>
              <div className="border-2 border-dashed border-stone-300 hover:border-[#1B4D3E] rounded-2xl p-6 text-center cursor-pointer transition-colors bg-[#F9F7F2] relative">
                <input
                  type="file"
                  required
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {proofPreview ? (
                  <div className="space-y-2">
                    <img src={proofPreview} alt="Preview Bukti" className="max-h-48 mx-auto rounded-lg object-contain shadow-xs" />
                    <p className="text-xs text-[#1B4D3E] font-semibold">Klik untuk mengganti foto</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="w-8 h-8 text-stone-400 mx-auto" />
                    <p className="text-sm font-semibold text-stone-700">Tarik foto ke sini atau klik untuk unggah</p>
                    <p className="text-xs text-stone-500">Mendukung format JPG, PNG, WebP (maks. 3MB)</p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase">
                Catatan Tambahan (Opsional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Catatan lain jika ada"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1B4D3E] hover:bg-[#143B2F] disabled:opacity-70 text-white py-3.5 px-6 rounded-full font-bold text-sm sm:text-base transition-colors shadow-xs"
            >
              {submitting ? 'Mengunggah bukti...' : 'Kirim Konfirmasi Transfer'}
            </button>
          </form>
        </div>

        {/* Cek Status Pesanan (Right) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
          <h2 className="font-serif text-2xl font-bold text-[#1B4D3E]">
            Cek Status Pesanan
          </h2>
          <p className="text-xs text-stone-600">
            Ketik nomor pesanan yang Anda dapatkan saat checkout untuk melihat status terkini secara langsung.
          </p>

          <form onSubmit={handleTrackOrder} className="flex gap-2">
            <input
              type="text"
              required
              value={searchOrderNo}
              onChange={(e) => setSearchOrderNo(e.target.value)}
              placeholder="contoh: RB-202611-0001"
              className="flex-1 bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
            />
            <button
              type="submit"
              disabled={trackingLoading}
              className="bg-[#1B4D3E] text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-[#143B2F] transition-colors"
            >
              {trackingLoading ? 'Mencari...' : 'Cek'}
            </button>
          </form>

          {/* Riwayat Pesanan Cepat di Perangkat HP Ini */}
          {recentOrders && recentOrders.length > 0 && (
            <div className="space-y-2 pt-1 border-t border-stone-100">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
                <Clock className="w-3.5 h-3.5 text-[#1B4D3E]" />
                <span>Pesanan Terakhir di HP Ini:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentOrders.map((ro) => (
                  <button
                    key={ro.order_number}
                    type="button"
                    onClick={() => handleSelectRecentOrder(ro.order_number)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-all text-left flex items-center gap-1.5 ${
                      searchOrderNo === ro.order_number
                        ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] shadow-xs'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <span className="font-mono font-bold">{ro.order_number}</span>
                    {ro.total_amount > 0 && (
                      <span className="opacity-75 text-[10px]">({formatRupiah(ro.total_amount)})</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {trackedOrder === 'not_found' && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
              Nomor pesanan <strong>{searchOrderNo}</strong> tidak ditemukan. Periksa kembali format nomor pesanan Anda.
            </div>
          )}

          {trackedOrder && trackedOrder !== 'not_found' && (
            <div className="border border-stone-200 rounded-2xl p-5 space-y-4 bg-stone-50 shadow-xs">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-stone-500">Nomor Pesanan</p>
                  <p className="font-bold text-stone-900 font-mono text-sm">{trackedOrder.order_number}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${statusLabels[trackedOrder.status]?.color || 'bg-stone-200 text-stone-800'}`}>
                  {statusLabels[trackedOrder.status]?.label || trackedOrder.status}
                </span>
              </div>

              <div className="text-xs text-stone-600 space-y-1.5 pt-2 border-t border-stone-200">
                <p><strong>Nama Pemesan:</strong> {trackedOrder.customer_name}</p>
                <p><strong>Nomor WhatsApp:</strong> {trackedOrder.customer_phone}</p>
                <p><strong>Metode:</strong> {trackedOrder.delivery_method === 'delivery' ? 'Dikirim ke Alamat' : 'Ambil di Kebun'}</p>
                {trackedOrder.delivery_address && (
                  <p><strong>Alamat:</strong> {trackedOrder.delivery_address}</p>
                )}
                <p><strong>Tanggal Pesan:</strong> {formatDate(trackedOrder.created_at)}</p>
                <p><strong>Subtotal Bibit:</strong> {formatRupiah(trackedOrder.subtotal)}</p>
              </div>

              <div className="pt-2 border-t border-stone-200">
                <p className="text-xs font-bold text-stone-700 mb-1.5">Item Bibit Dipesan:</p>
                <ul className="text-xs text-stone-600 space-y-1 divide-y divide-stone-100">
                  {trackedOrder.items?.map((it) => (
                    <li key={it.id} className="pt-1 first:pt-0 flex justify-between">
                      <span>• {it.product_name} {it.variety_name ? `(${it.variety_name})` : `(${it.plant_size})`} x {it.quantity}</span>
                      <span className="font-semibold">{formatRupiah(it.subtotal)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {trackedOrder.payment && (
                <div className="pt-2 border-t border-stone-200 bg-emerald-50/70 p-3 rounded-xl space-y-1">
                  <p className="text-xs font-bold text-emerald-900">Status Pembayaran Transfer:</p>
                  <p className="text-xs text-emerald-800">
                    Status: <span className="font-semibold uppercase">{trackedOrder.payment.status}</span> · Nominal: {formatRupiah(trackedOrder.payment.amount)}
                  </p>
                  {trackedOrder.payment.verified_at && (
                    <p className="text-[11px] text-emerald-700">Diverifikasi pada: {formatDate(trackedOrder.payment.verified_at)}</p>
                  )}
                </div>
              )}

              {/* Status Menunggu Verifikasi atau Menunggu Pembayaran */}
              {(trackedOrder.status === 'waiting_verification' || trackedOrder.status === 'waiting_payment') && (
                <div className="pt-2 border-t border-stone-200">
                  <a
                    href={getPaymentWhatsAppUrl(trackedOrder.order_number)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#1B4D3E] hover:bg-[#143B2F] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Konfirmasi Pembayaran via WhatsApp</span>
                  </a>
                </div>
              )}

              {/* Status Pending: Opsi Lanjutkan ke WhatsApp & Grace Period */}
              {trackedOrder.status === 'pending' && (
                <div className="pt-2 border-t border-stone-200 bg-amber-50/80 p-3.5 rounded-2xl space-y-2.5">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-amber-900">Menunggu Chat WhatsApp</p>
                      <p className="text-[11px] text-amber-800 leading-relaxed">
                        Pesanan Anda sudah tersimpan. Reservasi stok bibit Anda aman selama <strong>24 jam</strong> standar e-commerce. Tekan tombol di bawah untuk langsung terhubung dengan {ownerName || 'Pak Zainuri'}.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleResumeWhatsApp(trackedOrder)}
                    className="w-full bg-[#1B4D3E] hover:bg-[#143B2F] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Lanjutkan Chat WhatsApp ke Penjual</span>
                  </button>
                </div>
              )}

              {/* Status Cancelled: Info Pengembalian Stok */}
              {trackedOrder.status === 'cancelled' && (
                <div className="pt-2 border-t border-stone-200 bg-red-50 p-3.5 rounded-2xl space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-800">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>Pesanan Dibatalkan / Kedaluwarsa</span>
                  </div>
                  <p className="text-[11px] text-red-700 leading-relaxed">
                    Pesanan ini telah kedaluwarsa karena melebihi batas waktu 24 jam tanpa konfirmasi, atau telah dibatalkan. Stok bibit telah otomatis dikembalikan ke kebun. Anda dapat membuat pesanan baru kapan saja melalui katalog.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
