import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowLeft, ShoppingBag, ArrowRight } from 'lucide-react';
import OrderStepper from '../components/common/OrderStepper';
import { useSettings } from '../context/SettingsContext';
import api from '../services/api';

export default function OrderPreviewWhatsAppPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { whatsappNumber, ownerName, businessName, getWhatsAppUrl } = useSettings();

  const order = location.state?.order;
  const whatsappMessage = location.state?.whatsappMessage || '';
  const whatsappUrl = location.state?.whatsappUrl || getWhatsAppUrl(whatsappMessage);

  const handleOpenWhatsApp = () => {
    // Notify backend that customer clicked WhatsApp link
    if (order?.id) {
      api.patch(`/orders/${order.id}/wa-redirected`).catch(() => {});
    }

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    // Proceed to Step 4 (Pesanan Selesai)
    navigate('/order-success', { state: { order } });
  };

  // If no active order in navigation state, show friendly redirect state
  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1B4D3E] flex items-center justify-center mx-auto shadow-xs">
          <ShoppingBag className="w-8 h-8 text-emerald-700" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
            Belum Ada Pesanan yang Dipilih
          </h2>
          <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
            Halaman pratinjau pesan WhatsApp ini terhubung dengan pesanan yang Anda buat di formulir pemesanan. Silakan pilih bibit terlebih dahulu.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-6 py-3 rounded-full font-bold text-sm shadow-xs transition-colors"
          >
            <span>Pilih Bibit di Katalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/checkout"
            className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 px-5 py-3 rounded-full font-semibold text-sm transition-colors"
          >
            <span>Lihat Keranjang</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 md:py-10 space-y-6 sm:space-y-8">
      
      {/* Stepper (Web – 5 Pratinjau WhatsApp.png) */}
      <OrderStepper currentStep={3} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left: Authentic WhatsApp Preview Simulation */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-sm bg-[#EFEAE2] rounded-3xl border border-stone-300 shadow-md overflow-hidden flex flex-col">
            
            {/* WhatsApp Header Bar */}
            <div className="bg-[#163E32] text-white px-4 py-3 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-900 font-bold flex items-center justify-center text-sm">
                ZN
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">{ownerName}</p>
                <p className="text-[11px] text-emerald-200">{businessName}</p>
              </div>
            </div>

            {/* Chat Bubble Canvas */}
            <div className="p-4 space-y-3 min-h-[320px] flex flex-col justify-end">
              <div className="bg-[#D9FDD3] self-start rounded-2xl rounded-tl-xs p-3.5 max-w-[90%] text-stone-800 text-xs sm:text-sm shadow-xs leading-relaxed">
                <pre className="whitespace-pre-wrap font-sans">
                  {whatsappMessage}
                </pre>
                <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1">
                  <span>10.24</span>
                  <span className="text-emerald-700 font-bold">✓✓</span>
                </div>
              </div>
            </div>

            {/* Fake Chat Input Bar */}
            <div className="bg-[#F0F2F5] px-4 py-2.5 border-t border-stone-200 text-xs text-stone-400">
              Ketik pesan
            </div>

          </div>
        </div>

        {/* Right: Info & Actions (Web – 5 Pratinjau WhatsApp.png) */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E]">
              Periksa pesan Anda
            </h1>
            <p className="text-stone-600 text-sm sm:text-base mt-2">
              Pesan sudah kami siapkan. Tekan tombol di bawah, lalu kirim lewat WhatsApp.
            </p>
          </div>

          {/* Checklist */}
          <div className="space-y-3 py-2">
            <div className="flex items-center gap-3 text-stone-800 text-sm sm:text-base font-medium">
              <span className="text-[#1B4D3E] font-bold text-lg">✓</span>
              <span>Nama dan pesanan sudah terisi</span>
            </div>
            <div className="flex items-center gap-3 text-stone-800 text-sm sm:text-base font-medium">
              <span className="text-[#1B4D3E] font-bold text-lg">✓</span>
              <span>Dikirim ke <strong>{whatsappNumber}</strong> ({ownerName})</span>
            </div>
            <div className="flex items-center gap-3 text-stone-800 text-sm sm:text-base font-medium">
              <span className="text-[#1B4D3E] font-bold text-lg">✓</span>
              <span>Harga dan ongkir dibahas di chat</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={handleOpenWhatsApp}
              className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-7 py-3 rounded-full font-bold text-sm sm:text-base transition-colors shadow-xs"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Buka WhatsApp</span>
            </button>

            <Link
              to="/checkout"
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 border-2 border-[#1B4D3E] text-[#1B4D3E] px-6 py-2.5 rounded-full font-semibold text-sm sm:text-base transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ubah data</span>
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
