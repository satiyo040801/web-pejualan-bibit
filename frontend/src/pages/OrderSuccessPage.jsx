import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Check, ArrowRight, BookOpen, CreditCard } from 'lucide-react';
import OrderStepper from '../components/common/OrderStepper';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';

export default function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;
  const { saveOrderToHistory } = useCart();
  const { whatsappNumber, getWhatsAppUrl, ownerName } = useSettings();

  useEffect(() => {
    if (order?.order_number) {
      saveOrderToHistory(order);
    }
  }, [order]);

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 md:py-10 space-y-6 sm:space-y-8">
      
      {/* Stepper (Web – 6 Pesanan selesai.png) */}
      <OrderStepper currentStep={4} />

      {/* Main Container */}
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-stone-200/80 p-8 sm:p-12 shadow-xs text-center space-y-6">
        
        {/* Large Green Check Icon */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#1B4D3E] text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
          <Check className="w-9 h-9 sm:w-11 sm:h-11 stroke-[2.5]" />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
            Pesanan Anda sudah diteruskan
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            {ownerName || 'Pak Zainuri'} akan membalas lewat WhatsApp untuk konfirmasi stok, harga, dan pengiriman.
          </p>
          {order?.order_number && (
            <div className="inline-block bg-stone-100 text-stone-700 text-xs font-mono font-semibold px-3 py-1 rounded-md mt-2">
              Nomor Pesanan: {order.order_number}
            </div>
          )}
        </div>

        {/* 3 Steps Recap */}
        <div className="space-y-3 text-left max-w-md mx-auto pt-4 border-t border-stone-100">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-[#E8F0E4] text-[#1B4D3E] font-bold text-xs flex items-center justify-center">
              1
            </span>
            <span className="text-sm font-medium text-stone-800">
              Konfirmasi stok dan harga
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-[#E8F0E4] text-[#1B4D3E] font-bold text-xs flex items-center justify-center">
              2
            </span>
            <span className="text-sm font-medium text-stone-800">
              Sepakat pembayaran dan pengiriman
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-[#E8F0E4] text-[#1B4D3E] font-bold text-xs flex items-center justify-center">
              3
            </span>
            <span className="text-sm font-medium text-stone-800">
              Bibit diambil atau dikirim
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6">
          <Link
            to="/katalog"
            className="w-full sm:w-auto bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-6 py-3 rounded-full font-bold text-sm transition-colors shadow-xs"
          >
            Kembali ke katalog
          </Link>

          <Link
            to="/panduan"
            className="w-full sm:w-auto bg-[#B93826] hover:bg-[#9E2D1D] text-white px-6 py-3 rounded-full font-bold text-sm transition-colors shadow-xs"
          >
            Baca panduan tanam
          </Link>

          <Link
            to="/konfirmasi-pembayaran"
            className="w-full sm:w-auto bg-stone-100 hover:bg-stone-200 text-stone-800 px-5 py-3 rounded-full font-semibold text-sm transition-colors"
          >
            Konfirmasi Transfer Bank
          </Link>
        </div>

        {/* Belum dibalas footer note */}
        <p className="text-xs text-stone-500 pt-4">
          Belum dibalas? Hubungi {ownerName} lagi di{' '}
          <a
            href={getWhatsAppUrl(`Halo ${ownerName}, saya ingin menanyakan status pesanan saya sebelumnya`)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1B4D3E] font-bold underline"
          >
            {whatsappNumber}
          </a>.
        </p>

      </div>

    </div>
  );
}
