import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MessageCircle, ShoppingBag, ArrowLeft, Check, Plus, Minus, ChevronRight } from 'lucide-react';
import api from '../services/api';
import { formatPriceRange, formatRupiah } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import NotificationAlert from '../components/common/NotificationAlert';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariety, setSelectedVariety] = useState(null);
  const [selectedSize, setSelectedSize] = useState('Sedang');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('planting'); // planting or maintenance
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${slug}`)
      .then((res) => {
        if (res.data.success) {
          const prod = res.data.data;
          setProduct(prod);
          setActiveImage(prod.primary_image?.image_path || prod.images?.[0]?.image_path || null);
          if (prod.varieties && prod.varieties.length > 0) {
            setSelectedVariety(prod.varieties[0]);
          }
          if (prod.plant_size) {
            setSelectedSize(prod.plant_size);
          }
        }
      })
      .catch((err) => console.error('Error fetching product detail:', err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-6 w-48 bg-stone-200 rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-96 bg-stone-200 rounded-2xl" />
            <div className="space-y-4">
              <div className="h-10 bg-stone-200 rounded w-3/4" />
              <div className="h-6 bg-stone-200 rounded w-1/2" />
              <div className="h-32 bg-stone-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-800">Bibit Tidak Ditemukan</h2>
        <Link to="/katalog" className="text-[#1B4D3E] font-medium underline">
          Kembali ke katalog
        </Link>
      </div>
    );
  }

  const handleDirectOrder = () => {
    // Add to cart and immediately go to checkout
    addToCart(product, selectedVariety, selectedSize, quantity);
    navigate('/checkout');
  };

  const handleAddToCart = () => {
    addToCart(product, selectedVariety, selectedSize, quantity);
    toast.success(`"${product.name}" (${quantity} polybag) berhasil ditambahkan ke keranjang!`);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 4000);
  };

  const plantingSteps = product.planting_guides?.filter((g) => g.type === 'planting') || [];
  const maintenanceSteps = product.planting_guides?.filter((g) => g.type === 'maintenance') || [];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 md:py-10 space-y-10 sm:space-y-12">
      
      {/* Breadcrumb (Web – Detail Produk.png) */}
      <nav className="flex items-center space-x-2 text-xs sm:text-sm text-stone-600 overflow-x-auto scrollbar-none py-1">
        <Link to="/" className="hover:text-[#1B4D3E] shrink-0">Beranda</Link>
        <span className="shrink-0">›</span>
        <Link to="/katalog" className="hover:text-[#1B4D3E] shrink-0">Katalog</Link>
        <span className="shrink-0">›</span>
        <span className="text-stone-900 font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Detail Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
        
        {/* Left: Photos & Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-4/3 sm:aspect-5/4 rounded-3xl bg-[#D9E8CE] border border-stone-200/80 overflow-hidden flex items-center justify-center relative shadow-xs">
            {activeImage ? (
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className={`w-full h-full ${activeImage ? 'hidden' : 'flex'} flex-col items-center justify-center bg-emerald-50 text-emerald-900 p-6 text-center`}>
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-2">
                <span className="font-serif font-bold text-lg">{product.name.slice(0, 2).toUpperCase()}</span>
              </div>
              <p className="font-serif font-bold text-lg text-emerald-950">{product.name}</p>
              <p className="text-xs text-stone-500 mt-0.5">Rumah Bibit Desa Pengadangan</p>
            </div>
          </div>

          {/* Thumbnails - Only rendered if multiple real images exist */}
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  type="button"
                  onClick={() => setActiveImage(img.image_path)}
                  className={`aspect-4/3 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    activeImage === img.image_path
                      ? 'border-[#1B4D3E] ring-2 ring-[#1B4D3E]/40 shadow-xs scale-102'
                      : 'border-stone-200/80 hover:border-stone-400 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.image_path}
                    alt={`${product.name} foto ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Ordering Options */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B4D3E]">
              {product.name}
            </h1>
            
            <p className="font-bold text-2xl sm:text-3xl text-[#B93826] mt-2">
              {formatPriceRange(product.price_min, product.price_max)}
            </p>
            
            <p className="text-xs text-stone-500 mt-1">
              Harga tergantung ukuran bibit dan varietas
            </p>

            <div className="mt-3">
              <span className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-semibold px-3 py-1 rounded-md">
                Stok {product.stock.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Varietas Pills (Web – Detail Produk.png) */}
          {product.varieties && product.varieties.length > 0 && (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-800">
                Varietas
              </label>
              <div className="flex flex-wrap gap-2">
                {product.varieties.map((v) => {
                  const isSelected = selectedVariety?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariety(v)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                        isSelected
                          ? 'bg-[#1B4D3E] text-white shadow-xs'
                          : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {v.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="text-sm text-stone-600 leading-relaxed bg-white p-4 rounded-xl border border-stone-200/80">
            {product.description || '[Deskripsi produk diisi admin]'}
          </div>

          {/* Ukuran Bibit Dropdown */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-stone-800">
              Ukuran bibit
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
            >
              <option value="Kecil (30-50 cm)">Kecil (30-50 cm)</option>
              <option value="Sedang (60-80 cm)">Sedang (60-80 cm)</option>
              <option value="Besar (90-120 cm)">Besar (90-120 cm)</option>
              <option value="Siap Berbuah / Tabulampot">Siap Berbuah / Tabulampot</option>
            </select>
          </div>

          {/* Jumlah Counter */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-stone-800">
              Jumlah
            </label>
            <div className="flex items-center space-x-3">
              <div className="flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 text-stone-600 hover:bg-stone-100 transition-colors"
                  aria-label="Kurangi jumlah"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-14 text-center font-bold text-stone-900 border-none focus:outline-hidden text-sm"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 text-stone-600 hover:bg-stone-100 transition-colors"
                  aria-label="Tambah jumlah"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-stone-500">
                Subtotal estimasi: {formatRupiah((product.base_price || product.price_min) * quantity)}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={handleDirectOrder}
              className="flex-1 flex items-center justify-center gap-2 bg-[#B93826] hover:bg-[#9E2D1D] active:scale-98 text-white py-3.5 px-6 rounded-full font-bold text-sm sm:text-base transition-all shadow-md min-h-[48px] cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Pesan via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 bg-white hover:bg-stone-50 active:scale-98 text-[#1B4D3E] border-2 border-[#1B4D3E] py-3.5 px-6 rounded-full font-bold text-sm sm:text-base transition-all min-h-[48px] cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 shrink-0" />
              <span>Tambah ke Keranjang</span>
            </button>
          </div>

          {/* Notice after adding to cart */}
          {addedNotice && (
            <NotificationAlert
              type="success"
              message={`Bibit "${product.name}" (${quantity} polybag) berhasil ditambahkan ke keranjang!`}
              action={
                <Link to="/checkout" className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline flex items-center gap-1">
                  <span>Lihat Rincian Keranjang Belanja</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              }
              onClose={() => setAddedNotice(false)}
            />
          )}

        </div>
      </div>

      {/* Bottom Section: Tabs Panduan Penanaman & Perawatan (Web – Detail Produk.png) */}
      <div className="pt-8 space-y-6">
        
        {/* Tab Buttons */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setActiveTab('planting')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              activeTab === 'planting'
                ? 'bg-[#1B4D3E] text-white shadow-xs'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50'
            }`}
          >
            Panduan Penanaman
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('maintenance')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              activeTab === 'maintenance'
                ? 'bg-[#1B4D3E] text-white shadow-xs'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50'
            }`}
          >
            Panduan Perawatan
          </button>
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-10 shadow-xs">
          <h3 className="font-serif text-2xl font-bold text-[#1B4D3E] mb-6">
            {activeTab === 'planting' ? `Cara Menanam ${product.name}` : `Cara Merawat ${product.name}`}
          </h3>

          <div className="space-y-4">
            {(activeTab === 'planting' ? plantingSteps : maintenanceSteps).length > 0 ? (
              (activeTab === 'planting' ? plantingSteps : maintenanceSteps).map((step, idx) => (
                <div key={step.id || idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                  <span className="font-serif font-bold text-lg text-[#1B4D3E] shrink-0 w-6">
                    {idx + 1}.
                  </span>
                  <div>
                    <h4 className="font-bold text-stone-900 text-base">{step.title}</h4>
                    <p className="text-sm text-stone-600 mt-1 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="space-y-3 text-stone-500 text-sm">
                <p>1. [Langkah 1 – diisi admin]</p>
                <p>2. [Langkah 2 – diisi admin]</p>
                <p>3. [Langkah 3 – diisi admin]</p>
                <p>4. [Langkah 4 – diisi admin]</p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
