import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  MapPin,
  Calendar,
  User,
  Sprout,
  Truck,
  CheckCircle2,
  ArrowRight,
  Compass,
  Target,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Award,
  Layers,
  Phone
} from 'lucide-react';
import { FacebookIcon, TikTokIcon } from '../components/common/SocialIcons';
import { useSettings } from '../context/SettingsContext';
import api from '../services/api';

export default function FarmProfilePage() {
  const {
    businessName,
    ownerName,
    tagline,
    businessSubtitle,
    businessType,
    establishedYear,
    subVillage,
    village,
    district,
    regency,
    province,
    managementType,
    whatsappNumber,
    homeAddress,
    farmLocation,
    shippingNotes,
    gmapsUrl,
    aboutStory,
    originStory,
    developmentStory,
    vision,
    missions,
    profileFarmImage,
    profileOwnerImage,
    facebookUrl,
    tiktokUrl,
    getWhatsAppUrl,
    getGeneralWhatsAppUrl,
    getLocationWhatsAppUrl
  } = useSettings();

  // Parse missions string into array of items
  const missionList = React.useMemo(() => {
    if (!missions) return [];
    return missions
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(line => line.replace(/^\d+[\.\)]\s*/, '')); // remove leading numbers like "1. "
  }, [missions]);

  // Dynamic Product & Varieties fetched from Database
  const [dbProducts, setDbProducts] = React.useState([]);

  React.useEffect(() => {
    api.get('/products')
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.data)) {
          setDbProducts(res.data.data);
        }
      })
      .catch((err) => console.warn('Gagal memuat produk dari database:', err));
  }, []);

  // Compute dynamic variety showcase with fallback to profile.md
  const productVarieties = React.useMemo(() => {
    if (dbProducts && dbProducts.length > 0) {
      return dbProducts.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category?.name || 'Tanaman Unggulan',
        varieties: p.varieties && p.varieties.length > 0
          ? p.varieties.map((v) => v.name)
          : ['Standar Siap Tanam'],
        desc: p.description || 'Bibit tanaman berkualitas hasil budidaya kebun Rumah Bibit Desa Pengadangan.',
        tag: p.is_featured ? 'Unggulan' : (p.stock > 0 ? 'Siap Tanam' : 'Tersedia'),
      }));
    }
    // Fallback based on profile.md
    return [
      {
        name: 'Durian',
        category: 'Tanaman Buah',
        varieties: ['Musang King', 'Montong', 'Kane', 'Durian Hitam', 'Bawor'],
        desc: 'Bibit durian kualitas unggul hasil okulasi indukan produktif, rasa manis legit dan aroma harum khas.',
        tag: 'Favorit'
      },
      {
        name: 'Alpukat',
        category: 'Tanaman Buah',
        varieties: ['Alligator', 'Miki', 'Klud', 'Mentega'],
        desc: 'Tekstur daging pulen mentega, daging tebal, biji sedang, dan adaptif ditanam di dataran rendah maupun tinggi.',
        tag: 'Unggulan'
      },
      {
        name: 'Kopi',
        category: 'Tanaman Perkebunan',
        varieties: ['Arabika'],
        desc: 'Bibit kopi Arabika lereng pegunungan Lombok yang kuat, sehat, dan berpotensi panen melimpah.',
        tag: 'Khas Lombok'
      },
      {
        name: 'Kelengkeng',
        category: 'Tanaman Buah',
        varieties: ['Merah', 'Mata Lada', 'New Kristal'],
        desc: 'Daging buah tebal manis segar, mudah berbuah di pot (tabulampot) maupun lahan pekarangan.',
        tag: 'Genjah'
      },
      {
        name: 'Jambu Kristal',
        category: 'Tanaman Buah',
        varieties: ['Jambu Kristal Non-Biji'],
        desc: 'Renyah seperti apel, rasa manis menyegarkan, hampir tanpa biji dan cepat berbuah.',
        tag: 'Segar'
      },
      {
        name: 'Kelapa Hybrid',
        category: 'Tanaman Perkebunan',
        varieties: ['Kelapa Entog', 'Kelapa Genjah'],
        desc: 'Pohon pendek cepat berbuah lebat, air kelapa manis kaya elektrolit, cocok untuk pekarangan & perkebunan.',
        tag: 'Tinggi Hasil'
      },
    ];
  }, [dbProducts]);

  // Helper to split text by double newline
  const renderParagraphs = (text) => {
    if (!text) return null;
    return text.split('\n\n').map((p, idx) => (
      <p key={idx} className="text-stone-700 text-sm sm:text-base leading-relaxed mb-4 last:mb-0">
        {p}
      </p>
    ));
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 md:py-12 space-y-12 sm:space-y-16 antialiased">

      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-br from-[#163E32] to-[#1B4D3E] text-white p-5 sm:p-10 lg:p-14 shadow-xl">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-2xs backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>Profil Resmi Usaha & Pembibitan</span>
            </div>

            <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
              {businessName} <span className="block text-emerald-200 font-sans font-medium text-lg sm:text-2xl mt-1.5">{village}, {regency}</span>
            </h1>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 max-w-xl">
              <p className="text-[11px] sm:text-xs uppercase tracking-wider text-emerald-300 font-bold mb-0.5">
                {businessSubtitle}
              </p>
              <p className="font-serif italic text-sm sm:text-lg text-emerald-50">
                "{tagline}"
              </p>
            </div>

            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-xl">
              {managementType} oleh Bapak {ownerName} sejak tahun {establishedYear}. Menyediakan aneka bibit buah unggul, tanaman perkebunan, serta biji kopi dan kemiri pilihan langsung dari kebun Desa Pengadangan.
            </p>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B93826] hover:bg-[#9E2D1D] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Hubungi via WhatsApp</span>
              </a>

              <Link
                to="/katalog"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all backdrop-blur-xs whitespace-nowrap min-h-[44px]"
              >
                <Sprout className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Lihat Katalog Bibit</span>
              </Link>

              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#1567d3] text-white px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap min-h-[44px]"
                  title="Kunjungi Halaman Facebook Rumah Bibit"
                >
                  <FacebookIcon className="w-4 h-4 shrink-0" />
                  <span>Facebook</span>
                </a>
              )}

              {tiktokUrl && (
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-900 hover:bg-black text-white border border-stone-700 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap min-h-[44px]"
                  title="Kunjungi Akun TikTok Rumah Bibit"
                >
                  <TikTokIcon className="w-4 h-4 shrink-0" />
                  <span>TikTok</span>
                </a>
              )}

              <a
                href="#lokasi-kebun"
                className="inline-flex items-center gap-2 bg-emerald-950/40 hover:bg-emerald-950/60 text-emerald-200 border border-emerald-500/30 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap min-h-[44px]"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Petunjuk Lokasi Kebun</span>
              </a>
            </div>
          </div>

          {/* Hero Right Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 bg-stone-900 group">
              <img
                src={profileFarmImage}
                alt="Kebun Rumah Bibit Pengadangan"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.target.src = "/storage/hero/hero_1795888039_gG8ZRf0a.jpeg";
                }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6">
                <div className="inline-flex items-center gap-1.5 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Kualitas Terverifikasi</span>
                </div>
                <p className="text-white font-serif font-bold text-lg leading-snug">
                  Bibit Sehat, Akar Kuat, Bebas Hama
                </p>
                <p className="text-xs text-stone-300 mt-1">
                  {farmLocation}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. STATS & KEY METRICS (4 CARDS) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:border-[#1B4D3E]/40 transition-colors">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center mb-3">
            <User className="w-5 h-5" />
          </div>
          <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider">Pemilik Kebun</p>
          <p className="font-serif text-xl sm:text-2xl font-extrabold text-[#1B4D3E] mt-1">{ownerName}</p>
          <p className="text-xs text-stone-500 mt-1">{managementType}</p>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:border-[#1B4D3E]/40 transition-colors">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center mb-3">
            <Calendar className="w-5 h-5" />
          </div>
          <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider">Tahun Berdiri</p>
          <p className="font-serif text-xl sm:text-2xl font-extrabold text-[#1B4D3E] mt-1">Tahun {establishedYear}</p>
          <p className="text-xs text-stone-500 mt-1">Beroperasi di {subVillage.split(',')[0]}</p>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:border-[#1B4D3E]/40 transition-colors">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center mb-3">
            <Sprout className="w-5 h-5" />
          </div>
          <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider">Koleksi Bibit</p>
          <p className="font-serif text-xl sm:text-2xl font-extrabold text-[#1B4D3E] mt-1">6+ Komoditas</p>
          <p className="text-xs text-stone-500 mt-1">Buah, Perkebunan, & Biji</p>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:border-[#1B4D3E]/40 transition-colors">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#1B4D3E] flex items-center justify-center mb-3">
            <Truck className="w-5 h-5" />
          </div>
          <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider">Layanan Kirim</p>
          <p className="font-serif text-lg sm:text-xl font-extrabold text-[#1B4D3E] mt-1 leading-snug">Siap Luar Desa</p>
          <p className="text-xs text-stone-500 mt-1">Pengemasan bibit rapi & aman</p>
        </div>
      </section>

      {/* 3. IDENTITAS LENGKAP USAHA */}
      <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-5">
          <div>
            <div className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full mb-1">
              Identitas Usaha
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
              Data Legalitas & Identitas Resmi Usaha
            </h2>
          </div>
          <p className="text-xs text-stone-500">
            Informasi Resmi Kebun Pembibitan Desa Pengadangan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Nama Usaha</span>
              <span className="text-sm font-bold text-stone-900">{businessName}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Nama Pemilik</span>
              <span className="text-sm font-bold text-stone-900">{ownerName}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Subjudul Usaha</span>
              <span className="text-sm font-bold text-stone-900">{businessSubtitle}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Slogan</span>
              <span className="text-sm font-bold text-stone-900 italic">"{tagline}"</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Jenis Usaha</span>
              <span className="text-sm font-bold text-stone-900 text-right">{businessType}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Tahun Berdiri</span>
              <span className="text-sm font-bold text-stone-900">{establishedYear}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Model Pengelolaan</span>
              <span className="text-sm font-bold text-stone-900">{managementType}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Dusun / Lingkungan</span>
              <span className="text-sm font-bold text-stone-900">{subVillage}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Kecamatan & Desa</span>
              <span className="text-sm font-bold text-stone-900">{village}, Kec. {district}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Kabupaten & Provinsi</span>
              <span className="text-sm font-bold text-stone-900">{regency}, {province}</span>
            </div>

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Kontak WhatsApp</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-[#1B4D3E] hover:underline flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>{whatsappNumber}</span>
              </a>
            </div>

            {facebookUrl && (
              <div className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
                <span className="text-xs font-semibold text-stone-500">Akun Facebook</span>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#1877F2] hover:underline flex items-center gap-1.5"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                  <span>Kunjungi Facebook</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            )}

            {tiktokUrl && (
              <div className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
                <span className="text-xs font-semibold text-stone-500">Akun TikTok</span>
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-stone-900 hover:underline flex items-center gap-1.5"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                  <span>Kunjungi TikTok</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            )}

            <div className="flex items-start justify-between py-2.5 px-4 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="text-xs font-semibold text-stone-500">Alamat Rumah</span>
              <span className="text-xs font-medium text-stone-800 text-right max-w-xs">{homeAddress}</span>
            </div>
          </div>
        </div>

        {/* Media Sosial Resmi Card */}
        {(facebookUrl || tiktokUrl) && (
          <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#F9F7F2] border border-stone-200/60">
            <div>
              <p className="text-xs uppercase tracking-wider text-emerald-800 font-bold">
                Dokumentasi & Media Sosial Resmi
              </p>
              <p className="text-sm font-serif font-bold text-stone-900 mt-0.5">
                Ikuti Pembaruan Stok & Dokumentasi Kebun di Facebook & TikTok
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                Lihat langsung video pemilahan bibit, testimoni pembeli, dan aktivitas kebun Rumah Bibit.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#1567d3] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow-md active:scale-95"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>Facebook Kami</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              )}
              {tiktokUrl && (
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-900 hover:bg-black text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow-md active:scale-95"
                >
                  <TikTokIcon className="w-4 h-4" />
                  <span>TikTok Kami</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 4. PROFIL USAHA */}
      <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-5 aspect-4/3 rounded-2xl overflow-hidden shadow-md border border-stone-200 relative group">
            <img
              src={profileOwnerImage}
              alt={`Pak ${ownerName}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = "/storage/hero/hero_1795888027_J7f8GFJt.jpeg";
              }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
              <p className="font-serif font-bold text-lg">{ownerName}</p>
              <p className="text-xs text-stone-300">Pengelola Mandiri Rumah Bibit Desa Pengadangan</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full">
              Profil Usaha
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
              Dedikasi untuk Budidaya Tanaman Subur & Produktif
            </h2>

            <div className="prose prose-stone max-w-none text-stone-700">
              {renderParagraphs(aboutStory)}
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200/70">
              <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{shippingNotes}</span>
            </div>
          </div>

        </div>
      </section>

      {/* 5. VISI & MISI USAHA */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full">
            Visi & Komitmen Usaha
          </div>
          <h2 className="font-serif text-3xl font-extrabold text-[#1B4D3E]">
            Visi dan Misi Usaha
          </h2>
          <p className="text-sm text-stone-600">
            Arah tujuan jangka panjang dan komitmen layanan Rumah Bibit bagi para petani & pembudidaya.
          </p>
        </div>

        {/* Visi Highlight Card */}
        <div className="rounded-3xl bg-linear-to-r from-[#163E32] to-[#1B4D3E] text-white p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-emerald-300">
              <Target className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
                Visi Rumah Bibit
              </span>
              <p className="font-serif text-lg sm:text-2xl font-bold leading-relaxed text-emerald-50">
                "{vision}"
              </p>
            </div>
          </div>
        </div>

        {/* 6 Butir Misi Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {missionList.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xs hover:border-[#1B4D3E]/40 hover:shadow-md transition-all flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#1B4D3E] font-serif font-black text-sm flex items-center justify-center shrink-0 shadow-2xs">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <p className="text-xs sm:text-sm text-stone-800 leading-relaxed font-medium pt-1">
                {m}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ASAL USUL & PERKEMBANGAN USAHA */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

        {/* Asal Usul Usaha */}
        <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B4D3E] flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Sejarah & Rintisan</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4D3E]">
                  Asal Usul Usaha & Filosofi Nama
                </h3>
              </div>
            </div>

            <div className="prose prose-stone text-stone-700 text-sm leading-relaxed">
              {renderParagraphs(originStory)}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70 text-amber-900 text-xs">
            <p className="font-bold mb-1">Filosofi Nama "Rumah Bibit"</p>
            <p>Digunakan sebagai identitas yang menggambarkan tempat penyediaan aneka jenis bibit tanaman yang ramah dan terpercaya bagi seluruh kalangan masyarakat.</p>
          </div>
        </div>

        {/* Perkembangan Usaha */}
        <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B4D3E] flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Perjalanan Usaha</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4D3E]">
                  Perkembangan & Inovasi Usaha
                </h3>
              </div>
            </div>

            <div className="prose prose-stone text-stone-700 text-sm leading-relaxed">
              {renderParagraphs(developmentStory)}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 text-emerald-900 text-xs flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
            <p>Kini siap melayani pemesanan bibit baik secara langsung maupun melalui transaksi digital terintegrasi ke seluruh penjuru Lombok.</p>
          </div>
        </div>

      </section>

      {/* 7. INFORMASI PRODUK & VARIETAS UNGGULAN */}
      <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-xs space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-100 pb-5">
          <div>
            <div className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full mb-1">
              Ragam Komoditas & Varietas
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
              Produk & Varietas Unggulan Rumah Bibit
            </h2>
            <p className="text-sm text-stone-600 mt-1 max-w-xl">
              Daftar varietas unggulan hasil budidaya kebun Rumah Bibit sesuai hasil dokumentasi wawancara resmi.
            </p>
          </div>

          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs"
          >
            <span>Buka Katalog Lengkap</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Variety Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productVarieties.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F9F7F2] rounded-2xl p-5 border border-stone-200/80 hover:border-[#1B4D3E]/40 hover:bg-white transition-all space-y-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 bg-white px-2.5 py-1 rounded-md border border-stone-200/60">
                  {item.category}
                </span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                  {item.tag}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[#1B4D3E]">
                  Bibit {item.name}
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-stone-200/60">
                <p className="text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Varietas Tersedia:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.varieties.map((v, vIdx) => (
                    <span
                      key={vIdx}
                      className="bg-white text-stone-800 border border-stone-200 text-xs px-2.5 py-1 rounded-lg font-medium"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bonus Products: Biji Kopi & Kemiri */}
        <div className="bg-emerald-50/80 rounded-2xl p-5 border border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#1B4D3E] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Menyediakan Juga: Biji Kopi Petik Pilihan & Biji Kemiri
              </p>
              <p className="text-xs text-emerald-800 mt-0.5">
                Hasil panen perkebunan lereng Pengadangan bermutu tinggi, siap diolah atau disemaikan kembali.
              </p>
            </div>
          </div>

          <Link
            to="/katalog"
            className="text-xs font-bold text-[#1B4D3E] hover:underline shrink-0"
          >
            Lihat Stok di Katalog →
          </Link>
        </div>
      </section>

      {/* 8. LOKASI KEBUN & GOOGLE MAPS */}
      <section id="lokasi-kebun" className="space-y-4 pt-4">
        <div className="text-center max-w-xl mx-auto space-y-1 mb-6">
          <div className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full">
            Lokasi & Rute
          </div>
          <h2 className="font-serif text-3xl font-extrabold text-[#1B4D3E]">
            Kunjungi Kebun Rumah Bibit
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Pilih langsung bibit di kebun atau diskusikan penjemputan di kediaman {ownerName || 'Pak Zainuri'}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Information Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 flex flex-col justify-between shadow-xs space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B4D3E] flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {village}, {district}
                </h3>
              </div>

              <div className="space-y-2 text-sm text-stone-600">
                <div>
                  <span className="font-bold text-stone-800 block text-xs uppercase tracking-wider">Lokasi Kebun Pembibitan:</span>
                  <p className="text-stone-700 mt-0.5">{farmLocation}</p>
                </div>

                <div className="pt-2">
                  <span className="font-bold text-stone-800 block text-xs uppercase tracking-wider">Alamat Kediaman Pemilik:</span>
                  <p className="text-stone-700 mt-0.5">{homeAddress}</p>
                </div>

                <div className="pt-2">
                  <span className="font-bold text-stone-800 block text-xs uppercase tracking-wider">Wilayah Administratif:</span>
                  <p className="text-stone-700 mt-0.5">Dusun {subVillage}, {village}, Kec. {district}, {regency}, {province}</p>
                </div>

                <div className="pt-2">
                  <span className="font-bold text-stone-800 block text-xs uppercase tracking-wider">Layanan Pengiriman:</span>
                  <p className="text-stone-700 mt-0.5">{shippingNotes}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-stone-100">
              <a
                href={getLocationWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#B93826] hover:bg-[#9E2D1D] text-white px-5 py-3 rounded-full text-sm font-bold transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Minta Titik Lokasi via WhatsApp</span>
              </a>

              {gmapsUrl && (
                <a
                  href={gmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Buka di Aplikasi Google Maps</span>
                </a>
              )}
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 bg-[#D9E8CE] rounded-3xl border border-stone-200/90 overflow-hidden min-h-[350px] shadow-xs">
            <iframe
              title="Peta Lokasi Kebun Desa Pengadangan"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15783.356784157577!2d116.484251!3d-8.513222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcc4ee560fbcfa5%3A0x6b403fbe4dcae44a!2sPengadangan%2C%20Pringgasela%2C%20East%20Lombok%20Regency%2C%20West%20Nusa%20Tenggara!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              className="w-full h-full min-h-[350px] border-0"
              allowFullScreen=""
              loading="lazy"
            />
          </div>

        </div>
      </section>

    </div>
  );
}
