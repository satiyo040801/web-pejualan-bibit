<?php

namespace Database\Seeders;

use App\Models\PlantingGuide;
use App\Models\Product;
use Illuminate\Database\Seeder;

class PlantingGuideSeeder extends Seeder
{
    public function run(): void
    {
        $guidesData = [
            // 1. DURIAN
            'durian' => [
                'planting' => [
                    ['Pilih Bibit Berkualitas', 'Pilih bibit durian hasil okulasi atau sambung pucuk yang sehat, batang kokoh, dan daunnya hijau segar tidak terserang hama/penyakit.'],
                    ['Persiapan Lahan Terbuka', 'Siapkan lahan terbuka yang mendapatkan sinar matahari penuh dan tidak mudah tergenang air saat musim hujan.'],
                    ['Pembuatan Lubang Tanam', 'Buat lubang tanam sekitar 60 × 60 × 60 cm pada tanah gembur. Pada tanah padat, ukuran dapat diperbesar menjadi 100 × 100 × 100 cm.'],
                    ['Persiapan Media Tanam', 'Campurkan tanah galian bagian atas dengan pupuk kandang atau kompos yang sudah matang secara merata.'],
                    ['Peram Lubang Tanam', 'Diamkan lubang tanam yang telah diberi pupuk organik selama 1–2 minggu sebelum bibit dimasukkan.'],
                    ['Pelepasan Polybag Hati-Hati', 'Lepaskan polybag dengan hati-hati menggunakan pisau atau gunting agar gumpalan tanah dan perakaran bibit tidak pecah/rusak.'],
                    ['Penanaman Bibit', 'Masukkan bibit ke tengah lubang dalam posisi tegak lurus, kemudian tutup menggunakan tanah campuran dan padatkan perlahan di sekelilingnya.'],
                    ['Pemasangan Ajir & Penyiraman', 'Pasang ajir bambu sebagai penyangga batang agar tidak goyah tertiup angin, kemudian siram secukupnya sampai tanah lembap.'],
                    ['Pengaturan Jarak Tanam', 'Gunakan jarak tanam ideal 10 × 10 meter untuk memberikan ruang perkembangan tajuk dahan yang luas.'],
                ],
                'maintenance' => [
                    ['Penyiraman Rutin', 'Lakukan penyiraman secara teratur 1–2 kali sehari, terutama saat tanaman masih muda dan pada musim kemarau. Hindari air menggenang.'],
                    ['Penyiangan Gulma', 'Bersihkan rumput liar dan gulma di area piringan pohon (radius 1–1.5 meter) agar nutrisi pupuk terserap maksimal.'],
                    ['Pemangkasan Bentuk & Sanitasi', 'Buang cabang kering, cabang sakit, dan tunas air yang tumbuh ke arah dalam agar sirkulasi udara dan cahaya matahari optimal.'],
                    ['Pengendalian Hama & Penyakit', 'Periksa batang, daun, dan calon buah secara berkala dari serangan penggerek batang, kutu putih, dan jamur upas.'],
                    ['Pemeliharaan Drainase', 'Pastikan sistem drainase kebun berfungsi baik agar tidak ada genangan air di sekitar pangkal akar yang memicu busuk akar (Phytophthora).'],
                    ['Penyangga Tanaman Muda', 'Periksa ikatan ajir bambu secara berkala, jangan terlalu kencang agar tidak melukai kulit batang saat batang membesar.'],
                ],
            ],

            // 2. ALPUKAT
            'alpukat' => [
                'planting' => [
                    ['Pemilihan Bibit Sambung Pucuk', 'Pilih bibit hasil sambung pucuk atau okulasi yang sehat, daun rimbun, dan titik sambungan telah menyatu sempurna.'],
                    ['Lokasi Sinar Matahari Cukup', 'Siapkan lahan yang mendapatkan penyinaran matahari penuh minimal 6–8 jam per hari.'],
                    ['Pembuatan Lubang Tanam', 'Buat lubang tanam dengan ukuran sekitar 60 × 60 × 60 cm atau disesuaikan dengan kondisi kegemburan tanah.'],
                    ['Pemberian Pupuk Dasar', 'Campurkan tanah galian bagian atas dengan pupuk kandang matang atau kompos berkualitas.'],
                    ['Istirahatkan Lubang Tanam', 'Diamkan lubang tanam sekitar 1–2 minggu agar gas beracun tanah hilang dan mikroba baik berkembang.'],
                    ['Buka Polybag Perlahan', 'Gunting atau sobek polybag secara hati-hati tanpa memecah perakaran bibit.'],
                    ['Tanam Bibit Tegak', 'Masukkan bibit ke lubang tanam hingga leher akar sejajar permukaan tanah, lalu timbun kembali dengan tanah galian.'],
                    ['Pasang Ajir Penyangga', 'Pasang ajir bambu di samping batang bibit jika batang belum cukup kokoh menahan angin.'],
                    ['Penyiraman Pertama', 'Siram tanaman segera setelah selesai ditanam hingga media tanah basah merata.'],
                ],
                'maintenance' => [
                    ['Penyiraman Teratur', 'Lakukan penyiraman rutin terutama ketika tanaman masih muda dan selama musim kemarau, jaga tanah tetap lembap namun tidak becek.'],
                    ['Penyiangan Area Piringan', 'Bersihkan gulma dan rumput liar di sekitar pohon secara rutin.'],
                    ['Pemangkasan Tajuk & Tunas Air', 'Potong cabang yang kering, rusak, tumpang tindih, dan tunas air agar bentuk tajuk kanopi membulat seimbang.'],
                    ['Pemberian Mulsa Organik', 'Gunakan jerami padi atau rumput kering di sekeliling pangkal batang untuk menjaga kelembapan tanah dan menekan gulma.'],
                    ['Pengendalian Hama & Penyakit', 'Periksa daun, pucuk muda, dan batang secara rutin dari serangan ulat daun, kutu kebul, dan antraknosa.'],
                    ['Manajemen Penyerbukan', 'Tanam beberapa varietas dengan tipe pembungaan berbeda (tipe A dan B) untuk memaksimalkan keberhasilan penyerbukan silang dan produksi buah.'],
                ],
            ],

            // 3. KOPI ARABIKA
            'kopi-arabika' => [
                'planting' => [
                    ['Seleksi Biji Kopi Matang', 'Pilih biji kopi yang berasal dari buah petik merah matang sempurna dan bebas dari hama penggerek buah.'],
                    ['Penyemaian Biji', 'Kupas kulit buah, cuci lendir biji, dan semai pada bedengan pasir gembur dengan jarak teratur.'],
                    ['Perawatan Masa Perkambangan', 'Jaga kelembapan media semai dengan penyiraman kabut sampai biji berkecambah (fase serdadu).'],
                    ['Pemindahan ke Polybag', 'Setelah memiliki sepasang daun, pindahkan bibit ke polybag berisi campuran tanah, kompos, dan pasir (2:1:1).'],
                    ['Penempatan di Bawah Naungan', 'Letakkan bibit muda di tempat beratap paranet (50–60% naungan) agar tidak layu terkena terik matahari langsung.'],
                    ['Penguatan Bibit di Pembibitan', 'Rawat bibit selama 6–8 bulan hingga memiliki 4–6 pasang daun dan batang kokoh siap pindah kebun.'],
                    ['Pembuatan Lubang di Kebun', 'Siapkan lubang tanam 50 × 50 × 50 cm dan campurkan tanah dengan pupuk organik matang.'],
                    ['Penanaman di Kebun', 'Tanam bibit dengan hati-hati, posisikan tegak, timbun tanah, dan siram secukupnya.'],
                    ['Penggunaan Pohon Peneduh', 'Tanam pohon peneduh tetap (seperti lamtoro atau sengon) di sela tanaman kopi untuk menjaga iklim mikro optimal.'],
                ],
                'maintenance' => [
                    ['Penyiraman & Kelembapan', 'Jaga kelembapan tanah di sekitar tanaman, khususnya pada fase bibit muda dan awal penanaman.'],
                    ['Pengaturan Pohon Naungan', 'Pangkas cabang pohon peneduh secara berkala agar intensitas sinar matahari yang masuk berkisar 50–70%.'],
                    ['Penyiangan Gulma', 'Bersihkan gulma di sekitar piringan tanaman secara rutin agar tidak bersaing menyerap hara.'],
                    ['Pemangkasan Bentuk & Wiwil', 'Pangkas cabang yang kering, terserang penyakit, serta buang tunas air (wiwil) yang tidak produktif.'],
                    ['Jadwal Pemupukan Rutin', 'Lakukan pemupukan dua kali setahun, yaitu pada awal musim hujan dan menjelang akhir musim hujan.'],
                    ['Pengendalian Hama & Karat Daun', 'Amati daun dan buah kopi secara berkala untuk mencegah hama PBKo (Penggerek Buah Kopi) dan penyakit karat daun (Hemileia vastatrix).'],
                ],
            ],

            // 4. KELENGKENG
            'kelengkeng' => [
                'planting' => [
                    ['Pemilihan Bibit Cangkok/Sambung', 'Pilih bibit hasil cangkok atau sambung pucuk yang sehat, berdaun tua segar, dan perakaran telah matang.'],
                    ['Pemilihan Lokasi Tanam', 'Siapkan lahan yang mendapatkan penyinaran matahari penuh sepanjang hari.'],
                    ['Pembuatan Lubang Tanam', 'Buat lubang tanam sekitar 60 × 60 × 60 cm.'],
                    ['Pemberian Pupuk Kandang Matang', 'Campurkan tanah galian dengan pupuk kandang matang atau kompos secara merata.'],
                    ['Istirahatkan Lubang Tanam', 'Diamkan lubang tanam 1–2 minggu sebelum bibit dimasukkan.'],
                    ['Pelepasan Polybag Tanpa Merusak Akar', 'Buka polybag dengan hati-hati agar gumpalan tanah akar tidak pecah.'],
                    ['Penanaman Bibit', 'Letakkan bibit tegak lurus di tengah lubang, tutup dengan tanah campuran, dan padatkan perlahan.'],
                    ['Penyiraman Langsung', 'Siram tanaman sampai tanah jenuh basah agar kontak akar dan tanah baru menyatu.'],
                    ['Pengaturan Jarak Tanam', 'Terapkan jarak tanam ideal sekitar 6 × 6 meter untuk pertumbuhan tajuk optimal.'],
                ],
                'maintenance' => [
                    ['Penyiraman Teratur', 'Lakukan penyiraman teratur, terutama saat tanaman masih muda dan pada masa awal pembungaan/pembentukan buah.'],
                    ['Penyiangan Piringan', 'Bersihkan rumput liar dan gulma di bawah kanopi tanaman.'],
                    ['Pemangkasan Tajuk Sejak Dini', 'Bentuk percabangan tajuk (pola 1-3-9) sejak tanaman muda agar kanopi melebar dan produktif.'],
                    ['Pemupukan Berkala Sesuai Fase', 'Berikan pupuk organik dan tambahan unsur fosfor & kalium saat memasuki fase menjelang berbunga.'],
                    ['Pengendalian Hama Penggerek & Kelelawar', 'Periksa malai bunga dan buah dari serangan kutu dompolan, ulat buah, serta pasang jaring pengaman dari kelelawar saat buah matang.'],
                    ['Pengaturan Cabang Rimbun', 'Buang cabang yang tumbuh ke arah dalam atau saling bertumpuk agar semua daun tersinari matahari.'],
                ],
            ],

            // 5. JAMBU KRISTAL
            'jambu-kristal' => [
                'planting' => [
                    ['Pemilihan Bibit Okulasi/Cangkok', 'Pilih bibit jambu kristal hasil cangkok atau okulasi yang sehat, bebas penyakit, dan aktif bertunas.'],
                    ['Lokasi Sinar Matahari Penuh', 'Siapkan lahan atau pekarangan yang terkena sinar matahari cukup sepanjang hari.'],
                    ['Pembuatan Lubang Tanam', 'Buat lubang tanam berukuran sekitar 50 × 50 × 50 cm.'],
                    ['Pemberian Pupuk Dasar', 'Campurkan tanah galian dengan pupuk kandang yang sudah matang dan terfermentasi sempurna.'],
                    ['Diamkan Lubang Tanam', 'Biarkan lubang terbuka terkena matahari selama 1–2 minggu sebelum penanaman.'],
                    ['Buka Polybag Hati-Hati', 'Lepaskan polybag secara hati-hati agar perakaran tidak terganggu.'],
                    ['Tanam Bibit di Lubang', 'Posisikan bibit di tengah lubang, timbun kembali dengan tanah galian, dan padatkan ringan.'],
                    ['Penyiraman Selesai Tanam', 'Siram bibit sampai tanah basah merata untuk menghindari stres pasca tanam.'],
                    ['Pemasangan Ajir Bambu', 'Pasang ajir bambu dan ikat longgar apabila batang bibit masih lentur.'],
                ],
                'maintenance' => [
                    ['Penyiraman Cukup Air', 'Siram tanaman secara teratur 1–2 hari sekali, terutama pada musim kemarau dan fase pembesaran buah.'],
                    ['Penyiangan Gulma', 'Bersihkan gulma dan rumput di piringan pohon secara berkala.'],
                    ['Pemangkasan Pucuk Ranting', 'Pangkas pucuk ranting secara rutin untuk merangsang tumbuhnya tunas-tunas baru yang membawa bakal bunga.'],
                    ['Pembungkusan Buah (Brongsong)', 'Bungkus calon buah saat seukuran bola pingpong menggunakan plastik dan pembungkus busa (styrofoam net) untuk mencegah lalat buah.'],
                    ['Penjarangan Buah', 'Sisakan 1–2 buah terbaik per dompolan cabang agar ukuran buah dapat tumbuh besar dan manis maksimal.'],
                    ['Pemeriksaan Hama Daun & Lalat Buah', 'Pantau rutin kutu putih pada balik daun dan pasang perangkap lalat buah (metil eugenol) di area kebun.'],
                ],
            ],

            // 6. KELAPA HYBRID UNGGULAN
            'kelapa-hybrid-unggulan' => [
                'planting' => [
                    ['Pemilihan Bibit Kelapa Sehat', 'Pilih bibit kelapa hybrid bersertifikat dengan daun hijau segar 3–5 helai, batang kokoh, dan bebas hama kumbang.'],
                    ['Lahan Terbuka Bebas Naungan', 'Siapkan lahan terbuka yang menerima sinar matahari penuh tanpa terhalang pohon besar lain.'],
                    ['Pastikan Drainase Lancar', 'Pastikan lahan memiliki drainase yang baik dan tidak menjadi kubangan air saat hujan lebat.'],
                    ['Pembuatan Lubang Tanam', 'Buat lubang tanam berukuran sekitar 60 × 60 × 60 cm.'],
                    ['Campuran Pupuk Organik', 'Campurkan tanah galian dengan pupuk kandang matang atau kompos berkualitas tinggi.'],
                    ['Peram Lubang Tanam', 'Diamkan lubang tanam 1–2 minggu sebelum penanaman bibit.'],
                    ['Penanaman Bibit Tegak', 'Letakkan bibit kelapa ke dalam lubang tanam dengan posisi tegak lurus, batok kelapa tertutup rata dengan permukaan tanah.'],
                    ['Tutup dan Padatkan Tanah', 'Tutup lubang menggunakan campuran tanah galian dan padatkan tanah di sekeliling pangkal bibit.'],
                    ['Penyiraman Pasca Tanam', 'Siram bibit setelah ditanam dan atur jarak tanam ideal 8 × 8 meter atau 8.5 × 8.5 meter segitiga.'],
                ],
                'maintenance' => [
                    ['Penyiraman Bibit Muda', 'Siram tanaman secara teratur pada 1–2 tahun pertama masa tanam, khususnya selama musim kemarau.'],
                    ['Penyiangan Piringan Pohon', 'Bersihkan rumput dan semak liar di piringan pohon dalam radius 1.5–2 meter.'],
                    ['Pemupukan Berimbang Umur', 'Berikan pupuk organik dan anorganik (Urea, NPK, KCl, Boraks) sesuai dosis umur tanaman.'],
                    ['Penggemburan Tanah Hati-Hati', 'Gemburkan tanah di luar piringan akar secara hati-hati agar akar serabut tidak putus.'],
                    ['Pengendalian Hama Kumbang Badak', 'Periksa pucuk daun muda dari serangan hama kumbang badak (Oryctes rhinoceros) dan kumbang sagu.'],
                    ['Perawatan Saluran Drainase', 'Jaga saluran drainase tetap bersih agar tidak ada genangan air di sekitar pangkal batang kelapa.'],
                ],
            ],
        ];

        foreach ($guidesData as $slug => $data) {
            $product = Product::where('slug', $slug)->first();
            if (!$product) {
                // Try fuzzy match
                $product = Product::where('slug', 'like', "%{$slug}%")
                    ->orWhere('name', 'like', "%{$slug}%")
                    ->first();
            }

            if ($product) {
                // Delete existing guides for this product
                PlantingGuide::where('product_id', $product->id)->delete();

                // Insert planting steps
                if (isset($data['planting'])) {
                    foreach ($data['planting'] as $idx => $step) {
                        PlantingGuide::create([
                            'product_id' => $product->id,
                            'type' => 'planting',
                            'step_number' => $idx + 1,
                            'title' => $step[0],
                            'description' => $step[1],
                        ]);
                    }
                }

                // Insert maintenance steps
                if (isset($data['maintenance'])) {
                    foreach ($data['maintenance'] as $idx => $step) {
                        PlantingGuide::create([
                            'product_id' => $product->id,
                            'type' => 'maintenance',
                            'step_number' => $idx + 1,
                            'title' => $step[0],
                            'description' => $step[1],
                        ]);
                    }
                }
            }
        }
    }
}
