import React, { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Sprout, 
  Droplets, 
  Sparkles, 
  Scissors, 
  ShieldAlert, 
  Sun, 
  Calendar, 
  Layers, 
  Award, 
  CheckCircle2, 
  MessageCircle, 
  ArrowRight, 
  BookOpen, 
  Info, 
  Check, 
  HelpCircle,
  FlaskConical,
  TreeDeciduous,
  Search,
  Maximize2
} from 'lucide-react';
import api from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { PLANTING_GUIDES_DATA } from '../data/plantingGuideData';

export default function PlantingGuidePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { getWhatsAppUrl, getGuideWhatsAppUrl, ownerName } = useSettings();
  
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('planting'); // 'planting' | 'maintenance' | 'fertilizer' | 'stages'
  const [loading, setLoading] = useState(true);
  const [guideDetail, setGuideDetail] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all active products
  useEffect(() => {
    api.get('/products')
      .then((res) => {
        if (res.data.success && res.data.data.length > 0) {
          const prods = res.data.data;
          setProducts(prods);
          
          const initialSlug = searchParams.get('bibit');
          const found = initialSlug
            ? prods.find((p) => p.slug === initialSlug)
            : prods.find((p) => p.slug === 'durian') || prods[0];
          
          setSelectedProduct(found);
        }
      })
      .catch((err) => console.error('Error fetching guide products:', err))
      .finally(() => setLoading(false));
  }, [searchParams]);

  // Fetch dynamic guide steps from backend API for the selected product
  useEffect(() => {
    if (selectedProduct?.id) {
      api.get(`/guides/${selectedProduct.id}`)
        .then((res) => {
          if (res.data.success) {
            setGuideDetail(res.data.data);
          }
        })
        .catch((err) => console.error('Error fetching product guide:', err));
    }
  }, [selectedProduct]);

  // Handle plant selector click
  const handleSelectProduct = (prod) => {
    setSelectedProduct(prod);
    setSearchParams({ bibit: prod.slug });
  };

  // Get rich curated botanical data matching current product
  const botanicalData = useMemo(() => {
    if (!selectedProduct) return null;
    const slug = selectedProduct.slug?.toLowerCase();
    
    // Direct match or partial match
    if (PLANTING_GUIDES_DATA[slug]) return PLANTING_GUIDES_DATA[slug];
    
    for (const key of Object.keys(PLANTING_GUIDES_DATA)) {
      if (slug.includes(key) || key.includes(slug)) {
        return PLANTING_GUIDES_DATA[key];
      }
    }
    
    // Default fallback to first entry
    return Object.values(PLANTING_GUIDES_DATA)[0];
  }, [selectedProduct]);

  // Combine database steps with fallback botanical steps
  const plantingSteps = useMemo(() => {
    if (guideDetail?.planting && guideDetail.planting.length > 0) {
      return guideDetail.planting;
    }
    return botanicalData?.plantingSteps || [];
  }, [guideDetail, botanicalData]);

  const maintenanceSteps = useMemo(() => {
    if (guideDetail?.maintenance && guideDetail.maintenance.length > 0) {
      return guideDetail.maintenance;
    }
    return botanicalData?.maintenanceSteps || [];
  }, [guideDetail, botanicalData]);

  // Filtered products list for search
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter((p) => 
      p.name.toLowerCase().includes(q) || 
      p.slug.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  // Tabs navigation items
  const tabs = [
    { id: 'planting', label: 'Cara Penanaman', icon: Sprout, count: plantingSteps.length },
    { id: 'maintenance', label: 'Perawatan Rutin', icon: Droplets, count: maintenanceSteps.length },
    { id: 'fertilizer', label: 'Pemupukan & Dosis', icon: FlaskConical, count: botanicalData?.fertilizers?.length || 6 },
    { id: 'stages', label: 'Tahapan & Varietas', icon: TreeDeciduous, count: botanicalData?.growthStages?.length || 5 },
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center min-h-[450px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-stone-600">Memuat panduan penanaman resmi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6 sm:space-y-8 animate-fadeIn">
      
      {/* 1. Header Banner */}
      <div className="space-y-2 border-b border-stone-200 pb-5 sm:pb-6">
        <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-[#1B4D3E] px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs">
          <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
          <span>Panduan Agrikultur Resmi • Kebun Rumah Bibit</span>
        </div>

        <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B4D3E] tracking-tight">
          Panduan Penanaman & Perawatan Bibit
        </h1>
        
        <p className="text-stone-600 text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed">
          Panduan komprehensif mulai dari persiapan lubang tanam, pemeliharaan rutin, jadwal dosis pemupukan organik & NPK, hingga tahapan pohon berbuah sesuai dokumen budidaya resmi Rumah Bibit Pengadangan.
        </p>
      </div>

      {/* 2. Plant Selection Bar with Search */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1B4D3E]" />
            Pilih Jenis Tanaman / Bibit:
          </span>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari bibit (durian, alpukat...)"
              className="w-full bg-white border border-stone-200 rounded-full pl-9 pr-4 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </div>
        </div>

        {/* Plant Selector Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none touch-pan-x">
          {filteredProducts.map((p) => {
            const isSelected = selectedProduct?.id === p.id;
            const bData = PLANTING_GUIDES_DATA[p.slug] || {};
            const iconEmoji = bData.icon || '🌱';

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectProduct(p)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B4D3E] text-white shadow-sm ring-2 ring-[#1B4D3E]/30 scale-[1.02]'
                    : 'bg-white text-stone-700 hover:text-stone-900 hover:bg-stone-50 border border-stone-200/90 shadow-2xs'
                }`}
              >
                <span className="text-base">{iconEmoji}</span>
                <span>{p.name}</span>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Featured Plant Overview Card */}
      {selectedProduct && botanicalData && (
        <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-50 rounded-full pointer-events-none blur-2xl" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-2xl sm:text-3xl">{botanicalData.icon}</span>
                <span className="text-xs font-bold bg-[#E8F0E4] text-[#1B4D3E] px-3 py-1 rounded-full">
                  {botanicalData.category}
                </span>
                {botanicalData.latinName && (
                  <span className="text-xs italic text-stone-500 font-serif">
                    ({botanicalData.latinName})
                  </span>
                )}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
                Panduan Budidaya {botanicalData.name}
              </h2>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {botanicalData.summary}
              </p>

              {/* Varieties Pill List */}
              {botanicalData.varieties && botanicalData.varieties.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs font-bold text-stone-700 mr-1">
                    Varietas di Rumah Bibit:
                  </span>
                  {botanicalData.varieties.map((v, i) => (
                    <span 
                      key={i} 
                      className="bg-emerald-50 text-[#1B4D3E] border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded-lg"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              )}

              {/* Special Note (e.g. for Kopi Arabika) */}
              {botanicalData.specialNote && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">{botanicalData.specialNote}</span>
                </div>
              )}
            </div>

            {/* Quick Fact Metrics Box */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 lg:w-96 shrink-0 bg-[#F9F7F2] p-4 rounded-2xl border border-stone-200/80">
              <div className="bg-white p-3 rounded-xl border border-stone-100 shadow-2xs space-y-1">
                <span className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-[#1B4D3E]" /> Jarak Tanam
                </span>
                <p className="text-xs font-bold text-stone-900">{botanicalData.quickFacts.spacing}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-stone-100 shadow-2xs space-y-1">
                <span className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Sun className="w-3 h-3 text-amber-600" /> Sinar Matahari
                </span>
                <p className="text-xs font-bold text-stone-900 truncate" title={botanicalData.quickFacts.sunlight}>
                  {botanicalData.quickFacts.sunlight.split('(')[0]}
                </p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-stone-100 shadow-2xs space-y-1">
                <span className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-sky-600" /> Kebutuhan Air
                </span>
                <p className="text-xs font-bold text-stone-900 truncate" title={botanicalData.quickFacts.watering}>
                  {botanicalData.quickFacts.watering.split('(')[0]}
                </p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-stone-100 shadow-2xs space-y-1">
                <span className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Award className="w-3 h-3 text-emerald-600" /> Mulai Berbuah
                </span>
                <p className="text-xs font-bold text-stone-900 truncate" title={botanicalData.quickFacts.harvestTime}>
                  {botanicalData.quickFacts.harvestTime.split('(')[0]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Interactive Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1B4D3E] text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-50 border border-stone-200/90'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-stone-500'}`} />
              <span>{tab.label}</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                isActive ? 'bg-emerald-900/60 text-emerald-200' : 'bg-stone-100 text-stone-500'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 5. Main Content Grid: Tabs Content (Left 8 Cols) + Sticky CTA Card (Right 4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (8 Cols): Content based on Active Tab */}
        <div className="lg:col-span-8 space-y-6">

          {/* ================= TAB 1: CARA PENANAMAN ================= */}
          {activeTab === 'planting' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="font-serif text-xl font-bold text-[#1B4D3E] flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-emerald-700" />
                  <span>Tahap Penanaman dari Awal ({plantingSteps.length} Langkah)</span>
                </h3>
                <span className="text-xs text-stone-500 font-medium">Langkah praktis & teruji</span>
              </div>

              <div className="space-y-3">
                {plantingSteps.map((step, idx) => {
                  const stepNumber = step.step || step.step_number || idx + 1;
                  const stepTitle = step.title || `Langkah ${stepNumber}`;
                  const stepDesc = step.desc || step.description || '';

                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-2xs hover:shadow-xs transition-shadow flex gap-4 items-start"
                    >
                      {/* Step Number Circle */}
                      <div className="w-9 h-9 rounded-xl bg-[#E8F0E4] text-[#1B4D3E] font-bold text-sm flex items-center justify-center shrink-0 border border-emerald-200 shadow-2xs">
                        {stepNumber}
                      </div>

                      <div className="space-y-1.5 flex-1">
                        <h4 className="font-bold text-stone-900 text-sm sm:text-base">
                          {stepTitle}
                        </h4>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {stepDesc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Extra planting tip box */}
              <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 space-y-1 leading-relaxed">
                  <span className="font-bold">Tips Sukses dari {ownerName || 'Pak Zainuri'}:</span>
                  <p>
                    Kunci utama tanaman tumbuh cepat dan tidak stres adalah membiarkan lubang tanam diperam pupuk kandang matang selama minimal 1 minggu sebelum ditanami, serta melepaskan polybag secara hati-hati tanpa memecahkan tanah akar.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: CARA PERAWATAN ================= */}
          {activeTab === 'maintenance' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="font-serif text-xl font-bold text-[#1B4D3E] flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-emerald-700" />
                  <span>Panduan Pemeliharaan & Perawatan Rutin</span>
                </h3>
                <span className="text-xs text-stone-500 font-medium">Perawatan berkala</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {maintenanceSteps.map((m, idx) => {
                  const mTitle = m.title || `Perawatan ${idx + 1}`;
                  const mDesc = m.desc || m.description || '';

                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-2xs hover:shadow-xs transition-all space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#E8F0E4] text-[#1B4D3E] flex items-center justify-center shrink-0">
                          <Check className="w-4 h-4 text-[#1B4D3E]" />
                        </div>
                        <h4 className="font-bold text-stone-900 text-sm">
                          {mTitle}
                        </h4>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed flex-1">
                        {mDesc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Maintenance checklist box */}
              <div className="bg-[#F9F7F2] border border-stone-200 rounded-2xl p-5 space-y-2">
                <h4 className="text-xs font-bold text-stone-800 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-emerald-700" />
                  Pencegahan Hama Alami:
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Lakukan pembersihan gulma piringan dan pemangkasan tunas air secara rutin agar udara dan sinar matahari masuk leluasa ke dalam kanopi. Sirkulasi udara yang baik merupakan cara paling efektif mencegah jamur dan serangan hama ulat atau kutu.
                </p>
              </div>
            </div>
          )}

          {/* ================= TAB 3: PEMUPUKAN & DOSIS ================= */}
          {activeTab === 'fertilizer' && botanicalData && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="font-serif text-xl font-bold text-[#1B4D3E] flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-emerald-700" />
                  <span>Jenis Pupuk & Jadwal Dosis Pemupukan</span>
                </h3>
                <span className="text-xs text-stone-500 font-medium">Nutrisi berimbang</span>
              </div>

              {/* Fertilizer Types Table */}
              <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-2xs">
                <div className="p-4 bg-emerald-50/60 border-b border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1B4D3E] uppercase tracking-wider">
                    Jenis Pupuk yang Dianjurkan & Fungsinya
                  </span>
                </div>
                <div className="divide-y divide-stone-100">
                  {botanicalData.fertilizers?.map((f, i) => (
                    <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-stone-50/50 transition-colors">
                      <div className="font-bold text-xs sm:text-sm text-stone-900 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#1B4D3E]" />
                        <span>{f.name}</span>
                      </div>
                      <div className="text-xs text-stone-600 sm:text-right max-w-md">
                        {f.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dosage by Age Table / Cards */}
              <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
                <h4 className="font-serif text-base font-bold text-[#1B4D3E] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span>Panduan Pemupukan Berdasarkan Umur / Fase Tanaman</span>
                </h4>

                <div className="space-y-2.5">
                  {botanicalData.dosageSchedule?.map((d, i) => (
                    <div key={i} className="p-3.5 bg-[#F9F7F2] rounded-xl border border-stone-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="font-bold text-xs text-[#1B4D3E] shrink-0 sm:w-48">
                        {d.age}
                      </span>
                      <span className="text-xs text-stone-700 leading-relaxed flex-1">
                        {d.dosage}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-stone-500 italic pt-1">
                  * Dosis dapat disesuaikan dengan tingkat kesuburan tanah dan kondisi visual daun tanaman. Pemupukan kimia (NPK/KCl/SP-36) sebaiknya dibenamkan dalam rorak/parit melingkar di bawah kanopi terluar pohon.
                </p>
              </div>
            </div>
          )}

          {/* ================= TAB 4: TAHAPAN BERBUAH & VARIETAS ================= */}
          {activeTab === 'stages' && botanicalData && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="font-serif text-xl font-bold text-[#1B4D3E] flex items-center gap-2">
                  <TreeDeciduous className="w-5 h-5 text-emerald-700" />
                  <span>Tahapan Pertumbuhan Pohon Menuju Masa Berbuah</span>
                </h3>
                <span className="text-xs text-stone-500 font-medium">Timeline panen</span>
              </div>

              {/* Growth Timeline */}
              <div className="space-y-3 relative pl-6 border-l-2 border-emerald-200 ml-3">
                {botanicalData.growthStages?.map((stage, i) => (
                  <div key={i} className="relative group">
                    {/* Circle Node */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#1B4D3E] shadow-2xs group-hover:scale-125 transition-transform" />

                    <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-2xs space-y-1">
                      <span className="text-xs font-bold text-[#1B4D3E] block">
                        {stage.stage}
                      </span>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {stage.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Varieties Detail Cards */}
              {botanicalData.varietyDetails && botanicalData.varietyDetails.length > 0 && (
                <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
                  <h4 className="font-serif text-base font-bold text-[#1B4D3E] flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-700" />
                    <span>Karakteristik Varietas Unggulan {botanicalData.name}</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {botanicalData.varietyDetails.map((v, i) => (
                      <div key={i} className="p-3.5 bg-emerald-50/50 rounded-xl border border-emerald-200/60 space-y-1">
                        <span className="font-bold text-xs text-[#1B4D3E] block">
                          Varietas {v.name}
                        </span>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          {v.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Right Column (4 Cols): Sticky Action & Product Info Card */}
        {selectedProduct && (
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            
            {/* Ready to Plant Card */}
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 shadow-xs space-y-5">
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Ketersediaan Bibit Kebun
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4D3E]">
                  Tertarik Menanam {selectedProduct.name}?
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Bibit unggul dirawat dengan pupuk organik di kebun Pengadangan, batang kokoh siap tanam ke lahan atau pekarangan Anda.
                </p>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-[#F9F7F2] rounded-2xl border border-stone-200/80">
                <div>
                  <span className="text-[11px] text-stone-500 block">Stok Kebun Saat Ini:</span>
                  <span className="text-sm font-extrabold text-[#1B4D3E]">
                    {selectedProduct.stock > 0 ? `${selectedProduct.stock} polybag siap tanam` : 'Hubungi Penjual'}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <Check className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-2.5">
                <Link
                  to={`/produk/${selectedProduct.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] text-white py-3 px-6 rounded-full font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-sm"
                >
                  <span>Lihat Detail & Harga Bibit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={getGuideWhatsAppUrl(selectedProduct?.name || 'bibit tanaman')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#EB5B28] hover:bg-[#D44E1C] text-white py-3 px-6 rounded-full font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quality Guarantee Card */}
            <div className="bg-[#123629] text-white rounded-3xl p-6 shadow-md border border-emerald-900/60 space-y-3 relative overflow-hidden">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-300" />
                <h4 className="font-serif text-base font-bold text-white">
                  Jaminan Kualitas Rumah Bibit
                </h4>
              </div>

              <ul className="text-xs text-emerald-100/90 space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Bibit hasil perbanyakan vegetatif pilihan (okulasi, sambung pucuk, cangkok).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Akar telah matang di polybag, minim stres pasca tanam.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Konsultasi penanaman gratis seumur hidup bersama pengelola kebun.</span>
                </li>
              </ul>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
