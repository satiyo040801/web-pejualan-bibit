import React, { useEffect, useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  BookOpen, 
  Compass, 
  Sparkles, 
  RotateCcw, 
  Save, 
  Check, 
  ExternalLink, 
  FileText, 
  Target, 
  Truck, 
  Info, 
  Calendar, 
  Layers, 
  CreditCard, 
  Plus, 
  Trash2, 
  Edit3, 
  AlertCircle, 
  X, 
  Copy, 
  CheckCircle2,
  MessageCircle,
  MessageSquare,
  ArrowRight,
  Image as ImageIcon,
  Upload,
  Camera,
  Loader2,
  Share2
} from 'lucide-react';
import api from '../../services/api';
import BankLogo from '../../components/common/BankLogo';
import { FacebookIcon, TikTokIcon } from '../../components/common/SocialIcons';
import { useSettings } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmContext';
import NotificationAlert from '../../components/common/NotificationAlert';

export default function AdminBusinessInfoPage() {
  const { refreshSettings } = useSettings();
  const { toast } = useToast();
  const { confirm } = useConfirm();
  const [activeTab, setActiveTab] = useState('identitas');

  // Form States
  const [businessName, setBusinessName] = useState('Rumah Bibit');
  const [ownerName, setOwnerName] = useState('Zainuri');
  const [tagline, setTagline] = useState('Menanam Hari Ini, Menua Esok Hari');
  const [businessSubtitle, setBusinessSubtitle] = useState('Pusat Penjualan Bibit Tanaman');
  const [businessType, setBusinessType] = useState('Pembibitan dan Penjualan Bibit Tanaman');
  const [establishedYear, setEstablishedYear] = useState('2023');
  const [managementType, setManagementType] = useState('Dikelola secara mandiri');
  const [whatsappNumber, setWhatsappNumber] = useState('087763018810');

  // Regional & Address
  const [subVillage, setSubVillage] = useState('Kwang Sawi, Gubuk Jero');
  const [village, setVillage] = useState('Desa Pengadangan');
  const [district, setDistrict] = useState('Pringgasela');
  const [regency, setRegency] = useState('Lombok Timur');
  const [province, setProvince] = useState('Nusa Tenggara Barat');
  const [homeAddress, setHomeAddress] = useState('Kwang Sawi, rumah Pak Kadus, Desa Pengadangan');
  const [farmLocation, setFarmLocation] = useState('Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB');
  const [shippingNotes, setShippingNotes] = useState('Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli.');
  const [gmapsUrl, setGmapsUrl] = useState('https://maps.google.com/?q=Pengadangan+Lombok+Timur');

  // Stories & Narratives (from profile.md)
  const [aboutStory, setAboutStory] = useState('');
  const [originStory, setOriginStory] = useState('');
  const [developmentStory, setDevelopmentStory] = useState('');
  const [vision, setVision] = useState('');
  const [missions, setMissions] = useState('');
  const [orderTemplate, setOrderTemplate] = useState('Halo Pak {owner_name}, saya mau pesan bibit dari {business_name}:\n{items}\n\nNama: {customer_name}\nNo. WhatsApp: {customer_phone}\nMetode: {delivery_method}\nAlamat: {delivery_address}\nCatatan: {notes}');

  // Dynamic WhatsApp Message Templates across the Website
  const [waMsgGeneral, setWaMsgGeneral] = useState('Halo {owner_name}, saya tertarik dengan bibit tanaman di {business_name}');
  const [waMsgHero, setWaMsgHero] = useState('Halo {owner_name}, saya mau pesan bibit tanaman');
  const [waMsgLocation, setWaMsgLocation] = useState('Halo Pak {owner_name}, bisa kirimkan titik lokasi (share location) kebun Rumah Bibit di Desa Pengadangan?');
  const [waMsgGuide, setWaMsgGuide] = useState('Halo {owner_name}, saya membaca panduan {plant_name} di website dan ingin konsultasi ketersediaan bibitnya.');
  const [waMsgPayment, setWaMsgPayment] = useState('Halo {owner_name}, saya ingin konfirmasi pembayaran untuk pesanan {order_number}.');
  const [waTemplateTab, setWaTemplateTab] = useState('order'); // 'order' | 'general' | 'hero' | 'location' | 'guide' | 'payment'

  // Hero Section Customization States (Reference: Dark Green Canvas + Orange CTA + Asymmetric Photo)
  const [heroBadge, setHeroBadge] = useState('Pembibitan Desa Pengadangan');
  const [heroTitle, setHeroTitle] = useState('Bibit Buah & Perkebunan Unggulan Langsung dari Kebun');
  const [heroSubtitle, setHeroSubtitle] = useState('Menyediakan aneka bibit durian, alpukat, kopi, kelengkeng, jambu kristal, dan kelapa hybrid berkualitas. Pesan mudah via WhatsApp langsung dengan Pak Zainuri.');
  const [heroImageUrl, setHeroImageUrl] = useState('/storage/hero/hero_1795886557_t6V175wW.jpg');
  const [heroCtaText, setHeroCtaText] = useState('Pesan via WhatsApp');
  const [heroCtaSecondaryText, setHeroCtaSecondaryText] = useState('Lihat Katalog');

  // 4 Slot Presets - Can each be changed with photos from device
  const [heroPreset1, setHeroPreset1] = useState('/storage/hero/hero_1795886557_t6V175wW.jpg');
  const [heroPreset2, setHeroPreset2] = useState('/storage/products/prod_1795867348_RCNTQU2v.jpg');
  const [heroPreset3, setHeroPreset3] = useState('/storage/products/prod_1795867415_7ZLclKx5.jpg');
  const [heroPreset4, setHeroPreset4] = useState('/storage/hero/hero_1795886567_SHot652U.jpg');

  // Profile Page Photos (Foto Kebun & Foto Pemilik Pak Zainuri)
  const [profileFarmImage, setProfileFarmImage] = useState('/storage/hero/hero_1795888039_gG8ZRf0a.jpeg');
  const [profileOwnerImage, setProfileOwnerImage] = useState('/storage/hero/hero_1795888027_J7f8GFJt.jpeg');
  const [uploadingProfilePhoto, setUploadingProfilePhoto] = useState(null); // 'farm' | 'owner' | null

  // Social Media Accounts (CMS Managed)
  const [facebookUrl, setFacebookUrl] = useState('https://facebook.com/rumahbibit.pengadangan');
  const [tiktokUrl, setTiktokUrl] = useState('https://tiktok.com/@rumahbibit.pengadangan');

  // Uploading state for hero photo (null, 'custom', or 0, 1, 2, 3)
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');

  // Bank Accounts Management States
  const [bankAccounts, setBankAccounts] = useState([]);
  const [loadingBanks, setLoadingBanks] = useState(false);
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [editingBank, setEditingBank] = useState(null);
  const [bankForm, setBankForm] = useState({
    bank_name: 'Bank BRI',
    account_number: '',
    account_holder: 'Zainuri',
    is_active: true,
  });
  const [bankSaving, setBankSaving] = useState(false);
  const [bankMsg, setBankMsg] = useState({ text: '', type: 'success' });
  const [copiedBankId, setCopiedBankId] = useState(null);

  const [defaultData, setDefaultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Apply data object into states
  const applySettingsData = (s) => {
    if (!s) return;
    if (s.business_name !== undefined) setBusinessName(s.business_name);
    if (s.owner_name !== undefined) setOwnerName(s.owner_name);
    if (s.tagline !== undefined) setTagline(s.tagline);
    if (s.business_subtitle !== undefined) setBusinessSubtitle(s.business_subtitle);
    if (s.business_type !== undefined) setBusinessType(s.business_type);
    if (s.established_year !== undefined) setEstablishedYear(s.established_year);
    if (s.management_type !== undefined) setManagementType(s.management_type);
    if (s.whatsapp_number !== undefined) setWhatsappNumber(s.whatsapp_number);

    if (s.sub_village !== undefined) setSubVillage(s.sub_village);
    if (s.village !== undefined) setVillage(s.village);
    if (s.district !== undefined) setDistrict(s.district);
    if (s.regency !== undefined) setRegency(s.regency);
    if (s.province !== undefined) setProvince(s.province);
    if (s.home_address !== undefined) setHomeAddress(s.home_address);
    if (s.farm_location !== undefined) setFarmLocation(s.farm_location);
    if (s.shipping_notes !== undefined) setShippingNotes(s.shipping_notes);
    if (s.gmaps_url !== undefined) setGmapsUrl(s.gmaps_url);

    if (s.about_story !== undefined) setAboutStory(s.about_story);
    if (s.origin_story !== undefined) setOriginStory(s.origin_story);
    if (s.development_story !== undefined) setDevelopmentStory(s.development_story);
    if (s.vision !== undefined) setVision(s.vision);
    if (s.missions !== undefined) setMissions(s.missions);
    if (s.order_template !== undefined) setOrderTemplate(s.order_template);
    if (s.wa_msg_general !== undefined) setWaMsgGeneral(s.wa_msg_general);
    if (s.wa_msg_hero !== undefined) setWaMsgHero(s.wa_msg_hero);
    if (s.wa_msg_location !== undefined) setWaMsgLocation(s.wa_msg_location);
    if (s.wa_msg_guide !== undefined) setWaMsgGuide(s.wa_msg_guide);
    if (s.wa_msg_payment !== undefined) setWaMsgPayment(s.wa_msg_payment);

    // Hero Section fields
    if (s.hero_badge !== undefined) setHeroBadge(s.hero_badge);
    if (s.hero_title !== undefined) setHeroTitle(s.hero_title);
    if (s.hero_subtitle !== undefined) setHeroSubtitle(s.hero_subtitle);
    if (s.hero_image_url !== undefined) setHeroImageUrl(s.hero_image_url);
    if (s.hero_cta_text !== undefined) setHeroCtaText(s.hero_cta_text);
    if (s.hero_cta_secondary_text !== undefined) setHeroCtaSecondaryText(s.hero_cta_secondary_text);
    if (s.hero_preset_1 !== undefined) setHeroPreset1(s.hero_preset_1);
    if (s.hero_preset_2 !== undefined) setHeroPreset2(s.hero_preset_2);
    if (s.hero_preset_3 !== undefined) setHeroPreset3(s.hero_preset_3);
    if (s.hero_preset_4 !== undefined) setHeroPreset4(s.hero_preset_4);
    if (s.profile_farm_image !== undefined) setProfileFarmImage(s.profile_farm_image);
    if (s.profile_owner_image !== undefined) setProfileOwnerImage(s.profile_owner_image);
    if (s.facebook_url !== undefined) setFacebookUrl(s.facebook_url);
    if (s.tiktok_url !== undefined) setTiktokUrl(s.tiktok_url);
  };

  useEffect(() => {
    api.get('/admin/settings')
      .then((res) => {
        if (res.data.success) {
          const s = res.data.data.settings || {};
          applySettingsData(s);
          if (res.data.data.defaults) {
            setDefaultData(res.data.data.defaults);
          }
          if (res.data.data.bank_accounts) {
            setBankAccounts(res.data.data.bank_accounts);
          }
        }
      })
      .catch((err) => console.error('Gagal memuat pengaturan admin:', err))
      .finally(() => setLoading(false));
  }, []);

  // Bank Accounts Management Functions
  const fetchBankAccounts = async () => {
    try {
      setLoadingBanks(true);
      const res = await api.get('/admin/bank-accounts');
      if (res.data?.success) {
        setBankAccounts(res.data.data);
      }
    } catch (err) {
      console.error('Gagal memuat rekening bank:', err);
    } finally {
      setLoadingBanks(false);
    }
  };

  const handleOpenAddBank = () => {
    setEditingBank(null);
    setBankForm({
      bank_name: 'Bank BRI',
      account_number: '',
      account_holder: ownerName || 'Zainuri',
      is_active: true,
    });
    setBankMsg({ text: '', type: 'success' });
    setIsBankModalOpen(true);
  };

  const handleOpenEditBank = (acc) => {
    setEditingBank(acc);
    setBankForm({
      bank_name: acc.bank_name,
      account_number: acc.account_number,
      account_holder: acc.account_holder,
      is_active: acc.is_active,
    });
    setBankMsg({ text: '', type: 'success' });
    setIsBankModalOpen(true);
  };

  const handleSaveBankSubmit = async (e) => {
    e.preventDefault();
    if (!bankForm.bank_name.trim() || !bankForm.account_number.trim() || !bankForm.account_holder.trim()) {
      toast.warning('Mohon isi semua data rekening (Nama Bank, Nomor Rekening, dan Atas Nama).');
      return;
    }

    setBankSaving(true);
    try {
      if (editingBank) {
        const res = await api.put(`/admin/bank-accounts/${editingBank.id}`, bankForm);
        setBankMsg({ text: res.data.message || 'Rekening berhasil diperbarui.', type: 'success' });
      } else {
        const res = await api.post('/admin/bank-accounts', bankForm);
        setBankMsg({ text: res.data.message || 'Rekening baru berhasil ditambahkan.', type: 'success' });
      }

      setIsBankModalOpen(false);
      await fetchBankAccounts();
      await refreshSettings();
      setTimeout(() => setBankMsg({ text: '', type: 'success' }), 2500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal menyimpan rekening bank.';
      toast.error(msg);
    } finally {
      setBankSaving(false);
    }
  };

  const handleToggleBankActive = async (id) => {
    try {
      const res = await api.patch(`/admin/bank-accounts/${id}/toggle-active`);
      await fetchBankAccounts();
      await refreshSettings();
      setBankMsg({ text: res.data.message || 'Status rekening diperbarui.', type: 'success' });
      setTimeout(() => setBankMsg({ text: '', type: 'success' }), 2500);
    } catch (err) {
      toast.error('Gagal mengubah status rekening: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteBank = async (acc) => {
    const ok = await confirm({
      title: 'Hapus Rekening Bank?',
      message: `Apakah Anda yakin ingin menghapus rekening ${acc.bank_name} (${acc.account_number}) a.n ${acc.account_holder}?`,
      confirmText: 'Hapus Rekening',
      cancelText: 'Batal',
      type: 'danger',
    });
    if (!ok) return;

    try {
      const res = await api.delete(`/admin/bank-accounts/${acc.id}`);
      await fetchBankAccounts();
      await refreshSettings();
      setBankMsg({ text: res.data.message || 'Rekening berhasil diproses.', type: 'success' });
      setTimeout(() => setBankMsg({ text: '', type: 'success' }), 2500);
    } catch (err) {
      toast.error('Gagal menghapus rekening: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleCopyBankNum = (id, num) => {
    navigator.clipboard.writeText(num);
    setCopiedBankId(id);
    toast.info(`Nomor rekening ${num} berhasil disalin ke clipboard!`);
    setTimeout(() => setCopiedBankId(null), 2000);
  };

  const tabs = [
    { id: 'hero_beranda', label: 'Hero Beranda', icon: Sparkles },
    { id: 'identitas', label: 'Identitas & Kontak', icon: Building2 },
    { id: 'profil_cerita', label: 'Narasi & Sejarah Usaha', icon: FileText },
    { id: 'visi_misi', label: 'Visi & Misi Usaha', icon: Target },
    { id: 'rekening_bank', label: 'Rekening Pembayaran', icon: CreditCard },
    { id: 'lokasi_pesan', label: 'Lokasi & Pesan WhatsApp', icon: MessageSquare },
  ];

  const handleResetToDefault = async () => {
    const ok = await confirm({
      title: 'Muat Data Profil Default?',
      message: 'Data input saat ini yang belum disimpan akan digantikan dengan data default resmi (profile.md). Apakah Anda yakin ingin memuat data profil default?',
      confirmText: 'Muat Default',
      cancelText: 'Batal',
      type: 'warning',
    });
    if (!ok) return;

    if (defaultData) {
      applySettingsData(defaultData);
      } else {
        // Fallback default from profile.md
        setBusinessName('Rumah Bibit');
        setOwnerName('Zainuri');
        setTagline('Menanam Hari Ini, Menua Esok Hari');
        setBusinessSubtitle('Pusat Penjualan Bibit Tanaman');
        setBusinessType('Pembibitan dan Penjualan Bibit Tanaman');
        setEstablishedYear('2023');
        setManagementType('Dikelola secara mandiri');
        setWhatsappNumber('087763018810');
        setSubVillage('Kwang Sawi, Gubuk Jero');
        setVillage('Desa Pengadangan');
        setDistrict('Pringgasela');
        setRegency('Lombok Timur');
        setProvince('Nusa Tenggara Barat');
        setHomeAddress('Kwang Sawi, rumah Pak Kadus, Desa Pengadangan');
        setFarmLocation('Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB');
        setShippingNotes('Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli.');
        setGmapsUrl('https://maps.google.com/?q=Pengadangan+Lombok+Timur');
        setAboutStory("Rumah Bibit merupakan usaha pembibitan dan penjualan berbagai jenis bibit tanaman yang berlokasi di Dusun Kwang Sawi, Desa Pengadangan, Kabupaten Lombok Timur. Usaha ini dikelola secara mandiri oleh Bapak Zainuri sejak tahun 2023.\n\nRumah Bibit menyediakan berbagai pilihan bibit tanaman, mulai dari tanaman buah hingga tanaman perkebunan. Beberapa produk yang tersedia antara lain kelapa hybrid, jambu kristal, durian, alpukat, kopi, dan kelengkeng dengan berbagai varietas, serta menyediakan biji kopi dan kemiri pilihan.\n\nDalam menjalankan usahanya, Rumah Bibit melayani pembelian secara langsung maupun melalui WhatsApp. Pemasaran selama ini dilakukan melalui rekomendasi dari mulut ke mulut dengan pelanggan dari masyarakat umum dan penghobi tanaman.\n\nSelain melayani pembelian langsung di lokasi kebun, Rumah Bibit juga menyediakan layanan pengiriman bibit ke luar desa berdasarkan kesepakatan antara penjual dan pembeli.");
        setOriginStory("Usaha Rumah Bibit berawal dari ketertarikan Bapak Zainuri terhadap dunia pertanian dan perkebunan. Melihat adanya kebutuhan masyarakat terhadap berbagai jenis bibit tanaman, muncul keinginan untuk menyediakan bibit unggul yang dapat dimanfaatkan masyarakat dalam mengembangkan kegiatan berkebun dan budidaya tanaman.\n\nDari keinginan tersebut, Bapak Zainuri mulai merintis usaha pembibitan pada tahun 2023 di Dusun Kwang Sawi, Desa Pengadangan.\n\nSeiring berjalannya waktu, jenis bibit yang disediakan semakin beragam, mulai dari durian, alpukat, kelengkeng, jambu kristal, kelapa hybrid, kopi hingga biji kopi dan kemiri petik pilihan.\n\nNama Rumah Bibit digunakan sebagai identitas usaha yang menggambarkan tempat penyediaan aneka jenis bibit tanaman terpercaya bagi masyarakat luas.");
        setDevelopmentStory("Sejak mulai beroperasi pada tahun 2023, Rumah Bibit secara bertahap mulai dikenal oleh masyarakat sekitar melalui komunikasi langsung dan rekomendasi dari pelanggan puas.\n\nSeiring berjalannya waktu, pemesanan dan konsultasi mulai memanfaatkan teknologi WhatsApp untuk mempermudah pelanggan dalam mengecek ketersediaan stok bibit.\n\nDengan varietas bibit yang semakin lengkap dan berkualitas, Rumah Bibit kini melayani pelanggan tidak hanya dari lingkungan sekitar Pengadangan, melainkan juga menjangkau berbagai wilayah di Lombok Timur dan sekitarnya.");
        setVision("Menjadi usaha penyedia bibit tanaman yang terpercaya, berkualitas, dan dikenal masyarakat luas serta mendukung perkembangan kegiatan pertanian dan perkebunan.");
        setMissions("1. Menyediakan berbagai jenis bibit tanaman sesuai dengan kebutuhan masyarakat.\n2. Menjaga kualitas bibit agar dapat tumbuh dan berkembang dengan baik.\n3. Memberikan pelayanan yang ramah dan memudahkan pelanggan dalam memperoleh bibit tanaman.\n4. Mengembangkan pemasaran melalui pemanfaatan teknologi digital.\n5. Memberikan informasi mengenai cara penanaman dan perawatan tanaman kepada pelanggan.\n6. Mengembangkan usaha agar dapat menjangkau pasar yang lebih luas.");
        setHeroBadge('Pembibitan Desa Pengadangan');
        setHeroTitle('Bibit Buah & Perkebunan Unggulan Langsung dari Kebun');
        setHeroSubtitle('Menyediakan aneka bibit durian, alpukat, kopi, kelengkeng, jambu kristal, dan kelapa hybrid berkualitas. Pesan mudah via WhatsApp langsung dengan Pak Zainuri.');
        setHeroImageUrl('/storage/hero/hero_1795886557_t6V175wW.jpg');
        setHeroCtaText('Pesan via WhatsApp');
        setHeroCtaSecondaryText('Lihat Katalog');
        setHeroPreset1('/storage/hero/hero_1795886557_t6V175wW.jpg');
        setHeroPreset2('/storage/products/prod_1795867348_RCNTQU2v.jpg');
        setHeroPreset3('/storage/products/prod_1795867415_7ZLclKx5.jpg');
        setHeroPreset4('/storage/hero/hero_1795886567_SHot652U.jpg');
        setProfileFarmImage('/storage/hero/hero_1795888039_gG8ZRf0a.jpeg');
        setProfileOwnerImage('/storage/hero/hero_1795888027_J7f8GFJt.jpeg');
        setFacebookUrl('https://facebook.com/rumahbibit.pengadangan');
        setTiktokUrl('https://tiktok.com/@rumahbibit.pengadangan');
        setOrderTemplate("Halo Pak {owner_name}, saya mau pesan bibit dari {business_name}:\n{items}\n\nNama Pemesan: {customer_name}\nNo. WhatsApp: {customer_phone}\nMetode Penerimaan: {delivery_method}\nAlamat Pengiriman: {delivery_address}\nCatatan Tambahan: {notes}\n\nMohon konfirmasi ketersediaan dan total pembayarannya. Terima kasih!");
        setWaMsgGeneral('Halo {owner_name}, saya tertarik dengan bibit tanaman di {business_name}');
        setWaMsgHero('Halo {owner_name}, saya mau pesan bibit tanaman');
        setWaMsgLocation('Halo Pak {owner_name}, bisa kirimkan titik lokasi (share location) kebun Rumah Bibit di Desa Pengadangan?');
        setWaMsgGuide('Halo {owner_name}, saya membaca panduan {plant_name} di website dan ingin konsultasi ketersediaan bibitnya.');
        setWaMsgPayment('Halo {owner_name}, saya ingin konfirmasi pembayaran untuk pesanan {order_number}.');
      }
      const defaultLoadedText = 'Data profil default (profile.md) berhasil dimuat ke formulir! Klik "Simpan Perubahan" untuk memublikasikan.';
      setSuccessMsg(defaultLoadedText);
      toast.info(defaultLoadedText);
      setTimeout(() => setSuccessMsg(''), 2500);
  };

  const getSimulatedWaPreview = (template) => {
    if (!template) return '';
    let preview = template;
    preview = preview.replace(/{owner_name}/g, ownerName || 'Zainuri');
    preview = preview.replace(/{business_name}/g, businessName || 'Rumah Bibit');
    preview = preview.replace(/{customer_name}/g, 'Budi Santoso');
    preview = preview.replace(/{customer_phone}/g, '081234567890');
    preview = preview.replace(/{delivery_method}/g, 'Dikirim ke Alamat');
    preview = preview.replace(/{delivery_address}/g, 'Jl. Pariwisata No. 15, Pengadangan');
    preview = preview.replace(/{notes}/g, 'Tolong pilihkan bibit yang paling sehat & siap tanam');
    preview = preview.replace(/{total}/g, 'Rp 175.000');
    preview = preview.replace(/{items}/g, '• Bibit Alpukat Aligator (Tinggi 70cm) x 2 (Rp 70.000)\n• Bibit Durian Musang King (Tinggi 60cm) x 1 (Rp 65.000)\n• Biji Kopi Arabika 1kg x 1 (Rp 40.000)');
    preview = preview.replace(/{plant_name}/g, 'Alpukat Aligator');
    preview = preview.replace(/{order_number}/g, 'RB-202611-0001');
    return preview;
  };

  const insertVariable = (variableTag, currentVal, setter) => {
    const newVal = currentVal ? `${currentVal} ${variableTag}` : variableTag;
    setter(newVal);
  };

  const handleSave = async (e) => {
    e?.preventDefault();
    setSaving(true);
    setSuccessMsg('');

    try {
      await api.put('/admin/settings', {
        business_name: businessName,
        owner_name: ownerName,
        tagline: tagline,
        business_subtitle: businessSubtitle,
        business_type: businessType,
        established_year: establishedYear,
        management_type: managementType,
        whatsapp_number: whatsappNumber,
        sub_village: subVillage,
        village: village,
        district: district,
        regency: regency,
        province: province,
        home_address: homeAddress,
        farm_location: farmLocation,
        shipping_notes: shippingNotes,
        gmaps_url: gmapsUrl,
        about_story: aboutStory,
        origin_story: originStory,
        development_story: developmentStory,
        vision: vision,
        missions: missions,
        order_template: orderTemplate,
        wa_msg_general: waMsgGeneral,
        wa_msg_hero: waMsgHero,
        wa_msg_location: waMsgLocation,
        wa_msg_guide: waMsgGuide,
        wa_msg_payment: waMsgPayment,
        hero_badge: heroBadge,
        hero_title: heroTitle,
        hero_subtitle: heroSubtitle,
        hero_image_url: heroImageUrl,
        hero_cta_text: heroCtaText,
        hero_cta_secondary_text: heroCtaSecondaryText,
        hero_preset_1: heroPreset1,
        hero_preset_2: heroPreset2,
        hero_preset_3: heroPreset3,
        hero_preset_4: heroPreset4,
        profile_farm_image: profileFarmImage,
        profile_owner_image: profileOwnerImage,
        facebook_url: facebookUrl,
        tiktok_url: tiktokUrl,
      });

      // Update global context
      await refreshSettings();

      const successText = 'Semua data profil usaha dan narasi berhasil disimpan & disinkronkan ke seluruh halaman web.';
      setSuccessMsg(successText);
      toast.success(successText);
      setTimeout(() => setSuccessMsg(''), 2500);
    } catch (err) {
      toast.error('Gagal menyimpan profil: ' + (err.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  /**
   * Upload hero photo from device to local storage and update corresponding slot/active image
   */
  const handleUploadHeroFile = async (file, slotIndex = 'custom') => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar (JPG, PNG, JPEG, atau WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Ukuran gambar maksimal 5MB.');
      return;
    }

    setUploadingSlot(slotIndex);
    setUploadError('');
    setUploadSuccess('');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await api.post('/admin/settings/upload-hero-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data?.success && res.data?.url) {
        const uploadedUrl = res.data.url;
        setHeroImageUrl(uploadedUrl);

        if (slotIndex === 0) setHeroPreset1(uploadedUrl);
        else if (slotIndex === 1) setHeroPreset2(uploadedUrl);
        else if (slotIndex === 2) setHeroPreset3(uploadedUrl);
        else if (slotIndex === 3) setHeroPreset4(uploadedUrl);

        setUploadSuccess(
          slotIndex === 'custom'
            ? 'Foto dari perangkat berhasil diunggah dan langsung aktif di Hero Beranda!'
            : `Foto slot ${slotIndex + 1} berhasil diubah dari perangkat dan langsung aktif di Hero!`
        );
        setTimeout(() => setUploadSuccess(''), 2500);
      }
    } catch (err) {
      console.error('Gagal upload foto:', err);
      setUploadError(err.response?.data?.message || 'Gagal mengunggah foto dari perangkat.');
    } finally {
      setUploadingSlot(null);
    }
  };

  /**
   * Upload profile photo (Farm showcase or Owner photo) from device directly
   */
  const handleUploadProfilePhoto = async (file, type) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar (JPG, PNG, JPEG, atau WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran foto maksimal 5MB.');
      return;
    }

    setUploadingProfilePhoto(type);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await api.post('/admin/settings/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data?.success && res.data?.url) {
        const uploadedUrl = res.data.url;
        if (type === 'farm') {
          setProfileFarmImage(uploadedUrl);
        } else if (type === 'owner') {
          setProfileOwnerImage(uploadedUrl);
        }
        setSuccessMsg(
          `Foto ${type === 'farm' ? 'Showcase Kebun' : 'Bapak Zainuri'} berhasil diunggah dari perangkat! Klik "Simpan Perubahan" untuk memublikasikan.`
        );
        setTimeout(() => setSuccessMsg(''), 2500);
      }
    } catch (err) {
      console.error('Gagal mengunggah foto profil:', err);
      toast.error(err.response?.data?.message || 'Gagal mengunggah foto dari perangkat.');
    } finally {
      setUploadingProfilePhoto(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-stone-600">Memuat data profil usaha...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl pb-12">
      
      {/* Header with Title and Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-stone-200/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-[#1B4D3E] px-3 py-1 rounded-full text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            Manajemen Profil Terintegrasi
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1B4D3E]">
            Profil & Informasi Usaha
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Kelola data resmi usaha, narasi profil, visi & misi, serta kontak kebun Rumah Bibit sesuai dokumen profile.md.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetToDefault}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold transition-all shadow-2xs hover:border-[#1B4D3E] cursor-pointer"
            title="Muat data default dari dokumen profile.md"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#1B4D3E]" />
            <span>Default</span>
          </button>

          <a
            href="/profil-kebun"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100/80 text-[#1B4D3E] text-xs font-bold transition-all"
            title="Buka halaman profil publik di tab baru"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Lihat Web Profil</span>
          </a>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-bold transition-all shadow-sm disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </button>
        </div>
      </div>

      {/* Success notification banner */}
      {successMsg && (
        <NotificationAlert
          type="success"
          title="Berhasil Disimpan"
          message={successMsg}
          onClose={() => setSuccessMsg('')}
        />
      )}

      {/* Navigation Tabs (Smooth horizontally scrollable on mobile & iPad) */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-stone-200/80">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#1B4D3E] text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200/80 hover:bg-stone-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-stone-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Form Body */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* ================= TAB 0: HERO BERANDA ================= */}
        {activeTab === 'hero_beranda' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header info card */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                    <Sparkles className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg md:text-xl font-bold text-[#1B4D3E]">
                      Kustomisasi Hero Beranda
                    </h2>
                    <p className="text-xs text-stone-500">
                      Pengaturan teks dan visual banner utama halaman depan dengan gaya hijau kebun premium, CTA oranye, dan foto sudut organik.
                    </p>
                  </div>
                </div>

                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 hover:border-[#1B4D3E] text-stone-700 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#1B4D3E]" />
                  <span>Lihat di Beranda</span>
                </a>
              </div>

              {/* LIVE INTERACTIVE PREVIEW */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Pratinjau Langsung (Live Preview Hero)
                  </span>
                  <span className="text-[11px] text-stone-500">Tampilan persis seperti di halaman Beranda</span>
                </div>

                {/* Preview Hero Box (scaled down for admin UI) */}
                <div className="relative rounded-2xl md:rounded-3xl bg-[#123629] overflow-hidden p-6 sm:p-8 text-white shadow-xl border border-emerald-900/60">
                  <div className="absolute -top-24 -left-24 w-60 h-60 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
                    <div className="md:col-span-7 space-y-4">
                      <div className="inline-flex items-center gap-2 bg-emerald-900/60 backdrop-blur-md text-emerald-200 border border-emerald-500/30 text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>{heroBadge || 'Pembibitan Desa Pengadangan'}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-[1.2]">
                        {heroTitle || 'Bibit Buah & Perkebunan Unggulan Langsung dari Kebun'}
                      </h3>

                      <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed line-clamp-3">
                        {heroSubtitle || 'Menyediakan aneka bibit durian, alpukat, kopi, kelengkeng, jambu kristal, dan kelapa hybrid berkualitas siap tanam.'}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <div className="inline-flex items-center gap-2 bg-[#EB5B28] text-white px-5 py-2.5 rounded-full font-bold text-xs shadow-md">
                          <MessageCircle className="w-4 h-4" />
                          <span>{heroCtaText || 'Pesan via WhatsApp'}</span>
                        </div>

                        <div className="inline-flex items-center gap-1.5 bg-white/10 text-white border border-white/20 px-4 py-2.5 rounded-full font-semibold text-xs">
                          <span>{heroCtaSecondaryText || 'Lihat Katalog'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-5 flex justify-center">
                      <div className="relative w-full h-44 sm:h-52 rounded-xl md:rounded-none md:rounded-tl-[48px] md:rounded-br-2xl overflow-hidden shadow-xl border-2 border-emerald-800/50 bg-[#163E32]">
                        <img
                          src={heroImageUrl}
                          alt="Pratinjau Hero"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = '/storage/hero/hero_1795886557_t6V175wW.jpg';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-emerald-100 bg-emerald-950/70 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-emerald-500/20">
                          <span className="truncate">{farmLocation?.split(',')[0] || 'Gubuk Jero'}</span>
                          <span className="text-emerald-300 font-bold shrink-0">100% Siap Tanam</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Input Controls */}
              <div className="space-y-5 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-700">
                      Teks Badge / Label Kecil
                    </label>
                    <input
                      type="text"
                      value={heroBadge}
                      onChange={(e) => setHeroBadge(e.target.value)}
                      placeholder="Contoh: Pembibitan Desa Pengadangan"
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                    <p className="text-[11px] text-stone-500">Label pill di atas judul utama</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-700">
                      Judul Utama Hero (DM Serif Display)
                    </label>
                    <input
                      type="text"
                      value={heroTitle}
                      onChange={(e) => setHeroTitle(e.target.value)}
                      placeholder="Contoh: Bibit Buah & Perkebunan Unggulan Langsung dari Kebun"
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                    <p className="text-[11px] text-stone-500">Gaya tipografi mewah DM Serif Display putih</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Deskripsi / Subtitle Hero
                  </label>
                  <textarea
                    rows={3}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    placeholder="Tuliskan deskripsi singkat varietas bibit dan kemudahan pemesanan..."
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-sm text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Penjelasan singkat di bawah judul utama</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-700">
                      Teks Tombol Utama (CTA Oranye)
                    </label>
                    <input
                      type="text"
                      value={heroCtaText}
                      onChange={(e) => setHeroCtaText(e.target.value)}
                      placeholder="Pesan via WhatsApp"
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                    <p className="text-[11px] text-stone-500">Tombol oranye mencolok mengarahkan ke WhatsApp otomatis</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-700">
                      Teks Tombol Sekunder
                    </label>
                    <input
                      type="text"
                      value={heroCtaSecondaryText}
                      onChange={(e) => setHeroCtaSecondaryText(e.target.value)}
                      placeholder="Lihat Katalog"
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                    <p className="text-[11px] text-stone-500">Tombol sekunder transparan mengarahkan ke halaman katalog bibit</p>
                  </div>
                </div>

                {/* Photo settings with 4 customizable slots and direct device upload */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-stone-100 pb-2">
                    <div>
                      <label className="block text-xs font-bold text-stone-800">
                        Foto Sisi Kanan Hero (Dengan Potongan Lengkung Sudut Asimetris)
                      </label>
                      <p className="text-[11px] text-stone-500">
                        Pilih salah satu dari 4 foto di bawah untuk digunakan di Hero, atau ganti foto pada setiap slot langsung dari perangkat Anda.
                      </p>
                    </div>
                    {heroImageUrl && (
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-full flex items-center gap-1 w-fit">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>1 Foto Aktif di Hero</span>
                      </span>
                    )}
                  </div>

                  {/* 4 Photo Slots - Can each be replaced from device */}
                  <div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        { id: 0, label: 'Foto Slot 1', url: heroPreset1 },
                        { id: 1, label: 'Foto Slot 2', url: heroPreset2 },
                        { id: 2, label: 'Foto Slot 3', url: heroPreset3 },
                        { id: 3, label: 'Foto Slot 4', url: heroPreset4 },
                      ].map((slot) => {
                        const isCurrentActive = heroImageUrl === slot.url;
                        const isSlotUploading = uploadingSlot === slot.id;

                        return (
                          <div
                            key={slot.id}
                            className={`rounded-2xl border p-2.5 flex flex-col justify-between gap-2.5 transition-all ${
                              isCurrentActive
                                ? 'bg-emerald-50/70 border-[#1B4D3E] ring-2 ring-[#1B4D3E]/30 shadow-xs'
                                : 'bg-stone-50/80 hover:bg-stone-100/70 border-stone-200'
                            }`}
                          >
                            {/* Image container & overlay */}
                            <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-stone-200 border border-stone-200/80 group">
                              <img
                                src={slot.url}
                                alt={slot.label}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => {
                                  e.target.src = '/storage/hero/hero_1795886557_t6V175wW.jpg';
                                }}
                              />

                              {/* Uploading indicator on slot */}
                              {isSlotUploading && (
                                <div className="absolute inset-0 bg-stone-900/70 flex flex-col items-center justify-center text-white gap-1 z-20">
                                  <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
                                  <span className="text-[11px] font-bold">Mengunggah...</span>
                                </div>
                              )}

                              {/* Active badge */}
                              {isCurrentActive && !isSlotUploading && (
                                <div className="absolute top-2 left-2 z-10 bg-[#1B4D3E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                                  <span>Aktif di Hero</span>
                                </div>
                              )}
                            </div>

                            {/* Label & Actions */}
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between text-xs px-0.5">
                                <span className="font-bold text-stone-800">{slot.label}</span>
                                {isCurrentActive && (
                                  <span className="text-[10px] text-emerald-700 font-bold">Sedang Dipakai</span>
                                )}
                              </div>

                              <div className="grid grid-cols-2 gap-1.5">
                                {/* Button: Select as active hero image */}
                                <button
                                  type="button"
                                  onClick={() => setHeroImageUrl(slot.url)}
                                  className={`text-xs py-1.5 px-2 rounded-lg font-bold transition-all cursor-pointer ${
                                    isCurrentActive
                                      ? 'bg-[#1B4D3E] text-white shadow-2xs'
                                      : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 hover:border-stone-400'
                                  }`}
                                >
                                  {isCurrentActive ? '✓ Terpilih' : 'Gunakan'}
                                </button>

                                {/* Button: Upload replacement from device */}
                                <div>
                                  <input
                                    type="file"
                                    id={`hero_slot_upload_${slot.id}`}
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    onChange={(e) => {
                                      if (e.target.files?.[0]) {
                                        handleUploadHeroFile(e.target.files[0], slot.id);
                                        e.target.value = '';
                                      }
                                    }}
                                    className="hidden"
                                    disabled={uploadingSlot !== null}
                                  />
                                  <label
                                    htmlFor={`hero_slot_upload_${slot.id}`}
                                    className="w-full inline-flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#1B4D3E] text-xs font-bold transition-colors cursor-pointer text-center"
                                    title="Pilih foto dari laptop / HP untuk mengganti foto slot ini"
                                  >
                                    <Camera className="w-3.5 h-3.5 shrink-0" />
                                    <span className="truncate">Ganti Foto</span>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section: Direct Device Upload (Replacing URL Input) */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-bold text-stone-800">
                      Unggah Foto Baru dari Perangkat (Langsung Aktif di Hero):
                    </label>

                    <div className="border-2 border-dashed border-stone-300 hover:border-[#1B4D3E] bg-[#F9F7F2] hover:bg-emerald-50/30 rounded-2xl p-5 md:p-6 transition-all text-center relative group">
                      <input
                        type="file"
                        id="hero_custom_file_upload"
                        accept="image/jpeg,image/png,image/jpg,image/webp"
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            handleUploadHeroFile(e.target.files[0], 'custom');
                            e.target.value = '';
                          }
                        }}
                        className="hidden"
                        disabled={uploadingSlot !== null}
                      />
                      
                      <label
                        htmlFor="hero_custom_file_upload"
                        className="flex flex-col items-center justify-center cursor-pointer space-y-2.5"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-xs flex items-center justify-center text-[#1B4D3E] group-hover:scale-105 group-hover:bg-[#1B4D3E] group-hover:text-white transition-all">
                          {uploadingSlot === 'custom' ? (
                            <Loader2 className="w-5 h-5 animate-spin text-[#1B4D3E] group-hover:text-white" />
                          ) : (
                            <Upload className="w-5 h-5" />
                          )}
                        </div>

                        <div>
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-bold shadow-xs">
                            <Camera className="w-4 h-4" />
                            <span>
                              {uploadingSlot === 'custom'
                                ? 'Sedang Mengunggah dari Perangkat...'
                                : 'Pilih Foto dari Perangkat (Galeri / File)'}
                            </span>
                          </span>
                          <p className="text-[11px] text-stone-500 mt-2">
                            Ambil foto langsung dari galeri atau penyimpanan perangkat Anda (JPG, PNG, WebP, Maks. 5MB).
                          </p>
                        </div>
                      </label>
                    </div>

                    {/* Upload Notification Banners */}
                    {uploadError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2 animate-fadeIn">
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                        <span>{uploadError}</span>
                      </div>
                    )}

                    {uploadSuccess && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 animate-fadeIn">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                        <span>{uploadSuccess}</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 1: IDENTITAS & KONTAK ================= */}
        {activeTab === 'identitas' && (
          <div className="space-y-6 animate-fadeIn">

            {/* Foto Halaman Profil Kebun (Showcase Kebun & Foto Pemilik) */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                    <ImageIcon className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg md:text-xl font-bold text-[#1B4D3E]">
                      Foto Halaman Profil Kebun
                    </h2>
                    <p className="text-xs text-stone-500">
                      Kelola foto showcase kebun dan foto resmi Bapak Zainuri yang tampil di halaman Profil Kebun publik.
                    </p>
                  </div>
                </div>

                <a
                  href="/profil-kebun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 hover:border-[#1B4D3E] text-stone-700 text-xs font-semibold transition-colors w-fit"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#1B4D3E]" />
                  <span>Lihat Web Profil</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Foto Bapak Zainuri */}
                <div className="bg-[#F9F7F2] rounded-2xl p-5 border border-stone-200/80 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-stone-800 block">
                        Foto Bapak Zainuri (Pengelola Kebun)
                      </span>
                      <span className="text-[11px] text-stone-500">
                        Tampil di seksi "Dedikasi untuk Budidaya"
                      </span>
                    </div>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md shrink-0">
                      Profil Usaha
                    </span>
                  </div>

                  <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-stone-200 border border-stone-200 shadow-2xs group">
                    <img
                      src={profileOwnerImage}
                      alt="Foto Pak Zainuri"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = '/storage/hero/hero_1795888027_J7f8GFJt.jpeg';
                      }}
                    />
                    {uploadingProfilePhoto === 'owner' && (
                      <div className="absolute inset-0 bg-stone-900/70 flex flex-col items-center justify-center text-white gap-1.5 z-20">
                        <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
                        <span className="text-xs font-bold">Mengunggah dari Perangkat...</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <input
                      type="file"
                      id="upload_profile_owner_photo"
                      accept="image/jpeg,image/png,image/jpg,image/webp"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handleUploadProfilePhoto(e.target.files[0], 'owner');
                          e.target.value = '';
                        }
                      }}
                      className="hidden"
                      disabled={uploadingProfilePhoto !== null}
                    />
                    <label
                      htmlFor="upload_profile_owner_photo"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-bold transition-all shadow-xs cursor-pointer text-center"
                    >
                      <Camera className="w-4 h-4" />
                      <span>{uploadingProfilePhoto === 'owner' ? 'Mengunggah...' : 'Ganti Foto Pak Zainuri (Perangkat)'}</span>
                    </label>
                    <p className="text-[11px] text-stone-500 mt-1.5 text-center">
                      Ambil dari galeri / file perangkat (JPG, PNG, WebP maks. 5MB)
                    </p>
                  </div>
                </div>

                {/* 2. Foto Suasana Kebun (Hero Showcase) */}
                <div className="bg-[#F9F7F2] rounded-2xl p-5 border border-stone-200/80 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-stone-800 block">
                        Foto Suasana Kebun / Showcase
                      </span>
                      <span className="text-[11px] text-stone-500">
                        Tampil di kartu hero kanan atas profil
                      </span>
                    </div>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md shrink-0">
                      Hero Profil
                    </span>
                  </div>

                  <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-stone-200 border border-stone-200 shadow-2xs group">
                    <img
                      src={profileFarmImage}
                      alt="Foto Kebun"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = '/storage/hero/hero_1795888039_gG8ZRf0a.jpeg';
                      }}
                    />
                    {uploadingProfilePhoto === 'farm' && (
                      <div className="absolute inset-0 bg-stone-900/70 flex flex-col items-center justify-center text-white gap-1.5 z-20">
                        <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
                        <span className="text-xs font-bold">Mengunggah dari Perangkat...</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <input
                      type="file"
                      id="upload_profile_farm_photo"
                      accept="image/jpeg,image/png,image/jpg,image/webp"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handleUploadProfilePhoto(e.target.files[0], 'farm');
                          e.target.value = '';
                        }
                      }}
                      className="hidden"
                      disabled={uploadingProfilePhoto !== null}
                    />
                    <label
                      htmlFor="upload_profile_farm_photo"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-bold transition-all shadow-xs cursor-pointer text-center"
                    >
                      <Camera className="w-4 h-4" />
                      <span>{uploadingProfilePhoto === 'farm' ? 'Mengunggah...' : 'Ganti Foto Kebun (Perangkat)'}</span>
                    </label>
                    <p className="text-[11px] text-stone-500 mt-1.5 text-center">
                      Ambil dari galeri / file perangkat (JPG, PNG, WebP maks. 5MB)
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Identitas Utama Usaha
                  </h2>
                  <p className="text-xs text-stone-500">
                    Nama resmi usaha, nama pemilik, jenis usaha, dan tahun berdiri kebun.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Nama Usaha <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Rumah Bibit"
                    required
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Contoh: Rumah Bibit</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Nama Pemilik <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Zainuri"
                    required
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Contoh: Zainuri / Pak Zainuri</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Subjudul Usaha
                  </label>
                  <input
                    type="text"
                    value={businessSubtitle}
                    onChange={(e) => setBusinessSubtitle(e.target.value)}
                    placeholder="Pusat Penjualan Bibit Tanaman"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Tampil tepat di bawah nama usaha (profile.md)</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Slogan / Motto Usaha
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Menanam Hari Ini, Menua Esok Hari"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Motto resmi: "Menanam Hari Ini, Menua Esok Hari"</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Jenis Usaha
                  </label>
                  <input
                    type="text"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    placeholder="Pembibitan dan Penjualan Bibit Tanaman"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Contoh: Pembibitan dan Penjualan Bibit Tanaman</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Tahun Berdiri
                  </label>
                  <input
                    type="text"
                    value={establishedYear}
                    onChange={(e) => setEstablishedYear(e.target.value)}
                    placeholder="2023"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Tahun berdiri usaha: 2023</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Model Pengelolaan
                  </label>
                  <input
                    type="text"
                    value={managementType}
                    onChange={(e) => setManagementType(e.target.value)}
                    placeholder="Dikelola secara mandiri"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Contoh: Dikelola secara mandiri</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Nomor WhatsApp Resmi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="087763018810"
                      required
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>
                  <p className="text-[11px] text-stone-500">Nomor kontak pemesanan langsung: 087763018810</p>
                </div>
              </div>
            </div>

            {/* Wilayah & Administrasi Alamat */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Wilayah & Administrasi Usaha
                  </h2>
                  <p className="text-xs text-stone-500">
                    Rincian teritorial administratif lokasi usaha di Lombok Timur, NTB.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Dusun / Lingkungan
                  </label>
                  <input
                    type="text"
                    value={subVillage}
                    onChange={(e) => setSubVillage(e.target.value)}
                    placeholder="Kwang Sawi, Gubuk Jero"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Desa / Kelurahan
                  </label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="Desa Pengadangan"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Kecamatan
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Pringgasela"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Kabupaten
                  </label>
                  <input
                    type="text"
                    value={regency}
                    onChange={(e) => setRegency(e.target.value)}
                    placeholder="Lombok Timur"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="block text-xs font-bold text-stone-700">
                    Provinsi
                  </label>
                  <input
                    type="text"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    placeholder="Nusa Tenggara Barat"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                </div>
              </div>
            </div>

            {/* Tautan Media Sosial Resmi (Facebook & TikTok) */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-[#1877F2]">
                  <Share2 className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Tautan Akun Media Sosial Resmi
                  </h2>
                  <p className="text-xs text-stone-500">
                    Kelola tautan akun Facebook dan TikTok resmi kebun Rumah Bibit. Tautan ini terhubung langsung di Halaman Profil Kebun dan Footer website.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Facebook Input Card */}
                <div className="p-4 rounded-2xl bg-stone-50/80 border border-stone-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#1877F2]/10 flex items-center justify-center text-[#1877F2]">
                        <FacebookIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-stone-800 block">
                          URL Akun Facebook
                        </label>
                        <span className="text-[10px] text-stone-500">Halaman / Profil Facebook</span>
                      </div>
                    </div>
                    {facebookUrl && (
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[11px] font-semibold text-[#1877F2] hover:bg-blue-100 transition-colors"
                      >
                        <span>Buka Tautan</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <input
                    type="url"
                    value={facebookUrl}
                    onChange={(e) => setFacebookUrl(e.target.value)}
                    placeholder="https://facebook.com/rumahbibit.pengadangan"
                    className="w-full bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1877F2]"
                  />
                  <p className="text-[11px] text-stone-500">
                    Contoh: https://facebook.com/rumahbibit.pengadangan
                  </p>
                </div>

                {/* TikTok Input Card */}
                <div className="p-4 rounded-2xl bg-stone-50/80 border border-stone-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-black/10 flex items-center justify-center text-stone-900">
                        <TikTokIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-stone-800 block">
                          URL Akun TikTok
                        </label>
                        <span className="text-[10px] text-stone-500">Profil TikTok Kebun</span>
                      </div>
                    </div>
                    {tiktokUrl && (
                      <a
                        href={tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-200 text-[11px] font-semibold text-stone-900 hover:bg-stone-300 transition-colors"
                      >
                        <span>Buka Tautan</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <input
                    type="url"
                    value={tiktokUrl}
                    onChange={(e) => setTiktokUrl(e.target.value)}
                    placeholder="https://tiktok.com/@rumahbibit.pengadangan"
                    className="w-full bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-black"
                  />
                  <p className="text-[11px] text-stone-500">
                    Contoh: https://tiktok.com/@rumahbibit.pengadangan
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: NARASI & SEJARAH ================= */}
        {activeTab === 'profil_cerita' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Profil Usaha */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Profil Usaha (Narasi Utama)
                  </h2>
                  <p className="text-xs text-stone-500">
                    Gambaran umum usaha, jenis bibit, sistem penjualan langsung & WhatsApp, serta pengiriman luar desa.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <textarea
                  rows={6}
                  value={aboutStory}
                  onChange={(e) => setAboutStory(e.target.value)}
                  placeholder="Ceritakan profil usaha..."
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-sm text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
                <p className="text-[11px] text-stone-500">
                  Gunakan paragraf ganda (tekan Enter dua kali) untuk memisahkan alinea cerita agar tampil rapi dan estetik di web.
                </p>
              </div>
            </div>

            {/* Asal Usul Usaha */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Asal Usul Usaha & Filosofi Nama
                  </h2>
                  <p className="text-xs text-stone-500">
                    Latar belakang ketertarikan Pak Zainuri, rintisan 2023 di Dusun Kwang Sawi, dan filosofi nama "Rumah Bibit".
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <textarea
                  rows={6}
                  value={originStory}
                  onChange={(e) => setOriginStory(e.target.value)}
                  placeholder="Ceritakan asal usul rintisan kebun dan filosofi nama..."
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-sm text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
            </div>

            {/* Perkembangan Usaha */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Perkembangan Usaha
                  </h2>
                  <p className="text-xs text-stone-500">
                    Perjalanan dari awal mulut ke mulut hingga adopsi pemesanan digital WhatsApp dan jangkauan pasar yang luas.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <textarea
                  rows={6}
                  value={developmentStory}
                  onChange={(e) => setDevelopmentStory(e.target.value)}
                  placeholder="Ceritakan perkembangan usaha dari waktu ke waktu..."
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-sm text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: VISI & MISI ================= */}
        {activeTab === 'visi_misi' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Visi dan Misi Usaha
                  </h2>
                  <p className="text-xs text-stone-500">
                    Arah tujuan jangka panjang dan komitmen layanan Rumah Bibit bagi para petani & penghobi tanaman.
                  </p>
                </div>
              </div>

              {/* Visi */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-700">
                  Visi Usaha
                </label>
                <textarea
                  rows={3}
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  placeholder="Tuliskan visi usaha..."
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-sm text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
                <p className="text-[11px] text-stone-500">
                  Default: Menjadi usaha penyedia bibit tanaman yang terpercaya, berkualitas, dan dikenal masyarakat luas serta mendukung perkembangan kegiatan pertanian dan perkebunan.
                </p>
              </div>

              {/* Misi */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-700">
                  Butir-Butir Misi Usaha
                </label>
                <textarea
                  rows={7}
                  value={missions}
                  onChange={(e) => setMissions(e.target.value)}
                  placeholder="1. Menyediakan berbagai jenis bibit tanaman...\n2. Menjaga kualitas bibit..."
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-sm text-stone-900 font-sans leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
                <p className="text-[11px] text-stone-500">
                  Tuliskan butir misi dengan nomor per baris (1., 2., 3., dst) agar otomatis dikelompokkan menjadi kartu misi terpisah di halaman profil publik.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: REKENING PEMBAYARAN ================= */}
        {activeTab === 'rekening_bank' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              
              {/* Header inside tab */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                      Rekening Bank Pembayaran
                    </h2>
                    <p className="text-xs text-stone-500">
                      Kelola daftar rekening resmi tujuan transfer yang tampil di halaman konfirmasi bayar pelanggan.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenAddBank}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Rekening Baru</span>
                </button>
              </div>

              {/* Notification Message */}
              {bankMsg.text && (
                <div className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-center gap-2.5 animate-fadeIn ${
                  bankMsg.type === 'error'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}>
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{bankMsg.text}</span>
                </div>
              )}

              {/* Bank Cards Grid */}
              {loadingBanks ? (
                <div className="text-center py-10 text-stone-500 text-sm">
                  Memuat daftar rekening...
                </div>
              ) : bankAccounts.length === 0 ? (
                <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-stone-300 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-700 text-sm">Belum Ada Rekening Bank</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Klik tombol "Tambah Rekening Baru" di atas untuk menambahkan rekening resmi kebun.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {bankAccounts.map((acc) => (
                    <div
                      key={acc.id}
                      className={`rounded-2xl border p-5 transition-all space-y-3.5 ${
                        acc.is_active
                          ? 'bg-white border-stone-200/90 shadow-2xs hover:border-[#1B4D3E]/40'
                          : 'bg-stone-50/80 border-stone-200 opacity-65'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <BankLogo bankName={acc.bank_name} size="sm" />
                          <span className="font-bold text-sm text-stone-900">{acc.bank_name}</span>
                        </div>

                        {/* Status Toggle Switch */}
                        <button
                          type="button"
                          onClick={() => handleToggleBankActive(acc.id)}
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border transition-all cursor-pointer ${
                            acc.is_active
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                          }`}
                          title="Klik untuk mengaktifkan / menonaktifkan"
                        >
                          {acc.is_active ? '● Aktif' : '○ Nonaktif'}
                        </button>
                      </div>

                      <div className="bg-[#F9F7F2] p-3 rounded-xl border border-stone-200/70">
                        <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider block">
                          Nomor Rekening
                        </span>
                        <div className="flex items-center justify-between gap-1 mt-0.5">
                          <span className="font-mono font-bold text-base sm:text-lg text-stone-900 tracking-wider">
                            {acc.account_number}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyBankNum(acc.id, acc.account_number)}
                            className="p-1 rounded-md text-stone-400 hover:text-[#1B4D3E] hover:bg-white transition-colors cursor-pointer"
                            title="Salin nomor rekening"
                          >
                            {copiedBankId === acc.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <div>
                          <span className="text-stone-500 text-[11px] block">Atas Nama:</span>
                          <span className="font-bold text-stone-800">{acc.account_holder}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleOpenEditBank(acc)}
                            className="p-1.5 text-stone-600 hover:text-[#1B4D3E] hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                            title="Ubah rekening"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBank(acc)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Hapus rekening"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Best Practice Guidance Info Card */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/70 flex items-start gap-3 text-xs text-emerald-900 leading-relaxed">
                <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-0.5">Praktik Terbaik Pengaturan Rekening:</p>
                  <p>
                    Rekening yang ditandai <strong>Aktif</strong> otomatis ditampilkan pada halaman konfirmasi pembayaran pelanggan. Jika kebun hanya memakai 1 rekening (misal hanya Bank BRI asli milik Pak Zainuri), Anda dapat mengedit nomornya dan menonaktifkan atau menghapus rekening dummy lainnya agar pembeli tidak keliru.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= TAB 5: LOKASI & FORMAT PESAN ================= */}
        {activeTab === 'lokasi_pesan' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Lokasi Fisik */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                    Alamat Fisik & Google Maps Kebun
                  </h2>
                  <p className="text-xs text-stone-500">
                    Titik penjemputan bibit dan lokasi kebun pembibitan di Pengadangan.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Alamat Rumah Pemilik
                  </label>
                  <input
                    type="text"
                    value={homeAddress}
                    onChange={(e) => setHomeAddress(e.target.value)}
                    placeholder="Kwang Sawi, rumah Pak Kadus, Desa Pengadangan"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Contoh: Kwang Sawi, rumah Pak Kadus, Desa Pengadangan</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Lokasi Fisik Kebun Pembibitan
                  </label>
                  <input
                    type="text"
                    value={farmLocation}
                    onChange={(e) => setFarmLocation(e.target.value)}
                    placeholder="Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Contoh: Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Tautan Peta (Google Maps Embed / URL)
                  </label>
                  <input
                    type="text"
                    value={gmapsUrl}
                    onChange={(e) => setGmapsUrl(e.target.value)}
                    placeholder="https://maps.google.com/?q=Pengadangan+Lombok+Timur"
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Tautan navigasi pembeli saat mengklik tombol lokasi peta</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">
                    Catatan Layanan Pengiriman
                  </label>
                  <input
                    type="text"
                    value={shippingNotes}
                    onChange={(e) => setShippingNotes(e.target.value)}
                    placeholder="Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli."
                    className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                  />
                  <p className="text-[11px] text-stone-500">Pengiriman bibit ke luar desa berdasarkan kesepakatan penjual dan pembeli.</p>
                </div>
              </div>
            </div>

            {/* Pusat Manajemen Template Pesan WhatsApp */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-[#1B4D3E] shadow-2xs">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-serif text-lg font-bold text-[#1B4D3E]">
                        Pusat Manajemen Template Pesan WhatsApp
                      </h2>
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                        6 Template Dinamis
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Sesuaikan kata-kata pembuka saat pembeli mengklik berbagai tombol WhatsApp di seluruh halaman website.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sub-tab navigasi 6 template */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-stone-100">
                {[
                  { id: 'order', label: '1. Checkout Pesanan', badge: 'Keranjang' },
                  { id: 'general', label: '2. Chat Navbar & Footer', badge: 'Umum' },
                  { id: 'hero', label: '3. Hero Beranda', badge: 'Banner' },
                  { id: 'location', label: '4. Minta Lokasi', badge: 'Peta' },
                  { id: 'guide', label: '5. Panduan Tanam', badge: 'Budidaya' },
                  { id: 'payment', label: '6. Konfirmasi Bayar', badge: 'Transfer' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setWaTemplateTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                      waTemplateTab === tab.id
                        ? 'bg-[#1B4D3E] text-white shadow-xs'
                        : 'bg-stone-100 hover:bg-stone-200/80 text-stone-700'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Konten Tab 1: Template Checkout Pesanan */}
              {waTemplateTab === 'order' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Penempatan: Halaman Checkout Pemesanan Bibit
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        Otomatis terisi saat pembeli menekan tombol <strong>"Pesan Sekarang via WhatsApp"</strong> di rincian belanja.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderTemplate("Halo Pak {owner_name}, saya mau pesan bibit dari {business_name}:\n{items}\n\nNama Pemesan: {customer_name}\nNo. WhatsApp: {customer_phone}\nMetode Penerimaan: {delivery_method}\nAlamat Pengiriman: {delivery_address}\nCatatan Tambahan: {notes}\n\nMohon konfirmasi ketersediaan dan total pembayarannya. Terima kasih!");
                        toast.info('Template Checkout dikembalikan ke format bawaan.');
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline self-start sm:self-auto cursor-pointer"
                    >
                      Reset Template ke Bawaan
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-stone-800">
                        Isi Format Pesan WhatsApp:
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Klik tag untuk menyisipkan:</span>
                    </div>

                    {/* Variable Badges */}
                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {[
                        '{items}',
                        '{customer_name}',
                        '{customer_phone}',
                        '{delivery_method}',
                        '{delivery_address}',
                        '{notes}',
                        '{owner_name}',
                        '{business_name}',
                      ].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => insertVariable(tag, orderTemplate, setOrderTemplate)}
                          className="text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-900 px-2.5 py-1 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                          title={`Klik untuk menyisipkan ${tag}`}
                        >
                          <Plus className="w-3 h-3 text-stone-400 hover:text-emerald-700" />
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={6}
                      value={orderTemplate}
                      onChange={(e) => setOrderTemplate(e.target.value)}
                      placeholder="Halo Pak {owner_name}, saya mau pesan bibit dari {business_name}..."
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-xs font-mono text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  {/* Live WhatsApp Preview */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Simulasi Tampilan Pesan WhatsApp (Pratinjau Nyata):</span>
                    </p>
                    <div className="bg-[#E5DDD5] rounded-2xl p-4 border border-stone-300 max-w-xl shadow-inner">
                      <div className="bg-[#DCF8C6] text-stone-900 p-3.5 rounded-2xl rounded-tr-xs text-xs font-sans shadow-xs whitespace-pre-wrap leading-relaxed max-w-md ml-auto">
                        {getSimulatedWaPreview(orderTemplate)}
                        <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1 font-sans">
                          <span>10:30</span>
                          <span className="text-blue-500 font-bold">✓✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Konten Tab 2: Template Chat Navbar & Footer */}
              {waTemplateTab === 'general' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Penempatan: Navbar Atas (Desktop & Mobile) serta Footer Website
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        Muncul saat pengunjung mengklik tombol <strong>"Pesan via WhatsApp"</strong> di navigasi atas atau footer.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWaMsgGeneral('Halo {owner_name}, saya tertarik dengan bibit tanaman di {business_name}');
                        toast.info('Template Chat Umum dikembalikan ke format bawaan.');
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline self-start sm:self-auto cursor-pointer"
                    >
                      Reset Template ke Bawaan
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-stone-800">
                        Isi Pesan Konsultasi Umum:
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Klik tag untuk menyisipkan:</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {['{owner_name}', '{business_name}'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => insertVariable(tag, waMsgGeneral, setWaMsgGeneral)}
                          className="text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-900 px-2.5 py-1 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-stone-400 hover:text-emerald-700" />
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={waMsgGeneral}
                      onChange={(e) => setWaMsgGeneral(e.target.value)}
                      placeholder="Halo {owner_name}, saya tertarik dengan bibit tanaman di {business_name}"
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-xs font-mono text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  {/* Live WhatsApp Preview */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Simulasi Tampilan Pesan WhatsApp (Pratinjau Nyata):</span>
                    </p>
                    <div className="bg-[#E5DDD5] rounded-2xl p-4 border border-stone-300 max-w-xl shadow-inner">
                      <div className="bg-[#DCF8C6] text-stone-900 p-3.5 rounded-2xl rounded-tr-xs text-xs font-sans shadow-xs whitespace-pre-wrap leading-relaxed max-w-md ml-auto">
                        {getSimulatedWaPreview(waMsgGeneral)}
                        <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1 font-sans">
                          <span>10:30</span>
                          <span className="text-blue-500 font-bold">✓✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Konten Tab 3: Template Hero Beranda */}
              {waTemplateTab === 'hero' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Penempatan: Tombol Oranye Utama Hero Beranda Depan
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        Muncul saat pengunjung menekan tombol <strong>"{heroCtaText}"</strong> di spanduk utama halaman beranda.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWaMsgHero('Halo {owner_name}, saya mau pesan bibit tanaman');
                        toast.info('Template Hero Beranda dikembalikan ke format bawaan.');
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline self-start sm:self-auto cursor-pointer"
                    >
                      Reset Template ke Bawaan
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-stone-800">
                        Isi Pesan Hero Beranda:
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Klik tag untuk menyisipkan:</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {['{owner_name}', '{business_name}'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => insertVariable(tag, waMsgHero, setWaMsgHero)}
                          className="text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-900 px-2.5 py-1 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-stone-400 hover:text-emerald-700" />
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={waMsgHero}
                      onChange={(e) => setWaMsgHero(e.target.value)}
                      placeholder="Halo {owner_name}, saya mau pesan bibit tanaman"
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-xs font-mono text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  {/* Live WhatsApp Preview */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Simulasi Tampilan Pesan WhatsApp (Pratinjau Nyata):</span>
                    </p>
                    <div className="bg-[#E5DDD5] rounded-2xl p-4 border border-stone-300 max-w-xl shadow-inner">
                      <div className="bg-[#DCF8C6] text-stone-900 p-3.5 rounded-2xl rounded-tr-xs text-xs font-sans shadow-xs whitespace-pre-wrap leading-relaxed max-w-md ml-auto">
                        {getSimulatedWaPreview(waMsgHero)}
                        <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1 font-sans">
                          <span>10:30</span>
                          <span className="text-blue-500 font-bold">✓✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Konten Tab 4: Template Minta Titik Lokasi Kebun */}
              {waTemplateTab === 'location' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Penempatan: Bagian Peta di Halaman Beranda & Profil Kebun
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        Muncul saat calon pembeli menekan tombol <strong>"Minta Titik Lokasi via WhatsApp"</strong> untuk datang langsung ke kebun.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWaMsgLocation('Halo Pak {owner_name}, bisa kirimkan titik lokasi (share location) kebun Rumah Bibit di Desa Pengadangan?');
                        toast.info('Template Minta Lokasi dikembalikan ke format bawaan.');
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline self-start sm:self-auto cursor-pointer"
                    >
                      Reset Template ke Bawaan
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-stone-800">
                        Isi Pesan Minta Share Location:
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Klik tag untuk menyisipkan:</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {['{owner_name}', '{business_name}'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => insertVariable(tag, waMsgLocation, setWaMsgLocation)}
                          className="text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-900 px-2.5 py-1 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-stone-400 hover:text-emerald-700" />
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={waMsgLocation}
                      onChange={(e) => setWaMsgLocation(e.target.value)}
                      placeholder="Halo Pak {owner_name}, bisa kirimkan titik lokasi (share location)..."
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-xs font-mono text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  {/* Live WhatsApp Preview */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Simulasi Tampilan Pesan WhatsApp (Pratinjau Nyata):</span>
                    </p>
                    <div className="bg-[#E5DDD5] rounded-2xl p-4 border border-stone-300 max-w-xl shadow-inner">
                      <div className="bg-[#DCF8C6] text-stone-900 p-3.5 rounded-2xl rounded-tr-xs text-xs font-sans shadow-xs whitespace-pre-wrap leading-relaxed max-w-md ml-auto">
                        {getSimulatedWaPreview(waMsgLocation)}
                        <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1 font-sans">
                          <span>10:30</span>
                          <span className="text-blue-500 font-bold">✓✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Konten Tab 5: Template Konsultasi Panduan Tanam */}
              {waTemplateTab === 'guide' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Penempatan: Sidebar Halaman Panduan Tanam & Perawatan
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        Otomatis menyertakan nama bibit spesifik yang sedang dibaca pembeli melalui variabel <code>{'{plant_name}'}</code>.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWaMsgGuide('Halo {owner_name}, saya membaca panduan {plant_name} di website dan ingin konsultasi ketersediaan bibitnya.');
                        toast.info('Template Panduan Tanam dikembalikan ke format bawaan.');
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline self-start sm:self-auto cursor-pointer"
                    >
                      Reset Template ke Bawaan
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-stone-800">
                        Isi Pesan Konsultasi Budidaya:
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Klik tag untuk menyisipkan:</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {['{owner_name}', '{business_name}', '{plant_name}'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => insertVariable(tag, waMsgGuide, setWaMsgGuide)}
                          className="text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-900 px-2.5 py-1 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-stone-400 hover:text-emerald-700" />
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={waMsgGuide}
                      onChange={(e) => setWaMsgGuide(e.target.value)}
                      placeholder="Halo {owner_name}, saya membaca panduan {plant_name}..."
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-xs font-mono text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  {/* Live WhatsApp Preview */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Simulasi Tampilan Pesan WhatsApp (Contoh Bibit Alpukat Aligator):</span>
                    </p>
                    <div className="bg-[#E5DDD5] rounded-2xl p-4 border border-stone-300 max-w-xl shadow-inner">
                      <div className="bg-[#DCF8C6] text-stone-900 p-3.5 rounded-2xl rounded-tr-xs text-xs font-sans shadow-xs whitespace-pre-wrap leading-relaxed max-w-md ml-auto">
                        {getSimulatedWaPreview(waMsgGuide)}
                        <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1 font-sans">
                          <span>10:30</span>
                          <span className="text-blue-500 font-bold">✓✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Konten Tab 6: Template Konfirmasi Bayar */}
              {waTemplateTab === 'payment' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Penempatan: Halaman Konfirmasi Transfer & Tracking Status Pesanan
                      </p>
                      <p className="text-[11px] text-emerald-800 mt-0.5">
                        Otomatis menyertakan kode pesanan pembeli melalui variabel <code>{'{order_number}'}</code> saat pembeli ingin mengabari admin lewat chat WhatsApp.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWaMsgPayment('Halo {owner_name}, saya ingin konfirmasi pembayaran untuk pesanan {order_number}.');
                        toast.info('Template Konfirmasi Bayar dikembalikan ke format bawaan.');
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline self-start sm:self-auto cursor-pointer"
                    >
                      Reset Template ke Bawaan
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-stone-800">
                        Isi Pesan Notifikasi Konfirmasi Pembayaran:
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Klik tag untuk menyisipkan:</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {['{owner_name}', '{business_name}', '{order_number}'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => insertVariable(tag, waMsgPayment, setWaMsgPayment)}
                          className="text-[11px] font-mono font-semibold bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-900 px-2.5 py-1 rounded-lg border border-stone-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-stone-400 hover:text-emerald-700" />
                          <span>{tag}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={waMsgPayment}
                      onChange={(e) => setWaMsgPayment(e.target.value)}
                      placeholder="Halo {owner_name}, saya ingin konfirmasi pembayaran untuk pesanan {order_number}..."
                      className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl p-4 text-xs font-mono text-stone-900 leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                    />
                  </div>

                  {/* Live WhatsApp Preview */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Simulasi Tampilan Pesan WhatsApp (Contoh Pesanan RB-202611-0001):</span>
                    </p>
                    <div className="bg-[#E5DDD5] rounded-2xl p-4 border border-stone-300 max-w-xl shadow-inner">
                      <div className="bg-[#DCF8C6] text-stone-900 p-3.5 rounded-2xl rounded-tr-xs text-xs font-sans shadow-xs whitespace-pre-wrap leading-relaxed max-w-md ml-auto">
                        {getSimulatedWaPreview(waMsgPayment)}
                        <div className="text-[10px] text-stone-500 text-right mt-1.5 flex items-center justify-end gap-1 font-sans">
                          <span>10:30</span>
                          <span className="text-blue-500 font-bold">✓✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Save Action Bar */}
        {activeTab !== 'rekening_bank' && (
          <div className="flex items-center justify-between pt-4 border-t border-stone-200">
            <p className="text-xs text-stone-500">
              Perubahan yang disimpan langsung aktif di seluruh website dan tautan WhatsApp.
            </p>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#143B2F] disabled:opacity-60 text-white px-8 py-3 rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Semua Perubahan'}</span>
            </button>
          </div>
        )}

      </form>

      {/* Modal Dialog: Tambah / Edit Rekening */}
      {isBankModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-3">
                <BankLogo bankName={bankForm.bank_name || 'Bank'} size="md" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 leading-tight">
                    {editingBank ? 'Ubah Rekening Bank' : 'Tambah Rekening Bank'}
                  </h3>
                  <p className="text-[11px] text-stone-500 font-medium">
                    {bankForm.bank_name || 'Pilih bank resmi'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBankModalOpen(false)}
                className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBankSubmit} className="space-y-4">
              {/* Preset Bank Buttons */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-2">
                  Pilihan Bank Cepat:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['Bank BRI', 'Bank NTB Syariah', 'Bank BCA', 'Bank Mandiri', 'Bank BNI', 'Bank BSI'].map((bName) => (
                    <button
                      key={bName}
                      type="button"
                      onClick={() => setBankForm((prev) => ({ ...prev, bank_name: bName }))}
                      className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                        bankForm.bank_name === bName
                          ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] shadow-2xs'
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                      }`}
                    >
                      <BankLogo bankName={bName} size="xs" />
                      <span>{bName}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700">
                  Nama Bank <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={bankForm.bank_name}
                  onChange={(e) => setBankForm((prev) => ({ ...prev, bank_name: e.target.value }))}
                  placeholder="Contoh: Bank BRI / Bank NTB Syariah"
                  required
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700">
                  Nomor Rekening <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={bankForm.account_number}
                  onChange={(e) => setBankForm((prev) => ({ ...prev, account_number: e.target.value }))}
                  placeholder="Contoh: 4712-01-018293-53-4"
                  required
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-mono focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700">
                  Atas Nama Pemilik Rekening <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={bankForm.account_holder}
                  onChange={(e) => setBankForm((prev) => ({ ...prev, account_holder: e.target.value }))}
                  placeholder="Contoh: Zainuri"
                  required
                  className="w-full bg-[#F9F7F2] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="bank_active_check"
                  checked={bankForm.is_active}
                  onChange={(e) => setBankForm((prev) => ({ ...prev, is_active: e.target.checked }))}
                  className="w-4 h-4 rounded-md accent-[#1B4D3E] cursor-pointer"
                />
                <label htmlFor="bank_active_check" className="text-xs font-semibold text-stone-800 cursor-pointer">
                  Aktifkan rekening ini (tampil di konfirmasi pembayaran)
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsBankModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-stone-700 transition-colors cursor-pointer"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={bankSaving}
                  className="px-5 py-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-xs font-bold transition-all disabled:opacity-60 shadow-xs cursor-pointer"
                >
                  {bankSaving ? 'Menyimpan...' : 'Simpan Rekening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
