import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Sprout, 
  Tags, 
  BookOpen, 
  Store, 
  LogOut, 
  ExternalLink,
  ShoppingBag,
  FileSpreadsheet,
  Menu,
  X,
  ChevronRight,
  User,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar automatically on route change on mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const userInitials = React.useMemo(() => {
    if (!user?.name) return 'ZN';
    const parts = user.name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return user.name.slice(0, 2).toUpperCase();
  }, [user?.name]);

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Produk', path: '/admin/produk', icon: Sprout },
    { name: 'Stok & Harga', path: '/admin/stok-harga', icon: Tags },
    { name: 'Panduan Tanam', path: '/admin/panduan-tanam', icon: BookOpen },
    { name: 'Profil & Info Usaha', path: '/admin/info-usaha', icon: Store },
    { name: 'Pesanan & Bukti', path: '/admin/pesanan', icon: ShoppingBag },
    { name: 'Laporan Penjualan', path: '/admin/laporan', icon: FileSpreadsheet },
  ];

  // Current active page title for header breadcrumb
  const currentNavItem = navItems.find((item) => location.pathname.startsWith(item.path));
  const currentPageTitle = currentNavItem ? currentNavItem.name : 'Panel Admin';

  return (
    <div className="h-screen h-dvh bg-[#F9F7F2] flex flex-col lg:flex-row overflow-hidden antialiased">
      
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      {/* 1. Sidebar (Deep Forest Green #163E32 - Fixed in Place on Desktop, Never Scrolls) */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-[#163E32] text-white flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:h-full lg:w-64 xl:w-72 lg:shadow-xl shrink-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        
        {/* Top Header & Navigation Links */}
        <div className="flex flex-col h-full overflow-hidden">
          
          {/* Logo Brand Header */}
          <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
            <Link to="/admin/dashboard" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center p-1 border border-white/20 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
                <img 
                  src="/images/logo-umkm.jpg" 
                  alt="Logo Rumah Bibit" 
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <p className="font-serif font-bold text-base tracking-wide uppercase text-white group-hover:text-emerald-200 transition-colors">
                  RUMAH BIBIT
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-[11px] text-emerald-300 font-medium tracking-wider">
                    Panel Admin
                  </p>
                </div>
              </div>
            </Link>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu (Scrollable if screen height is constrained) */}
          <nav className="p-3 sm:p-4 space-y-1.5 flex-1 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300/60">
              Menu Utama
            </p>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 group active:scale-98 ${
                    isActive
                      ? 'bg-[#F9F7F2] text-[#163E32] font-bold shadow-md ring-2 ring-emerald-500/20 translate-x-1'
                      : 'text-white/80 hover:bg-white/10 hover:text-white hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-1.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#163E32]/10 text-[#163E32]' : 'text-emerald-300 group-hover:text-white'
                    }`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span>{item.name}</span>
                  </div>

                  {isActive ? (
                    <ChevronRight className="w-4 h-4 text-[#163E32]" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Profile Info & Logout */}
          <div className="p-3 sm:p-4 border-t border-white/10 bg-[#123329]/60 shrink-0 space-y-2">
            <Link 
              to="/admin/profil"
              className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors group"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user?.name || 'Pak Zainuri'}
                  className="w-9 h-9 rounded-full object-cover shadow-xs border border-white/20 group-hover:scale-105 transition-transform"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-amber-500 text-stone-900 font-extrabold text-xs flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  {userInitials}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white truncate group-hover:text-emerald-200">
                  {user?.name || 'Pak Zainuri'}
                </p>
                <p className="text-[10px] text-emerald-300/80 truncate">
                  Pengelola Kebun
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-200 hover:bg-rose-500/20 hover:text-white transition-all duration-150 w-full active:scale-98"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar dari Panel</span>
            </button>
          </div>

        </div>

      </aside>

      {/* 2. Main Content Container (Full Height with Dedicated Scroll Area) */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        
        {/* Top Header Bar (Fixed at Top of Main Area) */}
        <header className="h-16 sm:h-20 bg-white/80 backdrop-blur-md shrink-0 z-30 px-4 sm:px-8 flex items-center justify-between border-b border-stone-200/60 shadow-2xs">
          
          {/* Left: Mobile Hamburger & Page Context */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100 hover:text-stone-900 transition-colors"
              aria-label="Buka Menu Sidebar"
            >
              <Menu className="w-6 h-6 text-[#163E32]" />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-400 hidden sm:inline">
                Admin
              </span>
              <span className="text-xs text-stone-300 hidden sm:inline">/</span>
              <h2 className="font-serif text-base sm:text-lg font-bold text-[#163E32] truncate">
                {currentPageTitle}
              </h2>
            </div>
          </div>

          {/* Right: Actions & User Avatar */}
          <div className="flex items-center space-x-3">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 text-stone-700 hover:text-[#163E32] text-xs font-semibold shadow-2xs transition-all active:scale-95 group"
            >
              <span>Lihat web</span>
              <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#163E32] transition-colors" />
            </Link>

            <Link
              to="/admin/profil"
              className="flex items-center space-x-2.5 p-1 rounded-full hover:bg-stone-100 transition-colors"
              title="Profil Admin"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user?.name || 'Pak Zainuri'}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover shadow-xs border border-emerald-600/30"
                />
              ) : (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-amber-500 text-stone-900 font-bold text-xs flex items-center justify-center shadow-xs">
                  {userInitials}
                </div>
              )}
              <span className="text-xs sm:text-sm font-bold text-stone-800 hidden md:inline">
                {user?.name || 'Pak Zainuri'}
              </span>
            </Link>
          </div>

        </header>

        {/* Page Content View with Dedicated Smooth Scroll (Sidebar stays 100% fixed) */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-8 lg:p-10 w-full scroll-smooth">
          <div className="max-w-7xl w-full mx-auto">
            <Outlet />
          </div>
        </main>

      </div>

    </div>
  );
}
