/**
 * Data Resmi Panduan Penanaman, Perawatan, dan Pemupukan Tanaman
 * Sesuai Dokumen "panduan dan perawatan.md" Rumah Bibit Pengadangan
 */

export const PLANTING_GUIDES_DATA = {
  durian: {
    slug: 'durian',
    name: 'Durian',
    latinName: 'Durio zibethinus',
    category: 'Tanaman Buah Tahunan',
    icon: '🍈',
    summary: 'Durian merupakan tanaman buah tahunan berjuluk Raja Buah yang membutuhkan tanah subur gembur, sinar matahari cukup, dan sistem drainase yang baik tanpa genangan air.',
    varieties: ['Musang King', 'Montong', 'Kane', 'Durian Hitam (Ochee)', 'Bawor'],
    quickFacts: {
      spacing: '10 × 10 meter',
      sunlight: 'Sinar Matahari Penuh (6–8 jam)',
      watering: '1–2 kali sehari (teratur saat muda)',
      harvestTime: 'Tahun ke 4–5 (Bibit Okulasi/Sambung)',
      holeSize: '60 × 60 × 60 cm (hingga 100 cm)',
    },
    plantingSteps: [
      {
        step: 1,
        title: 'Pemilihan Bibit Berkualitas',
        desc: 'Pilih bibit durian hasil okulasi atau sambung pucuk yang sehat, berdaun hijau segar, batang tegak kokoh, dan bebas hama/penyakit.',
      },
      {
        step: 2,
        title: 'Persiapan Lahan Terbuka',
        desc: 'Siapkan lahan terbuka yang menerima sinar matahari cukup dan memiliki kontur yang tidak mudah menjadi kubangan air saat hujan.',
      },
      {
        step: 3,
        title: 'Pembuatan Lubang Tanam',
        desc: 'Gali lubang tanam sekitar 60 × 60 × 60 cm pada tanah gembur. Pada tanah padat/liat, ukuran dapat diperbesar hingga 100 × 100 × 100 cm.',
      },
      {
        step: 4,
        title: 'Pemberian Pupuk Dasar Organik',
        desc: 'Campurkan tanah galian bagian atas (top soil) dengan pupuk kandang matang terfermentasi atau kompos secara merata.',
      },
      {
        step: 5,
        title: 'Peram & Istirahatkan Lubang',
        desc: 'Diamkan lubang tanam yang sudah terisi campuran pupuk organik selama 1–2 minggu agar tanah stabil dan mikroba baik aktif.',
      },
      {
        step: 6,
        title: 'Pelepasan Polybag Tanpa Merusak Akar',
        desc: 'Gunting atau sobek polybag dengan hati-hati. Pastikan gumpalan tanah media akar tidak pecah agar tanaman tidak stres.',
      },
      {
        step: 7,
        title: 'Penanaman Bibit ke Lubang',
        desc: 'Masukkan bibit ke tengah lubang dalam posisi tegak lurus, tutup dengan tanah campuran galian, lalu padatkan tanah di sekelilingnya secara perlahan.',
      },
      {
        step: 8,
        title: 'Pemasangan Ajir & Penyiraman',
        desc: 'Tancapkan ajir bambu di sisi batang dan ikat secara longgar sebagai penyangga angin. Siram secukupnya hingga tanah lembap merata.',
      },
      {
        step: 9,
        title: 'Pengaturan Jarak Tanam Ideal',
        desc: 'Terapkan jarak tanam 10 × 10 meter agar tajuk cabang durian dewasa memiliki ruang bentangan kanopi yang luas dan sirkulasi udara baik.',
      },
    ],
    maintenanceSteps: [
      {
        title: 'Penyiraman Teratur',
        icon: 'Droplets',
        desc: 'Siram secara rutin terutama saat tanaman masih muda dan pada musim kemarau. Pastikan media lembap namun tidak becek tergenang.',
      },
      {
        title: 'Penyiangan Gulma Rutin',
        icon: 'Sparkles',
        desc: 'Bersihkan rumput liar dan gulma di area piringan pohon (radius 1–1.5 meter) agar nutrisi pupuk terserap maksimal oleh akar durian.',
      },
      {
        title: 'Pemangkasan Bentuk & Sanitasi',
        icon: 'Scissors',
        desc: 'Buang cabang kering, ranting yang terserang penyakit, dan tunas air yang tumbuh ke arah dalam agar sirkulasi udara dan cahaya matahari merata.',
      },
      {
        title: 'Pengendalian Hama & Penyakit',
        icon: 'ShieldAlert',
        desc: 'Periksa batang, daun, dan bakal buah secara berkala dari serangan hama penggerek batang, kutu putih, dan cendawan akar (Phytophthora).',
      },
      {
        title: 'Pemeliharaan Saluran Drainase',
        icon: 'Waves',
        desc: 'Pastikan parit drainase di sekeliling kebun lancar agar air hujan tidak menggenangi pangkal batang yang dapat memicu busuk akar.',
      },
      {
        title: 'Penyangga Ajir Tanaman Muda',
        icon: 'Trees',
        desc: 'Gunakan dan periksa ikatan ajir bambu pada tanaman muda agar batang tumbuh kokoh tegak lurus menahan terpaan angin kencang.',
      },
    ],
    fertilizers: [
      { name: 'Pupuk Kandang Matang', role: 'Memperbaiki kesuburan fisik dan biologis tanah' },
      { name: 'Kompos Alami', role: 'Menambah cadangan bahan organik tanah' },
      { name: 'NPK Seimbang', role: 'Membantu pertumbuhan vegetatif tunas dan perangsang buah' },
      { name: 'Dolomit (Kapur Pertanian)', role: 'Memperbaiki keasaman tanah (menaikkan pH) & suplai kalsium' },
      { name: 'SP-36', role: 'Menyediakan unsur fosfor untuk perakaran dan bakal bunga' },
      { name: 'KCl', role: 'Menyediakan kalium untuk kualitas daging dan aroma buah' },
    ],
    dosageSchedule: [
      { age: '0–1 tahun', dosage: 'Pupuk organik 20 kg/pohon, diberikan 3–4 bulan setelah tanam' },
      { age: '1–2 tahun', dosage: 'Pupuk organik 25–30 kg + dolomit 300 gram/pohon' },
      { age: '2–4 tahun', dosage: 'Pupuk organik 40–60 kg + dolomit 450–650 gram/pohon' },
      { age: '5–7 tahun', dosage: 'Pupuk organik 80–100 kg + dolomit 700–1.000 gram + NPK 300–500 gram/pohon' },
    ],
    growthStages: [
      { stage: 'Tahun Pertama', focus: 'Fokus pada pembentukan perakaran yang dalam dan penguatan batang utama.' },
      { stage: 'Tahun Ke-2 s/d Ke-3', focus: 'Pembentukan cabang primer, sekunder, dan kanopi tajuk yang melebar seimbang.' },
      { stage: 'Tahun Ke-4 dan Seterusnya', focus: 'Tanaman hasil okulasi/sambung mulai memasuki masa inisiasi pembungaan dan produksi buah.' },
      { stage: 'Masa Berbunga', focus: 'Jaga kecukupan air dan nutrisi, hindari kekeringan ekstrem, dan perhatikan kehadiran lebah/serangga penyerbuk.' },
      { stage: 'Masa Pembesaran Buah', focus: 'Lakukan seleksi & penjarangan buah agar cabang tidak terbebani berlebihan, sisakan 1–2 buah per dompol terbaik.' },
    ],
    varietyDetails: [
      { name: 'Musang King', desc: 'Daging buah kuning kunyit pekat, rasa manis legit dengan semburat sedikit pahit khas, biji kempes kecil.' },
      { name: 'Montong', desc: 'Daging buah sangat tebal, manis lembut beraroma harum sedang, ukuran buah jumbo dapat mencapai 5–8 kg.' },
      { name: 'Bawor', desc: 'Sering dijuluki Montong-nya Banyumas dengan cita rasa mirip Musang King, cepat berbuah dan pohon adaptif.' },
      { name: 'Durian Hitam (Ochee)', desc: 'Tekstur daging super lembut lumer di lidah, warna jingga pekat dengan rasa manis gurih yang kompleks.' },
      { name: 'Kane', desc: 'Varietas unggul dengan rasa manis pulen khas, tahan simpan, dan daging tebal berwarna kuning cerah.' },
    ],
  },

  alpukat: {
    slug: 'alpukat',
    name: 'Alpukat',
    latinName: 'Persea americana',
    category: 'Tanaman Buah Tropis',
    icon: '🥑',
    summary: 'Alpukat merupakan tanaman buah bernutrisi tinggi yang membutuhkan tanah gembur kaya humus, drainase baik, dan sinar matahari cukup.',
    varieties: ['Alligator', 'Miki', 'Klud', 'Mentega'],
    quickFacts: {
      spacing: '7 × 7 meter s/d 8 × 8 meter',
      sunlight: 'Sinar Matahari Penuh (minimal 6 jam)',
      watering: 'Teratur (hindari genangan air)',
      harvestTime: 'Tahun ke 3–4 (Bibit Sambung Pucuk)',
      holeSize: '60 × 60 × 60 cm',
    },
    plantingSteps: [
      {
        step: 1,
        title: 'Pilih Bibit Hasil Sambung Pucuk',
        desc: 'Pilih bibit hasil sambung pucuk atau okulasi yang sehat, daun rimbun, dan persambungan telah menyatu kuat.',
      },
      {
        step: 2,
        title: 'Penentuan Lokasi Tanam',
        desc: 'Siapkan lahan yang mendapatkan sinar matahari cukup dan terbebas dari naungan pohon besar lain.',
      },
      {
        step: 3,
        title: 'Pembuatan Lubang Tanam',
        desc: 'Buat lubang tanam dengan ukuran sekitar 60 × 60 × 60 cm atau disesuaikan dengan kondisi tanah.',
      },
      {
        step: 4,
        title: 'Pemberian Pupuk Kandang/Kompos',
        desc: 'Campurkan tanah galian bagian atas dengan pupuk kandang matang atau kompos kaya mikroorganisme.',
      },
      {
        step: 5,
        title: 'Diamkan Lubang Tanam',
        desc: 'Diamkan lubang sekitar 1–2 minggu sebelum bibit dimasukkan agar tanah mengendap stabil.',
      },
      {
        step: 6,
        title: 'Lepaskan Polybag Perlahan',
        desc: 'Kupas atau gunting polybag tanpa memecahkan media tanam dan perakaran bibit.',
      },
      {
        step: 7,
        title: 'Penanaman Bibit Alpukat',
        desc: 'Masukkan bibit ke lubang tanam tegak lurus, tutup dengan tanah galian, dan padatkan ringan.',
      },
      {
        step: 8,
        title: 'Pasang Ajir Penyangga',
        desc: 'Pasang ajir bambu di sisi batang apabila batang belum cukup kuat menahan angin kencang.',
      },
      {
        step: 9,
        title: 'Penyiraman Langsung',
        desc: 'Siram tanaman sampai tanah jenuh basah segera setelah selesai ditanam.',
      },
    ],
    maintenanceSteps: [
      {
        title: 'Penyiraman Teratur',
        icon: 'Droplets',
        desc: 'Lakukan penyiraman secara teratur, terutama ketika tanaman masih muda dan pada musim kemarau. Jaga kelembapan tanah.',
      },
      {
        title: 'Penyiangan Gulma Piringan',
        icon: 'Sparkles',
        desc: 'Bersihkan gulma dan rumput liar di sekitar pohon agar sirkulasi udara bersih dan nutrisi pupuk tidak terbagi.',
      },
      {
        title: 'Pemangkasan Tajuk & Tunas Air',
        icon: 'Scissors',
        desc: 'Potong cabang yang kering, rusak, tumpang tindih, dan tunas air agar bentuk kanopi melebar proporsional.',
      },
      {
        title: 'Pemberian Mulsa Organik',
        icon: 'Layers',
        desc: 'Gunakan jerami padi atau rumput kering di sekeliling pangkal batang untuk menjaga kelembapan tanah dan menekan pertumbuhan gulma.',
      },
      {
        title: 'Pengendalian Hama & Jamur',
        icon: 'ShieldAlert',
        desc: 'Periksa daun, batang, dan calon buah secara rutin dari ulat daun, kutu putih, dan bercak antraknosa.',
      },
      {
        title: 'Optimalisasi Penyerbukan',
        icon: 'Flower2',
        desc: 'Menanam beberapa varietas dengan tipe pembungaan berbeda (tipe A dan B) membantu meningkatkan peluang penyerbukan silang dan produksi buah melimpah.',
      },
    ],
    fertilizers: [
      { name: 'Pupuk Kandang Matang', role: 'Menambah bahan organik dan memperbaiki tekstur tanah' },
      { name: 'Kompos Alami', role: 'Memperbaiki aerasi tanah dan menjaga retensi air' },
      { name: 'NPK Seimbang', role: 'Mendukung pertumbuhan vegetatif daun dan batang' },
      { name: 'Urea', role: 'Membantu pembentukan klorofil dan pertumbuhan tunas muda' },
      { name: 'SP-36', role: 'Membantu perkembangan akar kuat dan perangsang bunga' },
      { name: 'KCl', role: 'Mendukung perkembangan daging buah pulen gurih' },
      { name: 'Dolomit', role: 'Menambah kalsium & magnesium serta menetralkan pH tanah' },
    ],
    dosageSchedule: [
      { age: 'Fase Bibit & Tanaman Muda (0–1 Thn)', dosage: 'Utamakan pupuk organik 15–20 kg + NPK 50–100 gr diberikan 3–4 bulan sekali' },
      { age: 'Fase Pertumbuhan (1–2 Thn)', dosage: 'Pupuk kandang 25 kg + NPK 150–250 gr per pohon setiap 4 bulan' },
      { age: 'Fase Menjelang Berbunga', dosage: 'Tingkatkan kecukupan fosfor (SP-36) dan kalium (KCl) serta kalsium dan boron' },
      { age: 'Fase Pembesaran Buah (Produktif)', dosage: 'Jaga kecukupan kalium, kalsium, magnesium, dan air agar buah tidak rontok' },
    ],
    growthStages: [
      { stage: 'Tahun Pertama', focus: 'Fokus pada pembentukan sistem perakaran kuat dan pembesaran batang pokok.' },
      { stage: 'Tahun Kedua', focus: 'Lakukan pembentukan percabangan sekunder dan pemangkasan pucuk untuk membentuk tajuk membulat.' },
      { stage: 'Tahun Ketiga dan Seterusnya', focus: 'Bibit hasil sambung mulai memasuki masa produktif menghasilkan bunga dan buah.' },
      { stage: 'Masa Berbunga', focus: 'Jaga ketersediaan air tanah yang stabil, hindari genangan dan kekeringan mendadak.' },
      { stage: 'Masa Pembesaran Buah', focus: 'Pertahankan kelembapan tanah dengan mulsa, lakukan pemupukan kalium untuk bobot buah maksimal.' },
    ],
    varietyDetails: [
      { name: 'Alligator', desc: 'Buah berukuran jumbo dengan bentuk memanjang menyerupai moncong buaya, panjang 20–30 cm, rasa pulen gurih.' },
      { name: 'Miki', desc: 'Dikenal sangat genjah (cepat berbuah), buah membulat mulus dengan daging tebal kuning mentega, tahan terhadap serangan ulat buah.' },
      { name: 'Klud', desc: 'Karakter buah lonjong besar dengan kulit tebal hijau mengkilap, daging buah legit pulen dengan kadar air rendah.' },
      { name: 'Mentega', desc: 'Tekstur daging super lembut tanpa serat, warna kuning mentega pekat, rasa manis creamy yang sangat disukai.' },
    ],
  },

  'kopi-arabika': {
    slug: 'kopi-arabika',
    name: 'Kopi Arabika',
    latinName: 'Coffea arabica',
    category: 'Tanaman Perkebunan Bernilai Tinggi',
    icon: '☕',
    summary: 'Kopi Arabika merupakan komoditas perkebunan bernilai tinggi yang menghasilkan biji kopi bercita rasa asam khas dengan aroma floral. Di Rumah Bibit dijual dalam bentuk biji kopi pilihan.',
    varieties: ['Biji Kopi Pilihan Dataran Tinggi'],
    quickFacts: {
      spacing: '2.5 × 2.5 meter atau 2 × 3 meter',
      sunlight: 'Naungan 50–70% (Pohon Peneduh)',
      watering: 'Sedang (jaga kelembapan tanah)',
      harvestTime: 'Tahun ke 2.5–3 pasca tanam',
      holeSize: '50 × 50 × 50 cm',
    },
    specialNote: 'Perhatian: Berdasarkan wawancara, produk kopi di Rumah Bibit dijual dalam bentuk biji kopi petik pilihan, bukan bibit siap tanam.',
    plantingSteps: [
      {
        step: 1,
        title: 'Seleksi Biji Kopi Matang Pilihan',
        desc: 'Pilih biji kopi yang berasal dari buah petik merah gelondong (cherry) matang sempurna dan bebas dari serangan hama bubuk buah.',
      },
      {
        step: 2,
        title: 'Pembersihan & Penyemaian',
        desc: 'Bersihkan biji dari daging dan lendir buah, lalu semai pada bedengan berpasir halus gembur dalam posisi menghadap ke bawah.',
      },
      {
        step: 3,
        title: 'Fase Perkecambahan (Serdadu)',
        desc: 'Jaga kelembapan media semai dengan penyiraman rutin hingga biji berkecambah membentuk stadia serdadu (± 45–60 hari).',
      },
      {
        step: 4,
        title: 'Pemindahan ke Polybag Pembibitan',
        desc: 'Pindahkan bibit muda ke polybag berisi campuran tanah gembur, kompos matang, dan pasir dengan perbandingan 2:1:1.',
      },
      {
        step: 5,
        title: 'Penempatan di Bawah Naungan',
        desc: 'Letakkan bibit di area beratap paranet (50–60% naungan) untuk melindungi daun muda dari terik matahari langsung.',
      },
      {
        step: 6,
        title: 'Perawatan Bibit Hingga Siap Tanam',
        desc: 'Rawat bibit selama 6–8 bulan sampai memiliki 4–6 pasang daun dan batang kokoh siap dipindahkan ke kebun.',
      },
      {
        step: 7,
        title: 'Pembuatan Lubang Tanam Kebun',
        desc: 'Gali lubang tanam 50 × 50 × 50 cm, campurkan tanah galian dengan pupuk organik matang, dan diamkan selama 2 minggu.',
      },
      {
        step: 8,
        title: 'Penanaman Bibit ke Lahan',
        desc: 'Tanam bibit dengan hati-hati agar perakaran tidak rusak, timbun dengan tanah campuran, dan siram secukupnya.',
      },
      {
        step: 9,
        title: 'Penanaman Pohon Peneduh',
        desc: 'Tanam pohon peneduh tetap (seperti lamtoro, sengon, atau tanaman pisang sementara) untuk menciptakan iklim mikro yang sejuk.',
      },
    ],
    maintenanceSteps: [
      {
        title: 'Penyiraman & Kelembapan',
        icon: 'Droplets',
        desc: 'Jaga kelembapan tanah, terutama saat tanaman masih muda dan pada fase pembentukan bunga.',
      },
      {
        title: 'Pengaturan Pohon Naungan',
        icon: 'Sun',
        desc: 'Pangkas cabang pohon peneduh secara berkala agar sinar matahari yang masuk berkisar antara 50–70% intensitas.',
      },
      {
        title: 'Penyiangan Gulma Berkala',
        icon: 'Sparkles',
        desc: 'Bersihkan gulma dan rumput liar di piringan pohon kopi agar nutrisi pupuk terserap maksimal.',
      },
      {
        title: 'Pemangkasan Bentuk & Wiwil',
        icon: 'Scissors',
        desc: 'Pangkas cabang yang kering, sakit, cabang balik, serta buang tunas air (wiwil) yang tidak produktif.',
      },
      {
        title: 'Pemupukan 2 Kali Setahun',
        icon: 'Calendar',
        desc: 'Lakukan pemupukan terjadwal dua kali setahun, yaitu pada awal musim hujan dan menjelang akhir musim hujan.',
      },
      {
        title: 'Pengendalian Hama & Karat Daun',
        icon: 'ShieldAlert',
        desc: 'Amati daun, batang, dan buah untuk mendeteksi hama Penggerek Buah Kopi (PBKo) dan penyakit karat daun (Hemileia vastatrix).',
      },
    ],
    fertilizers: [
      { name: 'Kompos / Pupuk Kandang', role: 'Memperbaiki struktur fisik dan biologis tanah kebun' },
      { name: 'Urea', role: 'Membantu pertumbuhan vegetatif daun dan cabang' },
      { name: 'TSP / SP-36', role: 'Menyediakan fosfor untuk perkembangan perakaran dan perbungaan' },
      { name: 'KCl', role: 'Menyediakan kalium untuk kekuatan batang dan kepadatan biji' },
      { name: 'Dolomit', role: 'Memperbaiki keasaman tanah (pH) jika diperlukan' },
      { name: 'Kieserit', role: 'Menyediakan unsur hara esensial magnesium dan sulfur' },
    ],
    dosageSchedule: [
      { age: 'Waktu Aplikasi', dosage: 'Dilakukan 2 kali setahun (Awal Musim Hujan & Akhir Musim Hujan)' },
      { age: 'Tanaman Belum Menghasilkan (TBM)', dosage: 'Fokus pada Urea, SP-36, dan pupuk organik untuk pembentukan kerangka pohon' },
      { age: 'Tanaman Menghasilkan (TM)', dosage: 'Kombinasi berimbang Urea, TSP, KCl, dan Kieserit sesuai hasil analisis tanah' },
    ],
    growthStages: [
      { stage: 'Tahap Penyemaian', focus: 'Biji berkecambah di persemaian pasir hingga stadia serdadu (± 2 bulan).' },
      { stage: 'Tahap Pembibitan', focus: 'Bibit dipelihara di polybag ternaungi sampai berumur 6–8 bulan.' },
      { stage: 'Tahun Pertama di Lahan', focus: 'Pertumbuhan pembentukan akar tunggang yang dalam dan batang utama.' },
      { stage: 'Tahun Ke-2 s/d Ke-3', focus: 'Tanaman mulai berkembang menghasilkan cabang primer produktif dan pembungaan putih harum.' },
      { stage: 'Tahun Ke-3 dan Seterusnya', focus: 'Tanaman mulai berproduksi komersial menghasilkan ceri merah.' },
      { stage: 'Masa Panen', focus: 'Petik buah kopi selektif ketika sudah benar-benar matang berwarna merah tua mengkilap.' },
    ],
    varietyDetails: [
      { name: 'Ketinggian Ideal (Mdpl)', desc: 'Kopi Arabika umumnya tumbuh optimal pada ketinggian 1.000–1.500 mdpl. Di Pengadangan, sesuaikan dengan ketinggian lokasi kebun.' },
      { name: 'Karakter Rasa Khas', desc: 'Biji kopi dari daerah pegunungan menghasilkan notes rasa yang clean, floral, dengan keasaman segar.' },
    ],
  },

  kelengkeng: {
    slug: 'kelengkeng',
    name: 'Kelengkeng',
    latinName: 'Dimocarpus longan',
    category: 'Tanaman Buah Tropis & Subtropis',
    icon: '🟤',
    summary: 'Kelengkeng merupakan tanaman buah tahunan populer yang manis segar dan dapat tumbuh dengan baik di dataran rendah maupun tinggi bergantung pada varietasnya.',
    varieties: ['Merah (Ruby Longan)', 'Mata Lada', 'New Kristal'],
    quickFacts: {
      spacing: '6 × 6 meter',
      sunlight: 'Sinar Matahari Penuh (Full Sun)',
      watering: 'Teratur saat muda & pembungaan',
      harvestTime: 'Tahun ke 2–3 (Bibit Cangkok/Sambung)',
      holeSize: '60 × 60 × 60 cm',
    },
    plantingSteps: [
      {
        step: 1,
        title: 'Pemilihan Bibit Cangkok/Sambung',
        desc: 'Pilih bibit hasil cangkok atau sambung pucuk yang sehat, berdaun tua segar, dan perakaran telah tumbuh rapat.',
      },
      {
        step: 2,
        title: 'Persiapan Lahan Terbuka',
        desc: 'Siapkan lahan terbuka yang menerima sinar matahari penuh sepanjang hari tanpa terhalang gedung/pohon lain.',
      },
      {
        step: 3,
        title: 'Pembuatan Lubang Tanam',
        desc: 'Gali lubang tanam berukuran sekitar 60 × 60 × 60 cm.',
      },
      {
        step: 4,
        title: 'Pemberian Pupuk Kandang/Kompos',
        desc: 'Campurkan tanah galian bagian atas dengan pupuk kandang matang atau kompos organik secara merata.',
      },
      {
        step: 5,
        title: 'Diamkan Lubang Tanam',
        desc: 'Diamkan lubang tanam selama 1–2 minggu sebelum digunakan agar tanah stabil.',
      },
      {
        step: 6,
        title: 'Pelepasan Polybag Tanpa Merusak Akar',
        desc: 'Buka atau gunting polybag secara hati-hati agar bola tanah perakaran tidak pecah.',
      },
      {
        step: 7,
        title: 'Penanaman Bibit ke Lubang',
        desc: 'Letakkan bibit tegak lurus di tengah lubang, tutup dengan tanah campuran, dan padatkan ringan.',
      },
      {
        step: 8,
        title: 'Penyiraman Langsung',
        desc: 'Siram tanaman sampai tanah basah merata agar perakaran cepat beradaptasi dengan media tanah baru.',
      },
      {
        step: 9,
        title: 'Jarak Tanam Ideal',
        desc: 'Gunakan jarak tanam ideal sekitar 6 × 6 meter untuk perkembangan kanopi tajuk yang leluasa.',
      },
    ],
    maintenanceSteps: [
      {
        title: 'Penyiraman Rutin',
        icon: 'Droplets',
        desc: 'Siram secara teratur terutama saat tanaman masih muda dan selama fase awal pembungaan dan pembentukan buah.',
      },
      {
        title: 'Penyiangan Piringan Pohon',
        icon: 'Sparkles',
        desc: 'Bersihkan rumput liar dan gulma di bawah kanopi tanaman agar sirkulasi udara bersih dan hara terjaga.',
      },
      {
        title: 'Pemangkasan Tajuk Sejak Dini',
        icon: 'Scissors',
        desc: 'Bentuk percabangan tajuk sejak tanaman masih muda (pola 1-3-9) agar kanopi rimbun mendatar dan rajin berbuah.',
      },
      {
        title: 'Pemupukan Berkala Sesuai Fase',
        icon: 'Calendar',
        desc: 'Berikan pupuk organik dan tambahan pupuk fosfor & kalium ketika tanaman mulai memasuki fase generatif.',
      },
      {
        title: 'Pengendalian Hama & Kelelawar',
        icon: 'ShieldAlert',
        desc: 'Periksa malai bunga dari serangan kutu dompolan, ulat buah, dan pasang jaring pengaman dari kelelawar saat buah matang.',
      },
      {
        title: 'Pengaturan Cabang Rimbun',
        icon: 'Trees',
        desc: 'Buang cabang yang tumbuh ke arah dalam atau saling bertumpuk agar seluruh dedaunan tersinari matahari.',
      },
    ],
    fertilizers: [
      { name: 'Pupuk Kandang Matang', role: 'Memperbaiki kesuburan dan biologi tanah' },
      { name: 'Kompos', role: 'Menambah cadangan bahan organik tanah' },
      { name: 'Urea', role: 'Mendukung pertumbuhan daun hijau subur' },
      { name: 'TSP / SP-36', role: 'Mendukung perkembangan akar dan memicu bunga lebat' },
      { name: 'NPK Seimbang', role: 'Memenuhi kebutuhan unsur hara makro secara merata' },
      { name: 'KCl', role: 'Mendukung perkembangan daging buah tebal dan manis' },
      { name: 'Dolomit', role: 'Membantu menetralkan keasaman tanah (pH) jika diperlukan' },
    ],
    dosageSchedule: [
      { age: 'Fase Awal (Tahun 1)', dosage: 'Pupuk kandang 15 kg + NPK 100 gr per 3 bulan untuk pembentukan akar dan batang' },
      { age: 'Fase Tajuk (Tahun 2)', dosage: 'Pupuk kandang 20 kg + NPK 200 gr per 4 bulan untuk pembentukan percabangan' },
      { age: 'Fase Berbunga & Berbuah', dosage: 'Tingkatkan dosis fosfor (SP-36) dan kalium (KCl) untuk merangsang bunga dan mencegah kerontokan' },
    ],
    growthStages: [
      { stage: 'Tahun Pertama', focus: 'Fokus pertumbuhan vegetatif pada perakaran, daun lebat, dan penguatan batang.' },
      { stage: 'Tahun Kedua', focus: 'Lakukan pemangkasan pembentukan tajuk dan cabang-cabang produktif.' },
      { stage: 'Tahun Ke-2 s/d Ke-3', focus: 'Bibit hasil cangkok/sambung mulai memasuki fase dewasa dan berpotensi berbunga lebat.' },
      { stage: 'Masa Pembungaan', focus: 'Perhatikan kondisi air, kecukupan fosfor-kalium, dan kendalikan hama pengganggu bunga.' },
      { stage: 'Masa Pematangan Buah', focus: 'Pertahankan nutrisi dan air agar dompolan buah membesar seragam dan manis maksimal.' },
    ],
    varietyDetails: [
      { name: 'Kelengkeng Merah (Ruby Longan)', desc: 'Daun muda, batang pucuk, hingga kulit buahnya berwarna merah ruby eksotis dengan rasa manis segar.' },
      { name: 'Mata Lada', desc: 'Biji buah sangat kecil seukuran butiran lada, daging buah tebal, kering (tidak berair), dan renyah manis.' },
      { name: 'New Kristal', desc: 'Varietas unggul dengan dompolan super lebat (bisa mencapai 2–3 kg per dompol), daging buah tebal beraroma harum.' },
    ],
  },

  'jambu-kristal': {
    slug: 'jambu-kristal',
    name: 'Jambu Kristal',
    latinName: 'Psidium guajava',
    category: 'Tanaman Buah Pekarangan & Komersial',
    icon: '🍐',
    summary: 'Jambu Kristal merupakan primadona buah pekarangan dan komersial dengan daging putih renyah seperti buah apel, rasa manis segar, dan jumlah biji sangat sedikit (<3%).',
    varieties: ['Jambu Kristal Tanpa Biji'],
    quickFacts: {
      spacing: '3 × 3 meter atau 4 × 4 meter',
      sunlight: 'Sinar Matahari Penuh (Full Sun)',
      watering: '1–2 kali sehari (butuh air cukup)',
      harvestTime: 'Tahun ke 1.5–2 (Berbuah Sepanjang Tahun)',
      holeSize: '50 × 50 × 50 cm',
    },
    plantingSteps: [
      {
        step: 1,
        title: 'Pemilihan Bibit Okulasi/Cangkok',
        desc: 'Pilih bibit jambu kristal yang sehat hasil perbanyakan vegetatif (cangkok atau okulasi) dengan daun segar aktif bertunas.',
      },
      {
        step: 2,
        title: 'Penyiapan Lahan Terbuka',
        desc: 'Siapkan lahan pekarangan atau kebun yang terkena sinar matahari cukup sepanjang hari.',
      },
      {
        step: 3,
        title: 'Pembuatan Lubang Tanam',
        desc: 'Gali lubang tanam dengan ukuran sekitar 50 × 50 × 50 cm.',
      },
      {
        step: 4,
        title: 'Pemberian Pupuk Kandang Matang',
        desc: 'Campurkan tanah galian dengan pupuk kandang matang yang sudah terfermentasi sempurna.',
      },
      {
        step: 5,
        title: 'Diamkan Lubang Tanam',
        desc: 'Biarkan lubang terbuka terkena sinar matahari selama 1–2 minggu sebelum penanaman.',
      },
      {
        step: 6,
        title: 'Pelepasan Polybag Hati-Hati',
        desc: 'Gunting atau lepaskan polybag dengan hati-hati agar gumpalan tanah akar tidak pecah.',
      },
      {
        step: 7,
        title: 'Penanaman Bibit ke Lubang',
        desc: 'Masukkan bibit ke tengah lubang tanam dalam posisi tegak lurus, tutup dengan tanah campuran, dan padatkan ringan.',
      },
      {
        step: 8,
        title: 'Penyiraman Langsung',
        desc: 'Siram tanaman sampai tanah lembap merata segera setelah selesai ditanam.',
      },
      {
        step: 9,
        title: 'Pemasangan Ajir Penyangga',
        desc: 'Pasang ajir bambu di sisi batang dan ikat secara longgar apabila batang bibit masih lentur.',
      },
    ],
    maintenanceSteps: [
      {
        title: 'Penyiraman Cukup & Teratur',
        icon: 'Droplets',
        desc: 'Siram secara teratur 1–2 hari sekali, terutama saat musim kemarau dan fase pengisian air buah.',
      },
      {
        title: 'Penyiangan Gulma Piringan',
        icon: 'Sparkles',
        desc: 'Bersihkan rumput liar dan gulma di sekitar piringan tanaman agar hara pupuk terserap optimal.',
      },
      {
        title: 'Pemangkasan Pucuk Ranting',
        icon: 'Scissors',
        desc: 'Pangkas pucuk ranting secara rutin agar tajuk tidak terlalu rimbun dan merangsang tumbuhnya tunas baru pembawa bakal bunga.',
      },
      {
        title: 'Pembungkusan Buah (Brongsong)',
        icon: 'Package',
        desc: 'Bungkus calon buah saat seukuran bola pingpong menggunakan plastik dan pembungkus busa (styrofoam net) untuk mencegah serangan lalat buah.',
      },
      {
        title: 'Penjarangan Buah Selektif',
        icon: 'Award',
        desc: 'Sisakan 1–2 buah terbaik per dompol agar ukuran buah dapat berkembang maksimal mencapai 300–500 gram/buah.',
      },
      {
        title: 'Pengendalian Hama Daun & Lalat Buah',
        icon: 'ShieldAlert',
        desc: 'Lakukan pemeriksaan daun dari kutu putih dan pasang perangkap lalat buah (metil eugenol) di area kebun.',
      },
    ],
    fertilizers: [
      { name: 'Pupuk Kandang Matang', role: 'Pupuk dasar untuk kegemburan dan kesuburan tanah' },
      { name: 'Kompos Alami', role: 'Menambah cadangan bahan organik tanah' },
      { name: 'NPK Seimbang', role: 'Mendukung pertumbuhan dan frekuensi produksi bunga' },
      { name: 'Urea', role: 'Membantu pembentukan daun dan perpanjangan tunas ranting' },
      { name: 'TSP / SP-36', role: 'Mendukung perkembangan perakaran dan bakal bunga lebat' },
      { name: 'KCl', role: 'Mendukung pembentukan daging buah renyah, manis, dan berair' },
    ],
    dosageSchedule: [
      { age: 'Awal Penanaman', dosage: 'Berikan pupuk kandang matang 10–15 kg sebagai pupuk dasar' },
      { age: 'Umur 0–1 tahun', dosage: 'Fokus pembentukan akar dan batang dengan NPK 50–100 gr setiap 3 bulan' },
      { age: 'Umur 1–3 tahun', dosage: 'Berikan NPK 150–250 gr secara berkala tiap 3–4 bulan sesuai kondisi tanaman' },
      { age: 'Umur 3 tahun ke atas', dosage: 'Pupuk organik berkala + kalium tinggi saat pembentukan buah' },
    ],
    growthStages: [
      { stage: 'Bulan Ke-1 s/d Ke-6', focus: 'Pertumbuhan pembentukan perakaran kuat dan pembesaran cabang pokok.' },
      { stage: 'Tahun Pertama', focus: 'Pembentukan tajuk rimbun dengan pemangkasan pucuk secara teratur.' },
      { stage: 'Tahun Ke-1.5 s/d Ke-2', focus: 'Tanaman hasil cangkok mulai aktif berbunga dan menghasilkan panen buah perdana.' },
      { stage: 'Masa Pembungkusan Buah', focus: 'Lakukan penjarangan dan pembungkusan buah saat buah sebesar kelereng/pingpong.' },
      { stage: 'Masa Panen Berkelanjutan', focus: 'Jambu Kristal berbuah sepanjang tahun (non-musiman) dengan siklus panen berulang.' },
    ],
    varietyDetails: [
      { name: 'Daging Renyah & Tebal', desc: 'Tekstur buah sangat renyah menyerupai buah apel, berair segar, dan tidak lembek.' },
      { name: 'Biji Sangat Sedikit', desc: 'Jumlah biji hanya berkisar 1–3% dari keseluruhan buah, sangat nyaman disantap langsung.' },
      { name: 'Produktivitas Tinggi', desc: 'Dapat berbuah lebat sepanjang tahun tanpa menunggu musim tertentu jika perawatan air dan pupuk tercukupi.' },
    ],
  },

  'kelapa-hybrid-unggulan': {
    slug: 'kelapa-hybrid-unggulan',
    name: 'Kelapa Hybrid Unggulan',
    latinName: 'Cocos nucifera L.',
    category: 'Tanaman Perkebunan Multiguna',
    icon: '🥥',
    summary: 'Kelapa Hybrid merupakan tanaman perkebunan hasil persilangan kelapa genjah (batang pendek, cepat berbuah) dan kelapa dalam (buah besar, kopra tebal) yang bernilai ekonomi tinggi.',
    varieties: ['Kelapa Hybrid Unggulan Persilangan'],
    quickFacts: {
      spacing: '8 × 8 meter atau 8.5 × 8.5 meter',
      sunlight: 'Sinar Matahari Penuh Bebas Naungan',
      watering: 'Teratur pada 1–2 tahun pertama',
      harvestTime: 'Tahun ke 3–4 (Mulai Berbunga & Berbuah)',
      holeSize: '60 × 60 × 60 cm',
    },
    plantingSteps: [
      {
        step: 1,
        title: 'Pemilihan Bibit Kelapa Sehat',
        desc: 'Pilih bibit kelapa hybrid yang sehat, berdaun 3–5 helai hijau kokoh, batang mulus, dan bebas dari hama kumbang.',
      },
      {
        step: 2,
        title: 'Lahan Terbuka Bebas Naungan',
        desc: 'Siapkan lahan terbuka yang menerima sinar matahari penuh tanpa terhalang kanopi pepohonan lain.',
      },
      {
        step: 3,
        title: 'Pastikan Drainase Bebas Genangan',
        desc: 'Pastikan lahan memiliki kemiringan atau saluran drainase yang baik agar air hujan tidak menggenangi area tanam.',
      },
      {
        step: 4,
        title: 'Pembuatan Lubang Tanam',
        desc: 'Gali lubang tanam berukuran sekitar 60 × 60 × 60 cm pada tanah gembur.',
      },
      {
        step: 5,
        title: 'Campuran Pupuk Organik',
        desc: 'Campurkan tanah galian bagian atas dengan pupuk kandang atau kompos matang secara merata.',
      },
      {
        step: 6,
        title: 'Peram Lubang Tanam',
        desc: 'Diamkan lubang tanam selama 1–2 minggu sebelum penanaman agar tanah mengendap dan subur.',
      },
      {
        step: 7,
        title: 'Penanaman Bibit Tegak',
        desc: 'Letakkan bibit kelapa pada lubang dengan posisi tegak lurus, batok kelapa tertutup rata dengan permukaan tanah.',
      },
      {
        step: 8,
        title: 'Tutup & Padatkan Tanah',
        desc: 'Tutup kembali menggunakan tanah campuran galian dan padatkan tanah di sekeliling pangkal bibit.',
      },
      {
        step: 9,
        title: 'Penyiraman & Pengaturan Jarak',
        desc: 'Siram setelah penanaman. Gunakan jarak tanam ideal sekitar 8 × 8 meter atau 8.5 × 8.5 meter model segitiga.',
      },
    ],
    maintenanceSteps: [
      {
        title: 'Penyiraman Bibit Muda',
        icon: 'Droplets',
        desc: 'Lakukan penyiraman secara teratur pada 1–2 tahun pertama masa tanam, terutama saat musim kemarau panjang.',
      },
      {
        title: 'Penyiangan Piringan Pohon',
        icon: 'Sparkles',
        desc: 'Bersihkan rumput liar dan gulma di area piringan pohon dalam radius 1.5–2 meter dari pangkal batang.',
      },
      {
        title: 'Pemupukan Berimbang Umur',
        icon: 'Calendar',
        desc: 'Berikan pupuk organik dan anorganik (Urea, NPK, KCl, Boraks) sesuai dosis umur tanaman secara rutin.',
      },
      {
        title: 'Penggemburan Tanah Hati-Hati',
        icon: 'Layers',
        desc: 'Gemburkan tanah di sekeliling luar perakaran secara hati-hati agar akar serabut tidak rusak.',
      },
      {
        title: 'Pengendalian Hama Kumbang Badak',
        icon: 'ShieldAlert',
        desc: 'Periksa bagian pucuk daun muda dari serangan hama kumbang badak (Oryctes rhinoceros) dan kumbang sagu.',
      },
      {
        title: 'Perawatan Saluran Drainase',
        icon: 'Waves',
        desc: 'Jaga kebersihan parit drainase agar tidak terjadi genangan air di sekitar pangkal pohon kelapa.',
      },
    ],
    fertilizers: [
      { name: 'Pupuk Kandang Matang', role: 'Memperbaiki kesuburan dan daya pegang air tanah' },
      { name: 'Kompos Alami', role: 'Menambah bahan organik dan mikroba tanah' },
      { name: 'Urea', role: 'Mendukung pertumbuhan pelepah daun hijau segar' },
      { name: 'ZA', role: 'Menyediakan unsur hara nitrogen dan sulfur' },
      { name: 'TSP / SP-36', role: 'Menyediakan fosfor untuk kekuatan perakaran kelapa' },
      { name: 'KCl / MOP', role: 'Menyediakan kalium tinggi untuk pembentukan daging buah tebal & air manis' },
      { name: 'Kieserit', role: 'Menyediakan magnesium dan sulfur untuk metabolisme tanaman' },
      { name: 'Boraks (Boron)', role: 'Sumber unsur mikro boron untuk mencegah kerontokan bakal buah' },
    ],
    dosageSchedule: [
      { age: 'Tanaman Muda (0–2 Thn)', dosage: 'Fokus pada pertumbuhan batang dan daun dengan Urea 200–400 gr, TSP 200 gr, KCl 300 gr per pohon' },
      { age: 'Tanaman Menjelang Dewasa (3–4 Thn)', dosage: 'Tingkatkan dosis kalium (KCl 600–800 gr) dan pupuk organik 30–40 kg per pohon per tahun' },
      { age: 'Tanaman Produktif (>4 Thn)', dosage: 'Pupuk KCl 1–1.5 kg + NPK 1 kg + Boraks 50 gr per pohon setahun dibagi 2 kali aplikasi' },
    ],
    growthStages: [
      { stage: 'Tahun Pertama', focus: 'Fokus pada pembentukan perakaran kuat, penyesuaian lahan, dan pertumbuhan pelepah daun.' },
      { stage: 'Tahun Kedua', focus: 'Pertumbuhan batang mulai tampak meninggi dan pembentukan kanopi tajuk semakin melebar lebat.' },
      { stage: 'Tahun Ketiga', focus: 'Tanaman mulai memasuki fase pertumbuhan lebih lanjut dan persiapan keluar mayang bunga.' },
      { stage: 'Tahun Ke-3 s/d Ke-4', focus: 'Kelapa hybrid mulai mengeluarkan mayang bunga dan menghasilkan tandan buah perdana.' },
      { stage: 'Masa Berbuah Berkelanjutan', focus: 'Berproduksi sepanjang tahun dengan jumlah tandan buah banyak dan kadar air segar melimpah.' },
    ],
    varietyDetails: [
      { name: 'Cepat Berbuah (Genjah)', desc: 'Mulai belajar berbuah pada umur 3–4 tahun, jauh lebih cepat dibanding kelapa dalam lokal yang butuh 7–8 tahun.' },
      { name: 'Tandan Buah Sangat Lebat', desc: 'Mampu menghasilkan 10–15 buah per tandan dengan jumlah tandan aktif mencapai 12–14 tandan per tahun.' },
      { name: 'Daging Tebal & Air Manis', desc: 'Memiliki kualitas daging tebal kaya santan/kopra dengan air kelapa segar beraroma khas.' },
    ],
  },
};
