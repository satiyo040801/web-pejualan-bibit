<?php

namespace Database\Seeders;

use App\Models\BankAccount;
use App\Models\BusinessSetting;
use App\Models\Category;
use App\Models\PlantingGuide;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariety;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Admin User
        $admin = User::updateOrCreate(
            ['email' => 'admin@rumahbibit.com'],
            [
                'name' => 'Pak Zainuri',
                'username' => 'zainuri',
                'phone' => '087763018810',
                'role' => 'admin',
                'avatar' => '/images/avatar-zainuri.png',
                'password' => Hash::make('password123'),
            ]
        );

        // 2. Categories
        $catBibit = Category::updateOrCreate(
            ['slug' => 'bibit'],
            ['name' => 'Bibit', 'description' => 'Bibit tanaman buah dan perkebunan berkualitas tinggi']
        );

        $catHasilKebun = Category::updateOrCreate(
            ['slug' => 'hasil-kebun'],
            ['name' => 'Hasil kebun', 'description' => 'Hasil bumi dan panen dari kebun Pengadangan']
        );

        // 3. Products
        $productsData = [
            [
                'name' => 'Kelapa Hybrid',
                'category_id' => $catBibit->id,
                'price_min' => 45000,
                'price_max' => 45000,
                'base_price' => 45000,
                'stock' => 50,
                'plant_size' => 'Sedang (50-70 cm)',
                'description' => 'Bibit kelapa hybrid cepat berbuah dalam waktu 3-4 tahun. Batang pendek memudahkan saat panen. Sangat cocok ditanam di pekarangan maupun perkebunan luas.',
                'is_active' => true,
                'is_featured' => true,
                'varieties' => ['Kelapa Entog', 'Kelapa Genjah'],
                'images' => ['/images/products/kelapa-hybrid.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Siapkan Lubang Tanam', 'Gali lubang tanam berukuran 50x50x50 cm, campurkan tanah galian dengan pupuk kandang matang.'],
                        ['Langkah 2: Buka Polybag', 'Buka polybag perlahan agar media tanah tidak pecah dan akar tidak rusak.'],
                        ['Langkah 3: Tanam & Padatkan', 'Masukkan bibit kelapa tegak lurus ke tengah lubang tanam, timbun dengan tanah campuran hingga pangkal batang.'],
                        ['Langkah 4: Penyiraman Awal', 'Siram secukupnya dengan air bersih pada pagi atau sore hari. Beri mulsa jerami untuk menjaga kelembapan.'],
                    ],
                    'maintenance' => [
                        ['Penyiraman Rutin', 'Lakukan penyiraman 1-2 kali sehari saat musim kemarau.'],
                        ['Pemupukan Berkala', 'Beri pupuk NPK setiap 3-4 bulan sekali untuk mempercepat pertumbuhan vegetatif.'],
                        ['Pengendalian Hama', 'Periksa daun dari serangan kumbang badak dan ulat daun secara berkala.'],
                    ]
                ]
            ],
            [
                'name' => 'Jambu Kristal',
                'category_id' => $catBibit->id,
                'price_min' => 100000,
                'price_max' => 150000,
                'base_price' => 100000,
                'stock' => 100,
                'plant_size' => 'Sedang (60-80 cm)',
                'description' => 'Bibit jambu kristal okulasi cepat berbuah dan hampir tanpa biji. Daging buah renyah manis seperti apel. Bisa ditanam di pot (tabulampot) maupun di tanah langsung.',
                'is_active' => true,
                'is_featured' => true,
                'varieties' => ['Kristal Putih', 'Kristal Merah'],
                'images' => ['/images/products/jambu-kristal.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Pembuatan Lubang', 'Buat lubang tanam 40x40x40 cm dengan campuran tanah, kompos, dan sekam bakar.'],
                        ['Langkah 2: Penanaman', 'Lepaskan polybag dengan hati-hati lalu posisikan bibit di tengah lubang.'],
                        ['Langkah 3: Pemadatan & Pemasangan Ajir', 'Tutup dengan tanah halus lalu pasang ajir bambu agar tanaman tidak roboh tertiup angin.'],
                        ['Langkah 4: Penyiraman', 'Siram hingga tanah lembap merata.'],
                    ],
                    'maintenance' => [
                        ['Pemangkasan Bentuk', 'Pangkas cabang yang terlalu rimbun agar sinar matahari merata dan merangsang bunga.'],
                        ['Pembungkusan Buah', 'Bungkus calon buah jambu dengan plastik bening agar terhindar dari lalat buah.'],
                    ]
                ]
            ],
            [
                'name' => 'Durian',
                'category_id' => $catBibit->id,
                'price_min' => 50000,
                'price_max' => 300000,
                'base_price' => 50000,
                'stock' => 110,
                'plant_size' => 'Sedang (70-100 cm)',
                'description' => 'Bibit durian unggul hasil sambung pucuk dari pohon induk produktif. Tersedia berbagai varietas pilihan yang cepat berbuah dan memiliki daging buah tebal serta aroma harum.',
                'is_active' => true,
                'is_featured' => true,
                'varieties' => ['Musangking', 'Montong', 'Kane', 'Durian Hitam', 'Bawor'],
                'images' => ['/images/products/durian.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Lubang Tanam Sempurna', 'Buat lubang tanam 60x60x60 cm. Biarkan terkena sinar matahari selama 3-5 hari sebelum ditanami.'],
                        ['Langkah 2: Campuran Media Tanam', 'Campur tanah galian dengan pupuk kandang matang dan dolomit untuk menetralkan pH tanah.'],
                        ['Langkah 3: Tanam Bibit', 'Buka polybag, masukkan bibit durian tanpa merusak perakarannya. Timbun dan buat gundukan kecil di sekitarnya.'],
                        ['Langkah 4: Naungan Sementara', 'Beri naungan pelepah kelapa atau paranet selama 2 minggu pertama agar tidak stres terpapar matahari langsung.'],
                    ],
                    'maintenance' => [
                        ['Penyiraman Teratur', 'Siram secara teratur 1 kali sehari, hindari genangan air yang dapat memicu jamur akar.'],
                        ['Pemupukan Berimbang', 'Berikan pupuk organik dan NPK bertahap sesuai usia tanaman.'],
                        ['Pembersihan Gulma', 'Bersihkan piringan pohon dari rumput liar agar nutrisi terserap optimal.'],
                    ]
                ]
            ],
            [
                'name' => 'Alpukat',
                'category_id' => $catBibit->id,
                'price_min' => 15000,
                'price_max' => 60000,
                'base_price' => 15000,
                'stock' => 60,
                'plant_size' => 'Sedang (50-80 cm)',
                'description' => 'Bibit alpukat berkualitas dengan daging pulen, tidak berserat, dan gurih. Cocok ditanam di dataran rendah maupun tinggi. Pertumbuhan cepat dan tahan penyakit.',
                'is_active' => true,
                'is_featured' => true,
                'varieties' => ['Aligator', 'Miki', 'Kendil', 'Hass'],
                'images' => ['/images/products/alpukat.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Persiapan Lahan', 'Gali lubang tanam 50x50x50 cm pada tempat yang mendapat sinar matahari penuh.'],
                        ['Langkah 2: Pemberian Pupuk Dasar', 'Beri pupuk kompos dan sekam di dasar lubang tanam.'],
                        ['Langkah 3: Penanaman', 'Masukkan bibit dan ratakan tanah di sekitarnya.'],
                        ['Langkah 4: Penyiraman Awal', 'Siram tanaman sampai tanah jenuh air.'],
                    ],
                    'maintenance' => [
                        ['Pemupukan Organik', 'Berikan pupuk kandang setiap 4-6 bulan sekali.'],
                        ['Penyiraman Berkala', 'Jaga kelembapan tanah, terutama saat fase berbunga.'],
                    ]
                ]
            ],
            [
                'name' => 'Kopi Arabika',
                'category_id' => $catBibit->id,
                'price_min' => 5000,
                'price_max' => 8000,
                'base_price' => 5000,
                'stock' => 2000,
                'plant_size' => 'Kecil - Sedang (30-50 cm)',
                'description' => 'Bibit kopi arabika unggulan lereng Gunung Rinjani Lombok Timur. Menghasilkan cita rasa kopi yang khas, beraroma harum, dan berproduksi tinggi. Cocok untuk perkebunan dataran tinggi.',
                'is_active' => true,
                'is_featured' => true,
                'varieties' => ['Sigararutang', 'Kartika', 'Typica'],
                'images' => ['/images/products/kopi-arabika.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Siapkan Lubang Tanam', 'Buat lubang tanam dengan jarak tanam 2x2 meter atau 2.5x2.5 meter.'],
                        ['Langkah 2: Tanam Pohon Peneduh', 'Pastikan ada pohon naungan ringan seperti lamtoro atau pisang.'],
                        ['Langkah 3: Masukkan Bibit Kopi', 'Buka polybag dan masukkan bibit tegak lurus ke dalam lubang tanam.'],
                        ['Langkah 4: Padatkan Tanah', 'Padatkan tanah di sekeliling bibit dan siram secukupnya.'],
                    ],
                    'maintenance' => [
                        ['Pemangkasan Wiwilan', 'Buang tunas air (wiwilan) yang tidak produktif.'],
                        ['Pemberian Pupuk', 'Beri pupuk urea/NPK dan pupuk organik secara teratur dua kali setahun.'],
                    ]
                ]
            ],
            [
                'name' => 'Kelengkeng',
                'category_id' => $catBibit->id,
                'price_min' => 100000,
                'price_max' => 100000,
                'base_price' => 100000,
                'stock' => 50,
                'plant_size' => 'Sedang (70-90 cm)',
                'description' => 'Bibit kelengkeng dataran rendah cepat berbuah lebat dengan daging buah tebal, renyah, dan manis segar. Sangat adaptif dan bisa berbuah di luar musim.',
                'is_active' => true,
                'is_featured' => true,
                'varieties' => ['New Kristal (Kateki)', 'Itoh', 'Diamond River'],
                'images' => ['/images/products/kelengkeng.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Pembuatan Lubang Tanam', 'Gali lubang tanam 60x60x50 cm dan campurkan tanah dengan pupuk organik.'],
                        ['Langkah 2: Tanam Bibit Kelengkeng', 'Tanam bibit tepat di tengah lubang, padatkan sedikit di pangkal.'],
                        ['Langkah 3: Pasang Penopang', 'Pasang tiang bambu penopang agar tidak goyang saat disiram.'],
                        ['Langkah 4: Siram Secara Merata', 'Siram secukupnya pada pagi hari.'],
                    ],
                    'maintenance' => [
                        ['Booster Pembuahan', 'Untuk jenis New Kristal, gunakan potassium chlorate (booster) saat tanaman siap berbuah.'],
                        ['Sanitasi Kebun', 'Pangkas dahan kering dan sirkulasi udara kebun terjaga.'],
                    ]
                ]
            ],
            [
                'name' => 'Biji Kopi',
                'category_id' => $catHasilKebun->id,
                'price_min' => 35000,
                'price_max' => 50000,
                'base_price' => 35000,
                'stock' => 200,
                'plant_size' => 'Per Kilogram',
                'description' => 'Biji kopi mentah (green bean) dan petik merah dari kebun Pengadangan lereng Rinjani. Diproses secara alami untuk menjaga cita rasa otentik.',
                'is_active' => true,
                'is_featured' => false,
                'varieties' => ['Green Bean', 'Roasted Bean'],
                'images' => ['/images/products/biji-kopi.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Penyemaian Biji', 'Rendam biji kopi selama 24 jam sebelum disemai pada bedengan berpasir halus.'],
                        ['Langkah 2: Pindah ke Polybag', 'Setelah bertunas fase kepelan (stadium serdadu), pindahkan ke polybag.'],
                    ],
                    'maintenance' => [
                        ['Penyimpanan Biji Kopi', 'Simpan di tempat kering dan sejuk dengan kelembapan 10-12% agar kualitas tetap terjaga.'],
                    ]
                ]
            ],
            [
                'name' => 'Kemiri',
                'category_id' => $catHasilKebun->id,
                'price_min' => 25000,
                'price_max' => 30000,
                'base_price' => 25000,
                'stock' => 150,
                'plant_size' => 'Per Kilogram',
                'description' => 'Kemiri kupas dan gelondong kualitas super dari kebun lokal Pengadangan. Cocok untuk bumbu dapur, minyak kemiri rambut, dan industri olahan.',
                'is_active' => true,
                'is_featured' => false,
                'varieties' => ['Kemiri Kupas Utuh', 'Kemiri Pecah'],
                'images' => ['/images/products/kemiri.jpg'],
                'guides' => [
                    'planting' => [
                        ['Langkah 1: Penyiapan Benih', 'Pecahkan kulit keras kemiri secara hati-hati sebelum disemai agar cepat berkecambah.'],
                    ],
                    'maintenance' => [
                        ['Penjemuran', 'Jemur kemiri secara teratur untuk mencegah jamur.'],
                    ]
                ]
            ],
        ];

        foreach ($productsData as $data) {
            $product = Product::updateOrCreate(
                ['slug' => Str::slug($data['name'])],
                [
                    'category_id' => $data['category_id'],
                    'name' => $data['name'],
                    'price_min' => $data['price_min'],
                    'price_max' => $data['price_max'],
                    'base_price' => $data['base_price'],
                    'stock' => $data['stock'],
                    'plant_size' => $data['plant_size'],
                    'description' => $data['description'],
                    'is_active' => $data['is_active'],
                    'is_featured' => $data['is_featured'],
                ]
            );

            // Images
            foreach ($data['images'] as $idx => $img) {
                ProductImage::updateOrCreate(
                    ['product_id' => $product->id, 'image_path' => $img],
                    ['is_primary' => $idx === 0, 'sort_order' => $idx]
                );
            }

            // Varieties
            foreach ($data['varieties'] as $vName) {
                ProductVariety::updateOrCreate(
                    ['product_id' => $product->id, 'name' => $vName],
                    ['additional_price' => 0, 'stock' => intval($data['stock'] / count($data['varieties']))]
                );
            }

            // Guides
            if (isset($data['guides']['planting'])) {
                foreach ($data['guides']['planting'] as $idx => $g) {
                    PlantingGuide::updateOrCreate(
                        ['product_id' => $product->id, 'type' => 'planting', 'step_number' => $idx + 1],
                        ['title' => $g[0], 'description' => $g[1]]
                    );
                }
            }
            if (isset($data['guides']['maintenance'])) {
                foreach ($data['guides']['maintenance'] as $idx => $g) {
                    PlantingGuide::updateOrCreate(
                        ['product_id' => $product->id, 'type' => 'maintenance', 'step_number' => $idx + 1],
                        ['title' => $g[0], 'description' => $g[1]]
                    );
                }
            }
        }

        // 4. Bank Accounts
        $bankAccounts = [
            ['bank_name' => 'Bank BRI', 'account_number' => '4712-01-018293-53-4', 'account_holder' => 'Zainuri'],
            ['bank_name' => 'Bank BCA', 'account_number' => '0561-928-112', 'account_holder' => 'Zainuri'],
            ['bank_name' => 'Bank Mandiri', 'account_number' => '161-00-0982341-2', 'account_holder' => 'Zainuri'],
        ];

        foreach ($bankAccounts as $acc) {
            BankAccount::updateOrCreate(
                ['account_number' => $acc['account_number']],
                [
                    'bank_name' => $acc['bank_name'],
                    'account_holder' => $acc['account_holder'],
                    'is_active' => true,
                ]
            );
        }

        // 5. Business Settings
        $settings = [
            'business_name' => 'Rumah Bibit',
            'owner_name' => 'Pak Zainuri',
            'tagline' => 'Menanam Hari Ini, Menua Esok Hari',
            'whatsapp_number' => '087763018810',
            'whatsapp_number_clean' => '6287763018810',
            'home_address' => 'Kwang Sawi, rumah Pak Kadus, Desa Pengadangan',
            'farm_location' => 'Gubuk Jero, Desa Pengadangan, Lombok Timur, NTB',
            'shipping_notes' => 'Pengiriman keluar desa sesuai kesepakatan penjual dan pembeli.',
            'gmaps_url' => 'https://maps.google.com/?q=Pengadangan+Lombok+Timur',
            'about_story' => 'Kebun pembibitan Desa Pengadangan dikelola langsung oleh Pak Zainuri di Lombok Timur. Kami menyiapkan aneka bibit buah unggul dan kopi berkualitas, serta menjual biji kopi dan kemiri petik pilihan dari kebun sendiri. Bibit kami dirawat dengan pemupukan organik dan teknik okulasi/sambung pucuk terbaik.',
            'logo_url' => '/images/logo-rumah-bibit.png',
            'icon_url' => '/images/logo-umkm.jpg',
            'order_template' => "Halo Pak Zainuri, saya mau pesan bibit:\n{items}\n\nNama: {customer_name}\nNomor WhatsApp: {customer_phone}\nCara terima: {delivery_method}\nAlamat: {delivery_address}\nCatatan: {notes}\n\nNomor Pesanan: {order_number}\nMohon info stok dan harganya. Terima kasih.",
        ];

        foreach ($settings as $key => $val) {
            BusinessSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $val, 'group' => 'general']
            );
        }
    }
}
