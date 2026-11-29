import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, MessageCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { getGeneralWhatsAppUrl, businessName, village } = useSettings();
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Katalog', path: '/katalog' },
    { name: 'Panduan', path: '/panduan' },
    { name: 'Profil Kebun', path: '/profil-kebun' },
    { name: 'Konfirmasi Bayar', path: '/konfirmasi-pembayaran' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="bg-[#1B4D3E] text-white sticky top-0 z-40 shadow-sm pt-safe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-white/10 flex items-center justify-center p-1 border border-white/20 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
              <img 
                src="/images/logo-umkm.jpg" 
                alt="Logo Rumah Bibit" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=80&auto=format&fit=crop&q=80";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg lg:text-xl font-bold tracking-wide uppercase text-white group-hover:text-emerald-200 transition-colors">
                {businessName || 'RUMAH BIBIT'}
              </span>
              <span className="text-[10px] sm:text-[11px] text-emerald-200 tracking-wider">
                {village || 'Desa Pengadangan'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (Laptops, MacBooks, Large Desktops >= 1024px) */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors duration-200 hover:text-emerald-200 whitespace-nowrap py-1 ${
                  isActive(link.path)
                    ? 'text-white border-b-2 border-emerald-300 font-bold'
                    : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2.5 sm:space-x-3.5 shrink-0">
            {/* Cart Icon */}
            <Link
              to="/checkout"
              className="relative p-2 text-white/90 hover:text-white transition-colors"
              title="Keranjang Belanja"
              aria-label={`Keranjang Belanja (${totalItems} item)`}
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#B93826] text-white text-[10px] sm:text-[11px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 border-[#1B4D3E]">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* WA CTA Button (Always single-line with whitespace-nowrap) */}
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 sm:gap-2 bg-[#B93826] hover:bg-[#9E2D1D] active:scale-95 text-white px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all shadow-sm whitespace-nowrap shrink-0"
              title="Hubungi WhatsApp Pengelola"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden xl:inline">Pesan via WhatsApp</span>
              <span className="inline xl:hidden">WhatsApp</span>
            </a>

            {/* Mobile / Tablet menu trigger (Visible on Phones & Tablets < 1024px including iPad) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-white/90 hover:text-white hover:bg-white/10 active:bg-white/15 transition-colors focus:outline-hidden"
              aria-label={mobileMenuOpen ? 'Tutup Menu Navigasi' : 'Buka Menu Navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (Smooth animated dropdown for < 1024px) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#163E32] px-4 pt-3 pb-6 space-y-2 border-t border-white/10 animate-fade-in shadow-xl">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center px-3.5 py-2.5 rounded-xl text-sm sm:text-base font-semibold transition-colors min-h-[44px] ${
                  isActive(link.path)
                    ? 'bg-emerald-900/60 text-white font-bold border-l-4 border-emerald-400'
                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#B93826] hover:bg-[#9E2D1D] active:scale-98 text-white py-3 rounded-full text-sm font-bold shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
