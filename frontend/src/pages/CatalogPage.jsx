import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/common/ProductCard';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'semua');
  const [sortBy, setSortBy] = useState('newest');

  // Fetch categories from Database API
  useEffect(() => {
    api.get('/categories')
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.data)) {
          setCategories(res.data.data);
        }
      })
      .catch((err) => console.warn('Gagal memuat kategori:', err));
  }, []);

  // Dynamic filter tabs connecting database categories + quick plant tags
  const filterTabs = React.useMemo(() => {
    const list = [{ id: 'semua', label: 'Semua Produk' }];
    
    // Add real database categories
    categories.forEach((cat) => {
      list.push({ id: cat.slug, label: cat.name, type: 'category' });
    });

    // Add common plant komoditas search pills
    const plantPills = [
      { id: 'durian', label: 'Durian', type: 'plant' },
      { id: 'alpukat', label: 'Alpukat', type: 'plant' },
      { id: 'kopi', label: 'Kopi', type: 'plant' },
      { id: 'kelapa', label: 'Kelapa', type: 'plant' },
      { id: 'jambu', label: 'Jambu Kristal', type: 'plant' },
      { id: 'kelengkeng', label: 'Kelengkeng', type: 'plant' },
    ];
    plantPills.forEach((p) => {
      if (!list.some(l => l.id === p.id)) {
        list.push(p);
      }
    });

    return list;
  }, [categories]);

  const fetchProducts = () => {
    setLoading(true);
    const params = {};
    if (activeCategory && activeCategory !== 'semua') {
      const matched = filterTabs.find(t => t.id === activeCategory);
      if (matched?.type === 'category') {
        params.category = activeCategory;
      } else {
        params.search = activeCategory;
      }
    }
    if (searchTerm) {
      params.search = searchTerm;
    }
    if (sortBy) {
      params.sort = sortBy;
    }

    api.get('/products', { params })
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.data);
        }
      })
      .catch((err) => console.error('Error fetching catalog:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [activeCategory, sortBy]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6 sm:space-y-8">
      
      {/* Title & Subtitle (Web – Katalog.png) */}
      <div className="space-y-1.5 sm:space-y-2">
        <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl font-bold text-[#1B4D3E]">
          Katalog Bibit
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm md:text-base">
          Pilih bibit, lihat detail, lalu pesan lewat WhatsApp.
        </p>
      </div>

      {/* Filter Tabs (Web – Katalog.png) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none touch-pan-x">
        {filterTabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveCategory(tab.id);
                setSearchTerm('');
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                isActive
                  ? 'bg-[#1B4D3E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200/80'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search Bar & Sorting */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-3 sm:p-4 rounded-2xl border border-stone-200/80 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-96">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari bibit tanaman..."
            className="w-full bg-[#F9F7F2] border border-stone-200 rounded-full pl-10 pr-4 py-2 text-sm text-stone-800 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </form>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end text-sm text-stone-600">
          <SlidersHorizontal className="w-4 h-4 text-stone-400" />
          <span>Urutkan:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#F9F7F2] border border-stone-200 rounded-lg px-3 py-1.5 text-sm font-medium text-stone-800 focus:outline-hidden focus:ring-1 focus:ring-[#1B4D3E]"
          >
            <option value="newest">Terbaru</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
            <option value="stock_desc">Stok Terbanyak</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-white rounded-2xl h-72 animate-pulse border border-stone-200/60" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-stone-200/80 space-y-3">
          <p className="font-serif text-xl font-bold text-stone-700">Bibit Tidak Ditemukan</p>
          <p className="text-sm text-stone-500">
            Tidak ada bibit yang sesuai dengan filter "{activeCategory !== 'semua' ? activeCategory : searchTerm}".
          </p>
          <button
            onClick={() => {
              setActiveCategory('semua');
              setSearchTerm('');
            }}
            className="mt-2 text-sm font-semibold text-[#1B4D3E] underline"
          >
            Tampilkan semua bibit
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

    </div>
  );
}
