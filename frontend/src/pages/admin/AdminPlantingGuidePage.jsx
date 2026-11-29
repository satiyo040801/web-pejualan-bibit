import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import NotificationAlert from '../../components/common/NotificationAlert';

export default function AdminPlantingGuidePage() {
  const { toast } = useToast();
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('planting'); // 'planting' | 'maintenance'
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchProducts = () => {
    setLoading(true);
    api.get('/admin/products')
      .then((res) => {
        if (res.data.success && res.data.data.length > 0) {
          setProducts(res.data.data);
          setSelectedProduct(res.data.data[0]);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch guide for selected product
  useEffect(() => {
    if (selectedProduct) {
      api.get(`/guides/${selectedProduct.id}`)
        .then((res) => {
          if (res.data.success) {
            const list = activeTab === 'planting' ? res.data.data.planting : res.data.data.maintenance;
            if (list && list.length > 0) {
              setSteps(list);
            } else {
              // Default 4 empty steps matching mockup Admin – 6 Panduan Tanam.png
              setSteps([
                { step_number: 1, title: '', description: '' },
                { step_number: 2, title: '', description: '' },
                { step_number: 3, title: '', description: '' },
                { step_number: 4, title: '', description: '' },
              ]);
            }
          }
        });
    }
  }, [selectedProduct, activeTab]);

  const handleStepChange = (index, field, value) => {
    setSteps((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleAddStep = () => {
    setSteps((prev) => [
      ...prev,
      { step_number: prev.length + 1, title: '', description: '' },
    ]);
  };

  const handleRemoveStep = (index) => {
    setSteps((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSaveGuide = async () => {
    if (!selectedProduct) return;
    setSaving(true);
    setSuccessMsg('');

    try {
      await api.put(`/admin/guides/${selectedProduct.id}`, {
        type: activeTab,
        steps: steps.map((s, idx) => ({
          step_number: idx + 1,
          title: s.title || `Langkah ${idx + 1}`,
          description: s.description || s.title || '',
        })),
      });

      setSuccessMsg('Panduan berhasil disimpan.');
      toast.success('Panduan berhasil disimpan.');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      toast.error('Gagal menyimpan panduan: ' + (err.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header (Admin – 6 Panduan Tanam.png) */}
      <div>
        <h1 className="font-serif text-3xl font-extrabold text-[#1B4D3E]">
          Panduan Tanam
        </h1>
        <p className="text-sm text-stone-600 mt-0.5">
          Tulis cara tanam dan perawatan untuk setiap bibit
        </p>
      </div>

      {successMsg && (
        <NotificationAlert
          type="success"
          title="Berhasil Disimpan"
          message={successMsg}
          onClose={() => setSuccessMsg('')}
        />
      )}

      {/* Two Column Layout (Admin – 6 Panduan Tanam.png) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: List Pilih Produk */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-stone-200/80 p-6 shadow-xs space-y-4">
          <h2 className="font-serif text-lg font-bold text-stone-800">
            Pilih produk
          </h2>

          <div className="space-y-1">
            {products.map((p) => {
              const isSelected = selectedProduct?.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-colors flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#E8F0E4] text-[#1B4D3E]'
                      : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <span>{p.name}</span>
                  <span className="text-xs font-normal text-stone-400">
                    {p.planting_guides?.length || 0} langkah
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Step Editor */}
        {selectedProduct && (
          <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-bold text-[#1B4D3E]">
                {selectedProduct.name}
              </h2>

              {/* Tabs: Penanaman & Perawatan */}
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('planting')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    activeTab === 'planting'
                      ? 'bg-[#1B4D3E] text-white shadow-xs'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  Penanaman
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('maintenance')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    activeTab === 'maintenance'
                      ? 'bg-[#1B4D3E] text-white shadow-xs'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  Perawatan
                </button>
              </div>
            </div>

            {/* Steps Textarea Inputs */}
            <div className="space-y-4">
              {steps.map((s, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#E8F0E4] text-[#1B4D3E] font-bold text-xs flex items-center justify-center shrink-0 mt-2">
                    {idx + 1}
                  </span>

                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={s.title}
                      onChange={(e) => handleStepChange(idx, 'title', e.target.value)}
                      placeholder={`[Langkah ${idx + 1} - Judul Singkat]`}
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                    <textarea
                      rows={2}
                      value={s.description}
                      onChange={(e) => handleStepChange(idx, 'description', e.target.value)}
                      placeholder={`[Isi penjelasan langkah ${idx + 1}]`}
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveStep(idx)}
                    className="p-2 text-stone-400 hover:text-red-500 mt-2"
                    title="Hapus langkah ini"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Action Buttons: + Tambah langkah & Simpan panduan */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={handleAddStep}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-50 font-bold text-xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah langkah</span>
              </button>

              <button
                type="button"
                onClick={handleSaveGuide}
                disabled={saving}
                className="px-6 py-2.5 rounded-full bg-[#1B4D3E] hover:bg-[#143B2F] text-white font-bold text-xs transition-colors shadow-xs disabled:opacity-70"
              >
                {saving ? 'Menyimpan...' : 'Simpan panduan'}
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
