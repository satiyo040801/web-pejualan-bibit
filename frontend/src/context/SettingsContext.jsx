import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    // Attempt to load cached settings from localStorage for instant, zero-flicker rendering
    try {
      const cached = localStorage.getItem('rb_public_settings');
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!settings);

  const fetchSettings = useCallback(async () => {
    try {
      const res = await api.get('/settings/public');
      if (res.data?.success && res.data?.data) {
        setSettings(res.data.data);
        localStorage.setItem('rb_public_settings', JSON.stringify(res.data.data));
      }
    } catch (err) {
      console.warn('Gagal memuat pengaturan publik usaha:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // Derived properties with safe defaults matching profile.md
  const businessName = settings?.business_name || 'Rumah Bibit';
  const ownerName = settings?.owner_name || 'Zainuri';
  const tagline = settings?.tagline || 'Menanam Hari Ini, Menua Esok Hari';
  const businessSubtitle = settings?.business_subtitle || 'Pusat Penjualan Bibit Tanaman';
  const businessType = settings?.business_type || 'Pembibitan dan Penjualan Bibit Tanaman';
  const establishedYear = settings?.established_year || '2023';
  const subVillage = settings?.sub_village || 'Kwang Sawi, Gubuk Jero';
  const village = settings?.village || 'Desa Pengadangan';
  const district = settings?.district || 'Pringgasela';
  const regency = settings?.regency || 'Lombok Timur';
  const province = settings?.province || 'Nusa Tenggara Barat';
  const managementType = settings?.management_type || 'Dikelola secara mandiri';
  const whatsappNumber = settings?.whatsapp_number || '087763018810';

  // Format clean international phone for wa.me link (e.g. 62877...)
  const whatsappNumberClean = (() => {
    if (settings?.whatsapp_number_clean) return settings.whatsapp_number_clean;
    const digits = (settings?.whatsapp_number || '087763018810').replace(/[^0-9]/g, '');
    if (digits.startsWith('0')) return '62' + digits.slice(1);
    if (!digits.startsWith('62')) return '62' + digits;
    return digits;
  })();

  const farmLocation = settings?.farm_location || 'Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB';
  const homeAddress = settings?.home_address || 'Kwang Sawi, rumah Pak Kadus, Desa Pengadangan';
  const shippingNotes = settings?.shipping_notes || 'Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli.';
  const gmapsUrl = settings?.gmaps_url || 'https://maps.google.com/?q=Pengadangan+Lombok+Timur';
  const bankAccounts = settings?.bank_accounts || [];

  const aboutStory = settings?.about_story || "Rumah Bibit merupakan usaha pembibitan dan penjualan berbagai jenis bibit tanaman yang berlokasi di Dusun Kwang Sawi, Desa Pengadangan, Kabupaten Lombok Timur. Usaha ini dikelola secara mandiri oleh Bapak Zainuri sejak tahun 2023.\n\nRumah Bibit menyediakan berbagai pilihan bibit tanaman, mulai dari tanaman buah hingga tanaman perkebunan. Beberapa produk yang tersedia antara lain kelapa hybrid, jambu kristal, durian, alpukat, kopi, dan kelengkeng dengan berbagai varietas, serta menyediakan biji kopi dan kemiri pilihan.\n\nDalam menjalankan usahanya, Rumah Bibit melayani pembelian secara langsung maupun melalui WhatsApp. Pemasaran selama ini dilakukan melalui rekomendasi dari mulut ke mulut dengan pelanggan dari masyarakat umum dan penghobi tanaman.\n\nSelain melayani pembelian langsung di lokasi kebun, Rumah Bibit juga menyediakan layanan pengiriman bibit ke luar desa berdasarkan kesepakatan antara penjual dan pembeli.";
  const originStory = settings?.origin_story || "Usaha Rumah Bibit berawal dari ketertarikan Bapak Zainuri terhadap dunia pertanian dan perkebunan. Melihat adanya kebutuhan masyarakat terhadap berbagai jenis bibit tanaman, muncul keinginan untuk menyediakan bibit unggul yang dapat dimanfaatkan masyarakat dalam mengembangkan kegiatan berkebun dan budidaya tanaman.\n\nDari keinginan tersebut, Bapak Zainuri mulai merintis usaha pembibitan pada tahun 2023 di Dusun Kwang Sawi, Desa Pengadangan.\n\nSeiring berjalannya waktu, jenis bibit yang disediakan semakin beragam, mulai dari durian, alpukat, kelengkeng, jambu kristal, kelapa hybrid, kopi hingga biji kopi dan kemiri petik pilihan.\n\nNama Rumah Bibit digunakan sebagai identitas usaha yang menggambarkan tempat penyediaan aneka jenis bibit tanaman terpercaya bagi masyarakat luas.";
  const developmentStory = settings?.development_story || "Sejak mulai beroperasi pada tahun 2023, Rumah Bibit secara bertahap mulai dikenal oleh masyarakat sekitar melalui komunikasi langsung dan rekomendasi dari pelanggan puas.\n\nSeiring berjalannya waktu, pemesanan dan konsultasi mulai memanfaatkan teknologi WhatsApp untuk mempermudah pelanggan dalam mengecek ketersediaan stok bibit.\n\nDengan varietas bibit yang semakin lengkap dan berkualitas, Rumah Bibit kini melayani pelanggan tidak hanya dari lingkungan sekitar Pengadangan, melainkan juga menjangkau berbagai wilayah di Lombok Timur dan sekitarnya.";
  const vision = settings?.vision || "Menjadi usaha penyedia bibit tanaman yang terpercaya, berkualitas, dan dikenal masyarakat luas serta mendukung perkembangan kegiatan pertanian dan perkebunan.";
  const missions = settings?.missions || "1. Menyediakan berbagai jenis bibit tanaman sesuai dengan kebutuhan masyarakat.\n2. Menjaga kualitas bibit agar dapat tumbuh dan berkembang dengan baik.\n3. Memberikan pelayanan yang ramah dan memudahkan pelanggan dalam memperoleh bibit tanaman.\n4. Mengembangkan pemasaran melalui pemanfaatan teknologi digital.\n5. Memberikan informasi mengenai cara penanaman dan perawatan tanaman kepada pelanggan.\n6. Mengembangkan usaha agar dapat menjangkau pasar yang lebih luas.";
  const orderTemplate = settings?.order_template || "Halo Pak Zainuri, saya mau pesan bibit:\n{items}\n\nNama: {customer_name}\nCara terima: {delivery_method}";

  // Hero Section Customization (Visual Reference: Dark Green Canvas + Orange CTA + Organic Corner Image)
  const heroBadge = settings?.hero_badge || 'Pembibitan Desa Pengadangan';
  const heroTitle = settings?.hero_title || 'Bibit Buah & Perkebunan Unggulan Langsung dari Kebun';
  const heroSubtitle = settings?.hero_subtitle || 'Menyediakan aneka bibit durian, alpukat, kopi, kelengkeng, jambu kristal, dan kelapa hybrid berkualitas. Pesan mudah via WhatsApp langsung dengan Pak Zainuri.';
  const heroImageUrl = settings?.hero_image_url || '/storage/hero/hero_1795886557_t6V175wW.jpg';
  const heroCtaText = settings?.hero_cta_text || 'Pesan via WhatsApp';
  const heroCtaSecondaryText = settings?.hero_cta_secondary_text || 'Lihat Katalog';

  // Profile Page Photos (Dinamic & CMS-managed)
  const profileFarmImage = settings?.profile_farm_image || '/storage/hero/hero_1795888039_gG8ZRf0a.jpeg';
  const profileOwnerImage = settings?.profile_owner_image || '/storage/hero/hero_1795888027_J7f8GFJt.jpeg';

  // Social Media Accounts (CMS Managed)
  const facebookUrl = settings?.facebook_url || 'https://facebook.com/rumahbibit.pengadangan';
  const tiktokUrl = settings?.tiktok_url || 'https://tiktok.com/@rumahbibit.pengadangan';

  // WhatsApp Message Templates (CMS Managed)
  const waMsgGeneral = settings?.wa_msg_general || 'Halo {owner_name}, saya tertarik dengan bibit tanaman di {business_name}';
  const waMsgHero = settings?.wa_msg_hero || 'Halo {owner_name}, saya mau pesan bibit tanaman';
  const waMsgLocation = settings?.wa_msg_location || 'Halo Pak {owner_name}, bisa kirimkan titik lokasi (share location) kebun Rumah Bibit di Desa Pengadangan?';
  const waMsgGuide = settings?.wa_msg_guide || 'Halo {owner_name}, saya membaca panduan {plant_name} di website dan mau konsultasi ketersediaan bibitnya.';
  const waMsgPayment = settings?.wa_msg_payment || 'Halo {owner_name}, saya ingin konfirmasi pembayaran untuk pesanan {order_number}.';

  /**
   * Helper function to generate dynamic wa.me URLs with automatic encoding
   */
  const getWhatsAppUrl = useCallback(
    (customMessage = '') => {
      const text = customMessage ? `?text=${encodeURIComponent(customMessage)}` : '';
      return `https://wa.me/${whatsappNumberClean}${text}`;
    },
    [whatsappNumberClean]
  );

  /**
   * Replace template variables like {owner_name}, {business_name}, {plant_name}, {order_number}
   */
  const formatWaMessage = useCallback((template, customVars = {}) => {
    if (!template) return '';
    const vars = {
      '{owner_name}': ownerName,
      '{business_name}': businessName,
      ...customVars,
    };
    let result = template;
    for (const [key, val] of Object.entries(vars)) {
      result = result.replaceAll(key, val ?? '');
    }
    return result;
  }, [ownerName, businessName]);

  const getGeneralWhatsAppUrl = useCallback(() => {
    return getWhatsAppUrl(formatWaMessage(waMsgGeneral));
  }, [getWhatsAppUrl, formatWaMessage, waMsgGeneral]);

  const getHeroWhatsAppUrl = useCallback(() => {
    return getWhatsAppUrl(formatWaMessage(waMsgHero));
  }, [getWhatsAppUrl, formatWaMessage, waMsgHero]);

  const getLocationWhatsAppUrl = useCallback(() => {
    return getWhatsAppUrl(formatWaMessage(waMsgLocation));
  }, [getWhatsAppUrl, formatWaMessage, waMsgLocation]);

  const getGuideWhatsAppUrl = useCallback((plantName = 'bibit tanaman') => {
    return getWhatsAppUrl(formatWaMessage(waMsgGuide, { '{plant_name}': plantName }));
  }, [getWhatsAppUrl, formatWaMessage, waMsgGuide]);

  const getPaymentWhatsAppUrl = useCallback((orderNumber = '') => {
    return getWhatsAppUrl(formatWaMessage(waMsgPayment, { '{order_number}': orderNumber }));
  }, [getWhatsAppUrl, formatWaMessage, waMsgPayment]);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        loading,
        businessName,
        ownerName,
        tagline,
        businessSubtitle,
        businessType,
        establishedYear,
        subVillage,
        village,
        district,
        regency,
        province,
        managementType,
        whatsappNumber,
        whatsappNumberClean,
        farmLocation,
        homeAddress,
        shippingNotes,
        gmapsUrl,
        bankAccounts,
        aboutStory,
        originStory,
        developmentStory,
        vision,
        missions,
        orderTemplate,
        heroBadge,
        heroTitle,
        heroSubtitle,
        heroImageUrl,
        heroCtaText,
        heroCtaSecondaryText,
        profileFarmImage,
        profileOwnerImage,
        facebookUrl,
        tiktokUrl,
        waMsgGeneral,
        waMsgHero,
        waMsgLocation,
        waMsgGuide,
        waMsgPayment,
        formatWaMessage,
        getGeneralWhatsAppUrl,
        getHeroWhatsAppUrl,
        getLocationWhatsAppUrl,
        getGuideWhatsAppUrl,
        getPaymentWhatsAppUrl,
        getWhatsAppUrl,
        refreshSettings: fetchSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return ctx;
}
