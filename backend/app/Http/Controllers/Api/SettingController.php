<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BankAccount;
use App\Models\BusinessSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SettingController extends Controller
{
    public static function getDefaultProfileData(): array
    {
        return [
            'business_name' => 'Rumah Bibit',
            'owner_name' => 'Zainuri',
            'tagline' => 'Menanam Hari Ini, Menua Esok Hari',
            'business_subtitle' => 'Pusat Penjualan Bibit Tanaman',
            'business_type' => 'Pembibitan dan Penjualan Bibit Tanaman',
            'established_year' => '2023',
            'sub_village' => 'Kwang Sawi, Gubuk Jero',
            'village' => 'Desa Pengadangan',
            'district' => 'Pringgasela',
            'regency' => 'Lombok Timur',
            'province' => 'Nusa Tenggara Barat',
            'management_type' => 'Dikelola secara mandiri',
            'whatsapp_number' => '087763018810',
            'whatsapp_number_clean' => '6287763018810',
            'home_address' => 'Kwang Sawi, rumah Pak Kadus, Desa Pengadangan',
            'farm_location' => 'Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB',
            'shipping_notes' => 'Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli.',
            'gmaps_url' => 'https://maps.google.com/?q=Pengadangan+Lombok+Timur',
            'about_story' => "Rumah Bibit merupakan usaha pembibitan dan penjualan berbagai jenis bibit tanaman yang berlokasi di Dusun Kwang Sawi, Desa Pengadangan, Kabupaten Lombok Timur. Usaha ini dikelola secara mandiri oleh Bapak Zainuri sejak tahun 2023.\n\nRumah Bibit menyediakan berbagai pilihan bibit tanaman, mulai dari tanaman buah hingga tanaman perkebunan. Beberapa produk yang tersedia antara lain kelapa hybrid, jambu kristal, durian, alpukat, kopi, dan kelengkeng dengan berbagai varietas, serta menyediakan biji kopi dan kemiri pilihan.\n\nDalam menjalankan usahanya, Rumah Bibit melayani pembelian secara langsung maupun melalui WhatsApp. Pemasaran selama ini dilakukan melalui rekomendasi dari mulut ke mulut dengan pelanggan dari masyarakat umum dan penghobi tanaman.\n\nSelain melayani pembelian langsung di lokasi kebun, Rumah Bibit juga menyediakan layanan pengiriman bibit ke luar desa berdasarkan kesepakatan antara penjual dan pembeli.",
            'origin_story' => "Usaha Rumah Bibit berawal dari ketertarikan Bapak Zainuri terhadap dunia pertanian dan perkebunan. Melihat adanya kebutuhan masyarakat terhadap berbagai jenis bibit tanaman, muncul keinginan untuk menyediakan bibit unggul yang dapat dimanfaatkan masyarakat dalam mengembangkan kegiatan berkebun dan budidaya tanaman.\n\nDari keinginan tersebut, Bapak Zainuri mulai merintis usaha pembibitan pada tahun 2023 di Dusun Kwang Sawi, Desa Pengadangan.\n\nSeiring berjalannya waktu, jenis bibit yang disediakan semakin beragam, mulai dari durian, alpukat, kelengkeng, jambu kristal, kelapa hybrid, kopi hingga biji kopi dan kemiri petik pilihan.\n\nNama Rumah Bibit digunakan sebagai identitas usaha yang menggambarkan tempat penyediaan aneka jenis bibit tanaman terpercaya bagi masyarakat luas.",
            'development_story' => "Sejak mulai beroperasi pada tahun 2023, Rumah Bibit secara bertahap mulai dikenal oleh masyarakat sekitar melalui komunikasi langsung dan rekomendasi dari pelanggan puas.\n\nSeiring berjalannya waktu, pemesanan dan konsultasi mulai memanfaatkan teknologi WhatsApp untuk mempermudah pelanggan dalam mengecek ketersediaan stok bibit.\n\nDengan varietas bibit yang semakin lengkap dan berkualitas, Rumah Bibit kini melayani pelanggan tidak hanya dari lingkungan sekitar Pengadangan, melainkan juga menjangkau berbagai wilayah di Lombok Timur dan sekitarnya.",
            'vision' => "Menjadi usaha penyedia bibit tanaman yang terpercaya, berkualitas, dan dikenal masyarakat luas serta mendukung perkembangan kegiatan pertanian dan perkebunan.",
            'missions' => "1. Menyediakan berbagai jenis bibit tanaman sesuai dengan kebutuhan masyarakat.\n2. Menjaga kualitas bibit agar dapat tumbuh dan berkembang dengan baik.\n3. Memberikan pelayanan yang ramah dan memudahkan pelanggan dalam memperoleh bibit tanaman.\n4. Mengembangkan pemasaran melalui pemanfaatan teknologi digital.\n5. Memberikan informasi mengenai cara penanaman dan perawatan tanaman kepada pelanggan.\n6. Mengembangkan usaha agar dapat menjangkau pasar yang lebih luas.",
            'hero_badge' => 'Pembibitan Desa Pengadangan',
            'hero_title' => 'Bibit Buah & Perkebunan Unggulan Langsung dari Kebun',
            'hero_subtitle' => 'Menyediakan aneka bibit durian, alpukat, kopi, kelengkeng, jambu kristal, dan kelapa hybrid berkualitas. Pesan mudah via WhatsApp langsung dengan Pak Zainuri.',
            'hero_image_url' => '/storage/hero/hero_1795886557_t6V175wW.jpg',
            'hero_cta_text' => 'Pesan via WhatsApp',
            'hero_cta_secondary_text' => 'Lihat Katalog',
            'hero_preset_1' => '/storage/hero/hero_1795886557_t6V175wW.jpg',
            'hero_preset_2' => '/storage/products/prod_1795867348_RCNTQU2v.jpg',
            'hero_preset_3' => '/storage/products/prod_1795867415_7ZLclKx5.jpg',
            'hero_preset_4' => '/storage/hero/hero_1795886567_SHot652U.jpg',
            'profile_farm_image' => '/storage/hero/hero_1795888039_gG8ZRf0a.jpeg',
            'profile_owner_image' => '/storage/hero/hero_1795888027_J7f8GFJt.jpeg',
            'order_template' => "Halo Pak Zainuri, saya mau pesan bibit:\n{items}\n\nNama: {customer_name}\nNomor WhatsApp: {customer_phone}\nCara terima: {delivery_method}\nAlamat: {delivery_address}\nCatatan: {notes}\n\nNomor Pesanan: {order_number}\nMohon info stok dan harganya. Terima kasih.",
            'wa_msg_general' => 'Halo {owner_name}, saya tertarik dengan bibit tanaman di {business_name}',
            'wa_msg_hero' => 'Halo {owner_name}, saya mau pesan bibit tanaman',
            'wa_msg_location' => 'Halo Pak {owner_name}, bisa kirimkan titik lokasi (share location) kebun Rumah Bibit di Desa Pengadangan?',
            'wa_msg_guide' => 'Halo {owner_name}, saya membaca panduan {plant_name} di website dan ingin konsultasi ketersediaan bibitnya.',
            'wa_msg_payment' => 'Halo {owner_name}, saya ingin konfirmasi pembayaran untuk pesanan {order_number}.',
            'facebook_url' => 'https://facebook.com/rumahbibit.pengadangan',
            'tiktok_url' => 'https://tiktok.com/@rumahbibit.pengadangan',
            'logo_url' => '/images/logo-rumah-bibit.png',
            'icon_url' => '/images/logo-umkm.jpg',
        ];
    }

    public function publicSettings(): JsonResponse
    {
        $all = BusinessSetting::pluck('value', 'key')->toArray();
        $bankAccounts = BankAccount::where('is_active', true)->get();
        $defaults = self::getDefaultProfileData();

        $merged = array_merge($defaults, $all);
        $merged['bank_accounts'] = $bankAccounts;

        return response()->json([
            'success' => true,
            'data' => $merged,
        ]);
    }

    public function adminSettings(): JsonResponse
    {
        $all = BusinessSetting::pluck('value', 'key')->toArray();
        $bankAccounts = BankAccount::all();
        $defaults = self::getDefaultProfileData();
        $merged = array_merge($defaults, $all);

        return response()->json([
            'success' => true,
            'data' => [
                'settings' => $merged,
                'bank_accounts' => $bankAccounts,
                'defaults' => $defaults,
            ],
        ]);
    }

    public function adminUpdateSettings(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'business_name' => ['nullable', 'string', 'max:255'],
            'owner_name' => ['nullable', 'string', 'max:150'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'business_subtitle' => ['nullable', 'string', 'max:255'],
            'business_type' => ['nullable', 'string', 'max:255'],
            'established_year' => ['nullable', 'string', 'max:50'],
            'sub_village' => ['nullable', 'string', 'max:255'],
            'village' => ['nullable', 'string', 'max:255'],
            'district' => ['nullable', 'string', 'max:255'],
            'regency' => ['nullable', 'string', 'max:255'],
            'province' => ['nullable', 'string', 'max:255'],
            'management_type' => ['nullable', 'string', 'max:255'],
            'whatsapp_number' => ['nullable', 'string', 'max:50'],
            'home_address' => ['nullable', 'string'],
            'farm_location' => ['nullable', 'string'],
            'shipping_notes' => ['nullable', 'string'],
            'gmaps_url' => ['nullable', 'string'],
            'about_story' => ['nullable', 'string'],
            'origin_story' => ['nullable', 'string'],
            'development_story' => ['nullable', 'string'],
            'vision' => ['nullable', 'string'],
            'missions' => ['nullable', 'string'],
            'order_template' => ['nullable', 'string'],
            'hero_badge' => ['nullable', 'string', 'max:255'],
            'hero_title' => ['nullable', 'string', 'max:500'],
            'hero_subtitle' => ['nullable', 'string'],
            'hero_image_url' => ['nullable', 'string', 'max:1000'],
            'hero_cta_text' => ['nullable', 'string', 'max:100'],
            'hero_cta_secondary_text' => ['nullable', 'string', 'max:100'],
            'hero_preset_1' => ['nullable', 'string', 'max:1000'],
            'hero_preset_2' => ['nullable', 'string', 'max:1000'],
            'hero_preset_3' => ['nullable', 'string', 'max:1000'],
            'hero_preset_4' => ['nullable', 'string', 'max:1000'],
            'profile_farm_image' => ['nullable', 'string', 'max:1000'],
            'profile_owner_image' => ['nullable', 'string', 'max:1000'],
            'wa_msg_general' => ['nullable', 'string', 'max:500'],
            'wa_msg_hero' => ['nullable', 'string', 'max:500'],
            'wa_msg_location' => ['nullable', 'string', 'max:500'],
            'wa_msg_guide' => ['nullable', 'string', 'max:500'],
            'wa_msg_payment' => ['nullable', 'string', 'max:500'],
            'facebook_url' => ['nullable', 'string', 'max:500'],
            'tiktok_url' => ['nullable', 'string', 'max:500'],
        ]);

        foreach ($validated as $key => $val) {
            if ($val !== null) {
                BusinessSetting::set($key, $val);
                if ($key === 'whatsapp_number') {
                    $clean = preg_replace('/[^0-9]/', '', $val);
                    if (str_starts_with($clean, '0')) {
                        $clean = '62' . substr($clean, 1);
                    }
                    BusinessSetting::set('whatsapp_number_clean', $clean);
                }
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Pengaturan profil usaha berhasil disimpan.',
        ]);
    }

    /**
     * Upload hero image from user's device directly to local public storage
     */
    public function uploadHeroImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'file', 'image', 'mimes:jpeg,png,jpg,webp', 'max:5120'], // Max 5MB
        ]);

        $file = $request->file('image');
        $fileName = 'hero_' . time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();

        Storage::disk('public')->makeDirectory('hero');
        $path = $file->storeAs('hero', $fileName, 'public');

        $publicUrl = '/storage/' . $path;

        return response()->json([
            'success' => true,
            'message' => 'Foto hero berhasil diunggah dari perangkat.',
            'url' => $publicUrl,
            'path' => $publicUrl,
        ]);
    }
}
