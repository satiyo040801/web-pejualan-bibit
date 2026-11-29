import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  LogIn, 
  Loader2, 
  ShieldCheck, 
  Sprout, 
  BarChart3, 
  BookOpenCheck, 
  KeyRound, 
  HelpCircle, 
  X, 
  MessageCircle, 
  Sparkles 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useSettings } from '../../context/SettingsContext';
import NotificationAlert from '../../components/common/NotificationAlert';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const { businessName, ownerName, whatsappNumber, village, district } = useSettings();

  // Remembered user initialization
  const rememberedUser = localStorage.getItem('rb_admin_remember_user') || '';

  const [username, setUsername] = useState(rememberedUser);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(!!rememberedUser);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  // If already logged in, redirect immediately to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      const msg = 'Mohon masukkan nama pengguna dan kata sandi Anda.';
      setErrorMsg(msg);
      toast.warning(msg);
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      await login(username.trim(), password);

      // Handle remember me persistence
      if (rememberMe) {
        localStorage.setItem('rb_admin_remember_user', username.trim());
      } else {
        localStorage.removeItem('rb_admin_remember_user');
      }

      toast.success(`Selamat datang kembali di panel ${businessName || 'Rumah Bibit'}!`);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.login?.[0] ||
        'Kombinasi nama pengguna dan kata sandi tidak cocok. Silakan periksa kembali.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const cleanWhatsappNumber = (whatsappNumber || '087763018810').replace(/^0/, '62').replace(/\D/g, '');
  const forgotWaUrl = `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
    `Halo Pak ${ownerName || 'Zainuri'} / Pengelola ${businessName || 'Rumah Bibit'}, saya memerlukan bantuan pemulihan kata sandi akun admin panel website.`
  )}`;

  return (
    <div className="h-screen h-dvh max-h-screen w-full flex bg-[#F9F7F2] relative overflow-hidden">
      
      {/* Top Mobile Bar with Back Button */}
      <div className="lg:hidden absolute top-0 left-0 right-0 px-4 py-3 flex items-center justify-between z-20 bg-[#1B4D3E] text-white shadow-sm">
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-100 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Website</span>
        </Link>
        <span className="text-[11px] font-bold tracking-wider text-emerald-200 uppercase">
          {businessName || 'Rumah Bibit'}
        </span>
      </div>

      {/* Left Brand Panel (Desktop - Fixed 1 Full Screen) */}
      <div className="hidden lg:flex lg:w-1/2 h-full bg-gradient-to-br from-[#12362B] via-[#1B4D3E] to-[#246250] text-white p-8 lg:p-10 xl:p-12 flex-col justify-between relative overflow-hidden shadow-2xl shrink-0">
        
        {/* Subtle decorative background ambient glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-black/20 blur-3xl pointer-events-none" />

        {/* Top Header: Brand Logo & Back to Website Link */}
        <div className="relative z-10 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center space-x-3 group"
            title="Kunjungi website publik"
          >
            <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center p-1 border border-white/20 group-hover:scale-105 group-hover:border-emerald-300/50 transition-all duration-300 shadow-md">
              <img 
                src="/images/logo-umkm.jpg" 
                alt={`Logo ${businessName || 'Rumah Bibit'}`}
                className="w-full h-full object-cover rounded-xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <Sprout className="w-5 h-5 text-emerald-300 hidden" />
            </div>
            <div>
              <span className="font-serif font-bold text-base tracking-wider block uppercase leading-tight">
                {businessName || 'RUMAH BIBIT'}
              </span>
              <span className="text-[10px] text-emerald-300/80 font-medium tracking-wide uppercase">
                Panel Administrasi
              </span>
            </div>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-emerald-100 font-medium backdrop-blur-md transition-all group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>Ke Website Publik</span>
          </Link>
        </div>

        {/* Headline & Value Propositions */}
        <div className="relative z-10 space-y-5 max-w-md my-auto py-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Sistem Informasi Terintegrasi</span>
          </div>

          <h1 className="font-serif text-2xl lg:text-3xl xl:text-4xl font-extrabold leading-[1.2] tracking-tight">
            Kelola bibit, stok, dan pesanan dengan mudah.
          </h1>

          <div className="space-y-2.5">
            <div className="flex items-start gap-3 p-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-300 border border-emerald-400/20">
                <Sprout className="w-3.5 h-3.5" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-white">Inventaris & Stok Real-Time</h2>
                <p className="text-[11px] text-emerald-100/80 mt-0.5 leading-relaxed">
                  Perbarui stok dan harga bibit seketika setelah terjual ke pembeli.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-300 border border-emerald-400/20">
                <BarChart3 className="w-3.5 h-3.5" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-white">Pantau Laporan Penjualan</h2>
                <p className="text-[11px] text-emerald-100/80 mt-0.5 leading-relaxed">
                  Catatan transaksi masuk, total omset, dan pesanan via WhatsApp tersusun rapi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-300 border border-emerald-400/20">
                <BookOpenCheck className="w-3.5 h-3.5" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-white">Panduan Tanam & Profil Usaha</h2>
                <p className="text-[11px] text-emerald-100/80 mt-0.5 leading-relaxed">
                  Tulis tips budidaya langsung untuk membantu para pelanggan kebun.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info & Security Assurance */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-emerald-200/70 border-t border-white/10 pt-3">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Sesi Terenkripsi & Terverifikasi</span>
          </div>
          <span>
            {village || 'Desa Pengadangan'}, {district || 'Lombok Timur'}
          </span>
        </div>

      </div>

      {/* Right Login Form Container (Exact 1 Full Screen Fit without Scroll) */}
      <div className="w-full lg:w-1/2 h-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8 overflow-hidden">
        <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-xl shadow-stone-900/5 space-y-4 my-auto">
          
          {/* Header Title */}
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 text-[#1B4D3E] text-[10px] font-bold mb-2 border border-emerald-200/60">
              <KeyRound className="w-3 h-3 text-emerald-600" />
              <span>Autentikasi Pengelola</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-[26px] font-extrabold text-[#1B4D3E] tracking-tight">
              Masuk ke Panel Admin
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Khusus pengelola kebun dan pemilik usaha {businessName || 'Rumah Bibit'}.
            </p>
          </div>

          {/* Error Alert with Snappy Animation */}
          {errorMsg && (
            <NotificationAlert
              type="error"
              title="Gagal Masuk"
              message={errorMsg}
              onClose={() => setErrorMsg('')}
            />
          )}

          {/* Login Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-3.5" noValidate>
            
            {/* Input: Nama Pengguna / Email */}
            <div className="space-y-1">
              <label 
                htmlFor="username" 
                className="block text-xs font-bold text-stone-700 tracking-wide"
              >
                Nama Pengguna atau Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  autoComplete="username"
                  autoFocus={!username}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="contoh: zainuri"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]/30 focus:border-[#1B4D3E] transition-all"
                />
              </div>
            </div>

            {/* Input: Kata Sandi with Toggle Visibility */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label 
                  htmlFor="password" 
                  className="block text-xs font-bold text-stone-700 tracking-wide"
                >
                  Kata Sandi
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs font-semibold text-[#1B4D3E] hover:text-[#12362B] hover:underline transition-colors cursor-pointer"
                >
                  Lupa kata sandi?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-10 pr-11 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]/30 focus:border-[#1B4D3E] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-700 focus:outline-hidden transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  title={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="pt-0.5">
              <label className="inline-flex items-center gap-2 text-xs text-stone-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1B4D3E] focus:ring-[#1B4D3E] border-stone-300 cursor-pointer accent-[#1B4D3E]"
                />
                <span className="font-medium">Ingat nama pengguna di perangkat ini</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1B4D3E] hover:bg-[#143B2F] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed text-white py-3 px-6 rounded-xl font-bold text-sm transition-all duration-200 shadow-md shadow-[#1B4D3E]/20 flex items-center justify-center gap-2 cursor-pointer mt-1"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Memverifikasi Kredensial...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Masuk ke Panel Admin</span>
                </>
              )}
            </button>

          </form>

          {/* Mobile Back Link below card */}
          <div className="lg:hidden text-center pt-1">
            <Link 
              to="/" 
              className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-[#1B4D3E] font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Halaman Beranda Web</span>
            </Link>
          </div>

        </div>
      </div>

      {/* Forgot Password Help Modal */}
      {showForgotModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowForgotModal(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-stone-200 animate-scale-up space-y-4"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                aria-label="Tutup modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Bantuan Pemulihan Akun
              </h3>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Untuk menjaga privasi dan keamanan inventaris usaha {businessName || 'Rumah Bibit'}, reset kata sandi dilakukan secara terverifikasi langsung dengan pemilik usaha atau pengembang sistem.
              </p>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 space-y-1">
              <p className="font-bold text-stone-900">Pengelola Utama:</p>
              <p>Bapak {ownerName || 'Zainuri'} ({whatsappNumber || '087763018810'})</p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={forgotWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
