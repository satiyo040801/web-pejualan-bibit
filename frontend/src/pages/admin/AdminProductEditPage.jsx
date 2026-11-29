import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Upload, X, ArrowLeft, Loader2, Image as ImageIcon, Trash2, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import NotificationAlert from '../../components/common/NotificationAlert';

export default function AdminProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEditing = !!id;

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [varieties, setVarieties] = useState([]);
  const [newVarietyInput, setNewVarietyInput] = useState('');
  const [description, setDescription] = useState('');
  const [priceMin, setPriceMin] = useState(45000);
  const [priceMax, setPriceMax] = useState(80000);
  const [stock, setStock] = useState(50);
  const [plantSize, setPlantSize] = useState('Sedang (50-70 cm)');
  const [isActive, setIsActive] = useState(true);

  // 4 Slot Gambar: Slot 0 (Foto Utama), Slot 1 (Foto 2), Slot 2 (Foto 3), Slot 3 (Foto 4)
  const [images, setImages] = useState(['', '', '', '']);
  const [uploadingSlot, setUploadingSlot] = useState(null); // null or 0, 1, 2, 3

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Ref input file tersembunyi
  const mainFileInputRef = useRef(null);
  const slotFileInputRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    // 1. Ambil daftar kategori
    api.get('/categories')
      .then((res) => {
        if (res.data.success) {
          setCategories(res.data.data);
          if (!categoryId && res.data.data.length > 0) {
            setCategoryId(res.data.data[0].id);
          }
        }
      })
      .catch((err) => console.error(err));

    // 2. Ambil detail produk jika sedang mengedit
    if (isEditing) {
      setLoading(true);
      api.get(`/admin/products/${id}`)
        .then((res) => {
          if (res.data.success) {
            const prod = res.data.data;
            setName(prod.name || '');
            setCategoryId(prod.category_id || '');
            setPriceMin(prod.price_min || 0);
            setPriceMax(prod.price_max || prod.price_min || 0);
            setStock(prod.stock || 0);
            setPlantSize(prod.plant_size || 'Sedang (50-70 cm)');
            setDescription(prod.description || '');
            setIsActive(prod.is_active ?? true);

            // Populate varieties
            if (prod.varieties && prod.varieties.length > 0) {
              setVarieties(prod.varieties.map((v) => v.name));
            }

            // Populate images into 4 slots
            const slotImages = ['', '', '', ''];
            if (prod.images && prod.images.length > 0) {
              prod.images.forEach((img, idx) => {
                if (idx < 4) {
                  slotImages[idx] = img.image_path;
                }
              });
            }
            setImages(slotImages);
          }
        })
        .catch((err) => {
          console.error(err);
          setErrorMsg('Gagal memuat data produk.');
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  // Handler Upload Foto ke Server
  const handleUploadFile = async (file, slotIndex) => {
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Ukuran foto maksimal 5MB.');
      toast.error('Ukuran foto maksimal 5MB.');
      return;
    }

    setUploadingSlot(slotIndex);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await api.post('/admin/products/upload-image', formData);

      if (res.data.success) {
        const uploadedUrl = res.data.url;
        setImages((prev) => {
          const next = [...prev];
          next[slotIndex] = uploadedUrl;
          return next;
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || 'Gagal mengunggah foto produk.');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleRemoveImage = (slotIndex) => {
    setImages((prev) => {
      const next = [...prev];
      next[slotIndex] = '';
      return next;
    });
  };

  const handleAddVariety = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = newVarietyInput.trim();
      if (val && !varieties.includes(val)) {
        setVarieties([...varieties, val]);
        setNewVarietyInput('');
      }
    }
  };

  const handleRemoveVariety = (index) => {
    setVarieties(varieties.filter((_, idx) => idx !== index));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');

    // Filter array gambar yang tidak kosong (Slot 0 otomatis jadi foto utama katalog)
    const validImages = images.filter((img) => img && img.trim() !== '');

    const payload = {
      name: name.trim(),
      category_id: categoryId || null,
      price_min: parseFloat(priceMin) || 0,
      price_max: parseFloat(priceMax) || parseFloat(priceMin) || 0,
      base_price: parseFloat(priceMin) || 0,
      stock: parseInt(stock, 10) || 0,
      plant_size: plantSize,
      description: description.trim(),
      is_active: isActive,
      varieties: varieties,
      images: validImages,
    };

    try {
      let res;
      if (isEditing) {
        res = await api.put(`/admin/products/${id}`, payload);
      } else {
        res = await api.post('/admin/products', payload);
      }

      if (res.data.success) {
        const msg = res.data.message || 'Produk berhasil disimpan dan disinkronkan ke katalog!';
        setSuccessMsg(msg);
        toast.success(msg);
        setTimeout(() => {
          navigate('/admin/produk');
        }, 1200);
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Gagal menyimpan produk.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-8 h-8 text-[#1B4D3E] animate-spin" />
        <p className="text-sm font-semibold text-stone-600">Memuat informasi produk...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Breadcrumb & Header (Sesuai Mockup UI) */}
      <div className="space-y-1">
        <div className="flex items-center space-x-2 text-xs text-stone-500">
          <Link to="/admin/produk" className="hover:text-[#1B4D3E]">Produk</Link>
          <span>›</span>
          <span className="text-stone-900 font-semibold">{name || (isEditing ? 'Kelapa Hybrid' : 'Tambah produk')}</span>
        </div>
        <h1 className="font-serif text-3xl font-extrabold text-[#1B4D3E]">
          {isEditing ? `Edit produk: ${name || 'Kelapa Hybrid'}` : 'Tambah Produk Baru'}
        </h1>
      </div>

      {successMsg && (
        <NotificationAlert
          type="success"
          title="Berhasil Disimpan"
          message={successMsg}
          onClose={() => setSuccessMsg('')}
        />
      )}

      {errorMsg && (
        <NotificationAlert
          type="error"
          title="Gagal Menyimpan"
          message={errorMsg}
          onClose={() => setErrorMsg('')}
        />
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Informasi Produk & Harga (Lebar 8 Kolom) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Box 1: Informasi produk */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-5">
            <h2 className="font-serif text-xl font-bold text-[#1B4D3E]">
              Informasi produk
            </h2>

            {/* Nama produk */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Nama produk *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="contoh: Kelapa Hybrid"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            {/* Kategori */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Kategori
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Varietas Tag Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-700">
                Varietas
              </label>
              <div className="flex flex-wrap gap-2">
                {varieties.map((v, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 bg-[#E8F0E4] text-[#1B4D3E] px-3.5 py-1.5 rounded-full text-xs font-bold"
                  >
                    <span>{v}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveVariety(idx)}
                      className="hover:text-red-600 transition-colors"
                      title="Hapus varietas"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={newVarietyInput}
                onChange={(e) => setNewVarietyInput(e.target.value)}
                onKeyDown={handleAddVariety}
                placeholder="Tambah varietas lalu tekan Enter (contoh: Kelapa Entog, Kelapa Genjah)"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            {/* Ukuran Bibit */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Ukuran Bibit
              </label>
              <input
                type="text"
                value={plantSize}
                onChange={(e) => setPlantSize(e.target.value)}
                placeholder="contoh: Sedang (50-70 cm)"
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            {/* Deskripsi */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Deskripsi
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tuliskan keunggulan bibit, rasa buah, dan kondisi tanaman..."
                className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>
          </div>

          {/* Box 2: Harga & stok */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-5">
            <h2 className="font-serif text-xl font-bold text-[#1B4D3E]">
              Harga & stok
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Harga terendah (Rp) *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500">Rp</span>
                  <input
                    type="number"
                    required
                    min="0"
                    value={priceMin}
                    onChange={(e) => setPriceMin(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Harga tertinggi (Rp)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500">Rp</span>
                  <input
                    type="number"
                    min="0"
                    value={priceMax}
                    onChange={(e) => setPriceMax(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Stok Bibit (Unit) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(parseInt(e.target.value, 10) || 0)}
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Foto Produk & Publikasi (Lebar 4 Kolom) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Foto produk box */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#1B4D3E]">
                Foto produk
              </h2>
              <span className="text-[11px] font-medium text-stone-400">Maks. 4 Foto</span>
            </div>

            {/* Input File Tersembunyi untuk Foto Utama (Slot 0) */}
            <input
              type="file"
              ref={mainFileInputRef}
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleUploadFile(e.target.files[0], 0)}
            />

            {/* Dropzone Foto Utama (Slot 0) */}
            {images[0] ? (
              <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-50 group aspect-4/3 flex items-center justify-center">
                <img
                  src={images[0]}
                  alt="Foto Utama"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-[#1B4D3E] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                  Foto Utama (Katalog)
                </div>
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => mainFileInputRef.current?.click()}
                    className="bg-white text-stone-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm hover:bg-stone-100"
                  >
                    Ganti
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(0)}
                    className="bg-red-600 text-white p-1.5 rounded-lg shadow-sm hover:bg-red-700"
                    title="Hapus foto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => mainFileInputRef.current?.click()}
                className="border-2 border-dashed border-stone-300 hover:border-[#1B4D3E] rounded-2xl p-6 text-center cursor-pointer transition-colors bg-[#F9F7F2] aspect-4/3 flex flex-col items-center justify-center"
              >
                {uploadingSlot === 0 ? (
                  <div className="space-y-2 flex flex-col items-center">
                    <Loader2 className="w-8 h-8 text-[#1B4D3E] animate-spin" />
                    <p className="text-xs font-semibold text-stone-600">Mengunggah foto...</p>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-stone-700">
                      Tarik foto ke sini atau klik untuk unggah
                    </p>
                    <p className="text-[11px] text-stone-400 mt-1">
                      Foto utama yang muncul di katalog (JPG, PNG, WebP)
                    </p>
                  </>
                )}
              </div>
            )}

            {/* Grid 3 Foto Tambahan: [Foto 2], [Foto 3], [Foto 4] */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[1, 2, 3].map((slotIdx) => {
                const imgUrl = images[slotIdx];
                const fileRef = slotFileInputRefs[slotIdx - 1];

                return (
                  <div key={slotIdx} className="relative">
                    <input
                      type="file"
                      ref={fileRef}
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleUploadFile(e.target.files[0], slotIdx)}
                    />

                    {imgUrl ? (
                      <div className="relative aspect-square rounded-xl overflow-hidden border border-stone-200 bg-stone-50 group">
                        <img
                          src={imgUrl}
                          alt={`Foto ${slotIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(slotIdx)}
                          className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 shadow-sm opacity-90 hover:opacity-100"
                          title="Hapus foto"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        disabled={uploadingSlot === slotIdx}
                        className="w-full aspect-square rounded-xl bg-[#E8F0E4] hover:bg-[#D9E8CE] border border-dashed border-stone-300 flex flex-col items-center justify-center text-xs font-bold text-emerald-900/70 transition-colors p-1"
                      >
                        {uploadingSlot === slotIdx ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#1B4D3E]" />
                        ) : (
                          <>
                            <span className="text-[11px]">Foto {slotIdx + 1}</span>
                            <span className="text-[9px] text-emerald-800/60 font-normal">+ Tambah</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Publikasi checkbox */}
          <div className="bg-white rounded-3xl border border-stone-200/80 p-6 shadow-xs flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-stone-900">Tampilkan di web</p>
              <p className="text-xs text-stone-500">Pembeli bisa melihat dan memesan produk ini</p>
            </div>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-5 h-5 rounded text-[#1B4D3E] focus:ring-[#1B4D3E] border-stone-300 cursor-pointer"
            />
          </div>

          {/* Action Buttons: Simpan & Batal */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving || uploadingSlot !== null}
              className="flex-1 bg-[#1B4D3E] hover:bg-[#143B2F] disabled:opacity-70 text-white py-3 rounded-full font-bold text-sm transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <span>Simpan</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('/admin/produk')}
              className="flex-1 bg-white hover:bg-stone-50 border border-stone-300 text-stone-700 py-3 rounded-full font-bold text-sm transition-colors text-center"
            >
              Batal
            </button>
          </div>

        </div>

      </form>

    </div>
  );
}
