import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sprout, 
  MapPin, 
  Clock, 
  Truck, 
  ShieldCheck, 
  MessageCircle, 
  ExternalLink, 
  Lock,
  Phone,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { FacebookIcon, TikTokIcon } from './SocialIcons';

export default function Footer() {
  const { 
    whatsappNumber, 
    getGeneralWhatsAppUrl, 
    businessName, 
    businessSubtitle,
    tagline, 
    village, 
    district, 
    regency,
    province,
    farmLocation,
    ownerName,
    facebookUrl,
    tiktokUrl
  } = useSettings();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0f2e24] text-stone-200 mt-20 border-t border-emerald-900/50 overflow-hidden">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top Accent Gradient Border */}
      <div className="h-1 w-full bg-linear-to-r from-emerald-600 via-[#1B4D3E] to-amber-500" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-emerald-900/60">
          
          {/* Kolom 1: Brand & Narasi Singkat (col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#1B4D3E] border border-emerald-500/40 flex items-center justify-center text-emerald-300 shadow-inner">
                <Sprout className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold tracking-tight text-white">
                  {businessName || 'RUMAH BIBIT'}
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                  {village}, {district}
                </p>
              </div>
            </div>

            <p className="text-xs italic text-amber-200/90 font-serif">
              "{tagline || 'Menanam Hari Ini, Menua Esok Hari'}"
            </p>

            <p className="text-xs text-stone-300 leading-relaxed pr-2">
              Pusat penyediaan aneka bibit buah unggulan, tanaman perkebunan, dan kelapa hybrid berkualitas. Dikelola mandiri oleh Bapak {ownerName} untuk mendukung kegiatan berkebun masyarakat luas.
            </p>

            {/* Social Media & WhatsApp Pills */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-wider text-emerald-300/80 font-bold mb-2.5">
                Kanal Resmi Kami:
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/70 hover:bg-emerald-900 text-emerald-200 border border-emerald-700/40 text-xs font-semibold transition-all hover:scale-105"
                  title="WhatsApp Rumah Bibit"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>

                {facebookUrl && (
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1877F2]/20 hover:bg-[#1877F2]/30 text-blue-200 border border-[#1877F2]/40 text-xs font-semibold transition-all hover:scale-105"
                    title="Facebook Rumah Bibit"
                  >
                    <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2]" />
                    <span>Facebook</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>
                )}

                {tiktokUrl && (
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-800/80 hover:bg-stone-800 text-stone-200 border border-stone-600/40 text-xs font-semibold transition-all hover:scale-105"
                    title="TikTok Rumah Bibit"
                  >
                    <TikTokIcon className="w-3.5 h-3.5 text-stone-200" />
                    <span>TikTok</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Kolom 2: Navigasi Halaman (col-span-2) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white pb-1 border-b border-emerald-900/60 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Navigasi
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/" className="hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-emerald-500 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  <span>Beranda</span>
                </Link>
              </li>
              <li>
                <Link to="/katalog" className="hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-emerald-500 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  <span>Katalog Bibit</span>
                </Link>
              </li>
              <li>
                <Link to="/panduan" className="hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-emerald-500 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  <span>Panduan Tanam</span>
                </Link>
              </li>
              <li>
                <Link to="/profil-kebun" className="hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-emerald-500 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  <span>Profil & Lokasi</span>
                </Link>
              </li>
              <li>
                <Link to="/konfirmasi-pembayaran" className="hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-emerald-500 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  <span>Konfirmasi Bayar</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Layanan & Jam Operasional (col-span-3) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white pb-1 border-b border-emerald-900/60 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Layanan Kebun
            </h4>
            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-stone-100">Buka Setiap Hari</p>
                  <p className="text-[11px] text-stone-400">Pukul 07.00 - 18.00 WITA</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-stone-100">Pengiriman Luar Desa</p>
                  <p className="text-[11px] text-stone-400">Siap kirim sesuai kesepakatan pembeli</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-stone-100">Bibit Sehat & Siap Tanam</p>
                  <p className="text-[11px] text-stone-400">Indukan produktif & akar polybag kuat</p>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom 4: Kontak Cepat & Lokasi (col-span-3) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white pb-1 border-b border-emerald-900/60 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Hubungi Kebun
            </h4>
            
            {/* WhatsApp Mini Card */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-800/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Layanan WhatsApp Aktif
                </span>
                <span className="text-[10px] text-stone-400">Pak {ownerName}</span>
              </div>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-emerald-950 px-3 py-2 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-950 text-[#25D366]" />
                <span>Chat: {whatsappNumber}</span>
              </a>
            </div>

            {/* Alamat Mini */}
            <div className="flex items-start gap-2 text-xs text-stone-300 pt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-stone-300 leading-relaxed">
                {farmLocation || `${village}, Kec. ${district}, ${regency}, ${province}`}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Admin Portal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p className="text-center sm:text-left">
            © {currentYear} <strong className="text-stone-300 font-semibold">{businessName}</strong> · {village}, Kec. {district}, {regency}, NTB. Hak Cipta Dilindungi.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-stone-400 hover:text-emerald-300 transition-colors text-[11px] px-2.5 py-1 rounded-md hover:bg-white/5 border border-transparent hover:border-white/10"
            >
              <Lock className="w-3 h-3 text-stone-400" />
              <span>Akses Pengelola</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
