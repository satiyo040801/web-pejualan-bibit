import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmContext';
import NotificationAlert from '../../components/common/NotificationAlert';
import api from '../../services/api';
import { 
  Camera, 
  Trash2, 
  Loader2, 
  Check, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  UserCheck, 
  LogOut,
  Upload
} from 'lucide-react';

export default function AdminProfilePage() {
  const { user, setUser } = useAuth();
  const { toast } = useToast();
  const { confirm } = useConfirm();
  const fileInputRef = useRef(null);

  // Form states
  const [name, setName] = useState(user?.name || 'Pak Zainuri');
  const [username, setUsername] = useState(user?.username || 'zainuri');
  const [phone, setPhone] = useState(user?.phone || '087763018810');
  
  // Password states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password visibility states
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading & notification states
  const [savingAccount, setSavingAccount] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [accountMsg, setAccountMsg] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');
  const [errorPasswordMsg, setErrorPasswordMsg] = useState('');

  // Keep form fields synced when auth state loads from token
  useEffect(() => {
    if (user) {
      if (user.name !== undefined) setName(user.name);
      if (user.username !== undefined) setUsername(user.username);
      if (user.phone !== undefined) setPhone(user.phone);
    }
  }, [user]);

  // Compute initials (e.g. "PZ" or "ZN")
  const userInitials = useMemo(() => {
    if (!user?.name) return 'ZN';
    const parts = user.name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return user.name.slice(0, 2).toUpperCase();
  }, [user?.name]);

  // Format joined date dynamically
  const formattedJoinedDate = useMemo(() => {
    if (!user?.created_at) return 'November 2026';
    try {
      const date = new Date(user.created_at);
      return date.toLocaleDateString('id-ID', {
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return 'November 2026';
    }
  }, [user?.created_at]);

  // Handle avatar upload from device
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Format berkas harus berupa gambar (JPG, PNG, atau WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran gambar maksimal adalah 5 MB.');
      return;
    }

    const formData = new FormData();
    formData.append('avatar', file);

    setUploadingAvatar(true);
    try {
      const res = await api.post('/auth/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setUser(res.data.user);
        toast.success('Foto profil berhasil diperbarui!');
      }
    } catch (err) {
      toast.error('Gagal mengunggah foto profil: ' + (err.response?.data?.message || err.message));
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDeleteAvatar = async () => {
    const ok = await confirm({
      title: 'Hapus Foto Profil?',
      message: 'Foto profil saat ini akan dihapus dan tampilan avatar akan kembali ke inisial nama akun.',
      confirmText: 'Ya, Hapus Foto',
      cancelText: 'Batal',
      type: 'warning',
    });
    if (!ok) return;

    setUploadingAvatar(true);
    try {
      const res = await api.delete('/auth/avatar');
      if (res.data.success) {
        setUser(res.data.user);
        toast.success('Foto profil berhasil dihapus, kembali ke inisial default.');
      }
    } catch (err) {
      toast.error('Gagal menghapus foto profil: ' + (err.response?.data?.message || err.message));
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Update account details (name, username, phone)
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingAccount(true);
    setAccountMsg('');
    try {
      const res = await api.put('/auth/profile', {
        name,
        username,
        phone,
      });
      if (res.data.success) {
        setUser(res.data.user);
        const msg = 'Data akun berhasil diperbarui dan disinkronkan.';
        setAccountMsg(msg);
        toast.success(msg);
        setTimeout(() => setAccountMsg(''), 4000);
      }
    } catch (err) {
      toast.error('Gagal memperbarui profil: ' + (err.response?.data?.message || err.message));
    } finally {
      setSavingAccount(false);
    }
  };

  // Update password
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      const msg = 'Konfirmasi kata sandi baru tidak cocok. Harap periksa kembali.';
      setErrorPasswordMsg(msg);
      toast.error(msg);
      return;
    }
    if (newPassword.length < 8) {
      const msg = 'Kata sandi baru minimal 8 karakter.';
      setErrorPasswordMsg(msg);
      toast.error(msg);
      return;
    }

    setSavingPassword(true);
    setPasswordMsg('');
    setErrorPasswordMsg('');

    try {
      const res = await api.put('/auth/password', {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });

      if (res.data.success) {
        const msg = 'Kata sandi berhasil diubah! Gunakan kata sandi baru untuk login berikutnya.';
        setPasswordMsg(msg);
        toast.success(msg);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => setPasswordMsg(''), 5000);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.current_password?.[0] || 'Gagal mengubah kata sandi.';
      setErrorPasswordMsg(msg);
      toast.error(msg);
    } finally {
      setSavingPassword(false);
    }
  };

  // Revoke all sessions across all devices
  const handleRevokeAll = async () => {
    const ok = await confirm({
      title: 'Keluar dari Semua Perangkat?',
      message: 'Semua sesi login aktif di perangkat lain akan segera dicabut. Anda harus memasukkan kata sandi kembali untuk login di perangkat ini.',
      confirmText: 'Keluar dari Semua Sesi',
      cancelText: 'Batal',
      type: 'warning',
    });
    if (!ok) return;

    try {
      await api.post('/auth/revoke-all');
      localStorage.removeItem('rb_admin_token');
      localStorage.removeItem('rb_admin_user');
      window.location.href = '/admin/login';
    } catch (err) {
      toast.error('Gagal revoke sesi: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Hidden file input for avatar upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/jpg, image/webp"
        onChange={handleAvatarChange}
        className="hidden"
      />

      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-extrabold text-[#1B4D3E]">
          Profil Admin
        </h1>
        <p className="text-sm text-stone-600 mt-0.5">
          Kelola akun dan keamanan Anda
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Card: Avatar info */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-stone-200/80 p-8 shadow-xs text-center space-y-5">
          
          {/* Avatar Container with Hover Upload Overlay */}
          <div className="relative w-28 h-28 mx-auto group">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user?.name || 'Admin'}
                className="w-28 h-28 rounded-full object-cover border-3 border-emerald-600/30 shadow-md group-hover:opacity-90 transition-opacity"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-amber-500 text-stone-900 font-extrabold text-3xl flex items-center justify-center shadow-md">
                {userInitials}
              </div>
            )}

            {/* Loading Spinner Overlay */}
            {uploadingAvatar && (
              <div className="absolute inset-0 bg-black/60 rounded-full flex flex-col items-center justify-center text-white backdrop-blur-2xs">
                <Loader2 className="w-7 h-7 animate-spin text-emerald-400" />
                <span className="text-[10px] font-bold mt-1">Mengunggah...</span>
              </div>
            )}

            {/* Quick Hover Icon */}
            {!uploadingAvatar && (
              <button
                type="button"
                onClick={handleAvatarClick}
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1B4D3E] text-white flex items-center justify-center shadow-md hover:bg-[#143B2F] transition-all hover:scale-110"
                title="Ganti Foto Profil"
              >
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              {user?.name || 'Pak Zainuri'}
            </h2>
            <div className="mt-1">
              <span className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full">
                Pemilik · Admin utama
              </span>
            </div>
          </div>

          {/* Action Buttons for Avatar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleAvatarClick}
              disabled={uploadingAvatar}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#1B4D3E] text-[#1B4D3E] hover:bg-[#1B4D3E] hover:text-white font-semibold text-xs transition-colors shadow-2xs active:scale-95 disabled:opacity-50"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Ganti foto</span>
            </button>

            {user?.avatar && (
              <button
                type="button"
                onClick={handleDeleteAvatar}
                disabled={uploadingAvatar}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-stone-200 text-stone-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 text-xs font-medium transition-colors active:scale-95 disabled:opacity-50"
                title="Hapus foto dan kembali ke inisial"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            )}
          </div>

          <div className="pt-4 border-t border-stone-100 text-left text-xs text-stone-500 space-y-2">
            <p><strong>Bergabung:</strong> {formattedJoinedDate}</p>
            <p><strong>Login terakhir:</strong> Hari ini (Sesi aktif)</p>
          </div>
        </div>

        {/* Right Column: Data Akun & Ubah Kata Sandi */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Card 1: Data akun */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-5">
            <h2 className="font-serif text-xl font-bold text-[#1B4D3E]">
              Data akun
            </h2>

            {accountMsg && (
              <NotificationAlert
                type="success"
                message={accountMsg}
                onClose={() => setAccountMsg('')}
              />
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Nama lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Nama pengguna
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Nomor WhatsApp
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="087763018810"
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={savingAccount}
                  className="bg-[#1B4D3E] hover:bg-[#143B2F] disabled:opacity-70 text-white px-6 py-2.5 rounded-full font-bold text-xs transition-colors shadow-xs active:scale-95"
                >
                  {savingAccount ? 'Menyimpan...' : 'Simpan data akun'}
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: Ubah kata sandi */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-5">
            <h2 className="font-serif text-xl font-bold text-[#1B4D3E]">
              Ubah kata sandi
            </h2>

            {passwordMsg && (
              <NotificationAlert
                type="success"
                message={passwordMsg}
                onClose={() => setPasswordMsg('')}
              />
            )}

            {errorPasswordMsg && (
              <NotificationAlert
                type="error"
                message={errorPasswordMsg}
                onClose={() => setErrorPasswordMsg('')}
              />
            )}

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              {/* Kata Sandi Lama */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Kata sandi lama
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-4 pr-11 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1"
                    title={showCurrentPassword ? 'Sembunyikan' : 'Tampilkan'}
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Kata Sandi Baru */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Kata sandi baru
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-4 pr-11 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1"
                    title={showNewPassword ? 'Sembunyikan' : 'Tampilkan'}
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-stone-400">
                  Minimal 8 karakter, campur huruf dan angka.
                </p>
              </div>

              {/* Ulangi Kata Sandi Baru */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Ulangi kata sandi baru
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-4 pr-11 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1"
                    title={showConfirmPassword ? 'Sembunyikan' : 'Tampilkan'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="bg-[#1B4D3E] hover:bg-[#143B2F] disabled:opacity-70 text-white px-6 py-2.5 rounded-full font-bold text-xs transition-colors shadow-xs active:scale-95"
                >
                  {savingPassword ? 'Mengubah...' : 'Ubah kata sandi'}
                </button>
              </div>
            </form>
          </div>

          {/* Card 3: Keluar dari semua perangkat */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-bold text-sm text-stone-900">Keluar dari semua perangkat</p>
              <p className="text-xs text-stone-500">Gunakan jika login di perangkat orang lain</p>
            </div>
            <button
              type="button"
              onClick={handleRevokeAll}
              className="px-5 py-2.5 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors active:scale-95"
            >
              Keluar semua
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
