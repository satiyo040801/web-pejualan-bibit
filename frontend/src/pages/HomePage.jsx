import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, MapPin, CheckCircle2, BookOpen } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/common/ProductCard';
import { useSettings } from '../context/SettingsContext';

export default function HomePage() {
  const { 
    getHeroWhatsAppUrl,
    getLocationWhatsAppUrl,
    ownerName, 
    homeAddress, 
    farmLocation,
    heroBadge,
    heroTitle,
    heroSubtitle,
    heroImageUrl,
    heroCtaText,
    heroCtaSecondaryText,
  } = useSettings();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products/featured')
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.data);
        }
      })
      .catch((err) => console.error('Error fetching featured products:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-16 md:space-y-24 pb-12">
      
      {/* 1. HERO SECTION (Visual Reference: Dark Green Canvas + Orange Pill CTA + Asymmetric Organic Corner) */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-2.5 sm:pt-4 md:pt-6">
        <div className="relative rounded-2xl sm:rounded-3xl lg:rounded-[40px] bg-[#123629] overflow-hidden shadow-2xl shadow-emerald-950/25 border border-emerald-900/50">
          
          {/* Subtle atmospheric ambient glow */}
          <div className="absolute -top-32 -left-32 w-80 h-80 sm:w-96 sm:h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 sm:w-96 sm:h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            
            {/* Left Column: Eyebrow Badge, DM Serif Headline, Paragraph, and Pill CTAs */}
            <div className="lg:col-span-7 p-5 sm:p-10 lg:p-14 xl:p-16 space-y-5 sm:space-y-6 z-10">
              <div className="inline-flex items-center gap-2 bg-emerald-900/60 backdrop-blur-md text-emerald-200 border border-emerald-500/30 text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-1.5 rounded-full shadow-xs w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="truncate">{heroBadge}</span>
              </div>
              
              <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-extrabold text-white tracking-tight leading-[1.2]">
                {heroTitle}
              </h1>
              
              <p className="text-sm sm:text-base lg:text-lg text-emerald-100/85 leading-relaxed max-w-xl font-normal">
                {heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2 w-full sm:w-auto">
                <a
                  href={getHeroWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#EB5B28] hover:bg-[#D44E1C] active:bg-[#BC4315] text-white px-6 sm:px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-200 shadow-lg shadow-orange-950/30 hover:shadow-orange-950/50 active:scale-98 cursor-pointer whitespace-nowrap min-h-[48px]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>{heroCtaText}</span>
                </a>

                <Link
                  to="/katalog"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:bg-white/25 text-white border border-white/20 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 active:scale-98 whitespace-nowrap min-h-[48px]"
                >
                  <span>{heroCtaSecondaryText}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Image with Signature Asymmetric Top-Left Curve */}
            <div className="lg:col-span-5 h-full relative flex items-center justify-center p-3.5 sm:p-6 lg:p-0 lg:pr-8 lg:py-8 z-10">
              <div className="relative w-full h-[260px] xs:h-[300px] sm:h-[380px] lg:h-[490px] rounded-xl sm:rounded-2xl lg:rounded-none lg:rounded-tl-[80px] lg:rounded-br-[32px] overflow-hidden shadow-2xl border-2 sm:border-4 border-emerald-800/40 bg-[#163E32] group">
                <img 
                  src={heroImageUrl} 
                  alt={heroTitle}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  onError={(e) => {
                    e.target.src = '/storage/hero/hero_1795886557_t6V175wW.jpg';
                  }}
                />
                
                {/* Vignette shadow gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                
                {/* Micro info tag on the image */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between text-[11px] sm:text-xs text-emerald-100/95 bg-emerald-950/80 backdrop-blur-md px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border border-emerald-500/20 shadow-md">
                  <span className="font-semibold flex items-center gap-1.5 min-w-0 pr-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> 
                    <span className="truncate">{farmLocation?.split(',')[0] || 'Kebun Pengadangan'}</span>
                  </span>
                  <span className="text-emerald-300 font-bold shrink-0">100% Siap Tanam</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SECTION BIBIT KAMI (Web – Beranda.png) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B4D3E]">
              Bibit Kami
            </h2>
            <p className="text-stone-600 text-sm mt-1">
              Pilihan bibit unggulan siap tanam, dirawat dengan pupuk organik
            </p>
          </div>
          <Link
            to="/katalog"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#1B4D3E] hover:underline"
          >
            Semua Bibit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-stone-200/60" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* 3. PANDUAN TANAM & PERAWATAN PREVIEW (Web – Beranda.png) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B4D3E] mb-6">
          Panduan Tanam & Perawatan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Cara Penanaman */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 md:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">
                Cara Penanaman
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">
                Langkah menanam tiap jenis bibit, mulai dari pembuatan lubang hingga penanaman yang tepat tersedia di halaman produk.
              </p>
            </div>
            <div>
              <Link
                to="/panduan"
                className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Baca Panduan</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Cara Perawatan */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 md:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">
                Cara Perawatan
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">
                Tips merawat tanaman agar tumbuh sehat, pemupukan berkala, dan pengendalian hama agar cepat berbuah lebat.
              </p>
            </div>
            <div>
              <Link
                to="/panduan"
                className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Baca Panduan</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. LOKASI PEMBIBITAN (Web – Beranda.png) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B4D3E] mb-6">
          Lokasi Pembibitan
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200/80 p-6 md:p-8 flex flex-col justify-between shadow-xs">
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-emerald-800 font-bold mb-1">
                  Pemilik Kebun
                </p>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {ownerName || 'Pak Zainuri'}
                </h3>
              </div>

              <div className="space-y-2 text-sm text-stone-700">
                <p className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <span>
                    <strong>Alamat Rumah:</strong> {homeAddress}.<br />
                    <strong>Lokasi Kebun:</strong> {farmLocation}.
                  </span>
                </p>
                <p className="text-xs text-stone-500 bg-stone-50 p-3 rounded-lg border border-stone-200/60 mt-3">
                  Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli via ekspedisi atau kurir kebun.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={getLocationWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B93826] hover:bg-[#9E2D1D] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Embed / Preview Card */}
          <div className="lg:col-span-7 bg-[#D9E8CE] rounded-2xl border border-stone-200/80 overflow-hidden relative min-h-[260px] flex items-center justify-center">
            <iframe
              title="Peta Lokasi Desa Pengadangan"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15783.356784157577!2d116.484251!3d-8.513222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcc4ee560fbcfa5%3A0x6b403fbe4dcae44a!2sPengadangan%2C%20Pringgasela%2C%20East%20Lombok%20Regency%2C%20West%20Nusa%20Tenggara!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              className="w-full h-full min-h-[300px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

    </div>
  );
}
