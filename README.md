# 🌿 RUMAH BIBIT — Website Penjualan & Promosi Bibit Tanaman
### Kebun Pembibitan Desa Pengadangan, Lombok Timur, NTB
> *"Menanam Hari Ini, Menua Esok Hari"*

Aplikasi full-stack penjualan bibit tanaman modern, responsif, dan *production-ready*. Dibangun dengan arsitektur monorepo yang memisahkan backend RESTful API (Laravel 11, PHP 8.3) dan frontend interaktif (React 19, Vite 8, Tailwind CSS 4). Dilengkapi konfigurasi Docker Compose siap deploy untuk lingkungan server/cloud maupun VPS.

**Remote Repository**: [https://github.com/satiyo040801/web-pejualan-bibit.git](https://github.com/satiyo040801/web-pejualan-bibit.git)

---

## 🚀 Fitur Unggulan

### 🛍️ Sisi Pelanggan (Customer Web)
1. **Beranda Natural & Clean**:
   - Hero banner dinamis terintegrasi ke database kebun pembibitan Desa Pengadangan.
   - Grid katalog bibit unggulan (Kelapa Hybrid, Jambu Kristal, Durian, Alpukat, Kopi Arabika, Kelengkeng, Biji Kopi, Kemiri).
   - Ringkasan panduan penanaman & perawatan serta profil kebun.
   - Lokasi kebun dan kontak WhatsApp resmi.
2. **Katalog & Filter Produk**:
   - Filter instan per kategori (*Semua, Kelapa, Jambu, Durian, Alpukat, Kopi, Kelengkeng, Biji, Hasil kebun*).
   - Pencarian real-time dan pengurutan harga (*Termurah, Termahal, Stok Terbanyak, Terbaru*).
3. **Detail Produk & Galeri**:
   - Galeri foto bibit resolusi tinggi.
   - Pemilihan varietas (contoh: Durian Musangking, Montong, Kane, Durian Hitam, Bawor).
   - Pilihan ukuran bibit (Kecil, Sedang, Besar, Tabulampot) & kuantitas order.
   - Tab instruksi langkah-demi-langkah penanaman dan perawatan.
4. **Alur Pemesanan 4 Langkah (4-Step Wizard)**:
   - **Langkah 1**: Pilih bibit & varietas.
   - **Langkah 2**: Form data pemesan (Nama, No WhatsApp, metode *Ambil di kebun* / *Kirim*, alamat, catatan).
   - **Langkah 3**: Simulasi bubble chat WhatsApp interaktif terformat rapi dan tombol *Buka WhatsApp*.
   - **Langkah 4**: Ringkasan pesanan tersimpan aman di database dengan format kode transaksi `RB-YYYYMM-XXXX`.
5. **Konfirmasi Pembayaran & Cek Status**:
   - Rekening bank resmi toko (BRI, BCA, Mandiri).
   - Form upload bukti transfer bank yang langsung masuk ke panel admin untuk verifikasi.
   - Pelacakan status pesanan real-time berdasarkan nomor pesanan.

---

### 🛡️ Sisi Pengelola (Admin Panel — Pak Zainuri)
1. **Autentikasi Aman**: Login berbasis **Laravel Sanctum** dengan pembatasan percobaan login (*rate limiting*).
2. **Dashboard Statistik**:
   - Total varietas, stok fisik real-time, status aktif web, dan peringatan produk habis.
   - Pintasan aksi cepat (*Tambah produk, Perbarui stok, Ubah harga, Edit panduan*).
   - Tabel ringkasan stok & harga terintegrasi.
3. **Manajemen Produk (CRUD)**:
   - Tambah, edit, hapus bibit dan varietas, kelola galeri foto, stok, dan harga.
4. **Stok & Harga Cepat (Bulk Edit)**:
   - Antarmuka tabular cepat untuk mengubah stok dan harga seluruh bibit sekaligus.
5. **CMS Panduan Tanam**:
   - Editor langkah penanaman dan perawatan berkala per jenis bibit.
6. **CMS Profil & Info Usaha**:
   - Pengaturan profil usaha, ganti foto hero banner, kontak WhatsApp, rekening bank, dan lokasi.
7. **Profil Admin & Keamanan**:
   - Update profil, ubah password, dan opsi *logout* dari semua sesi perangkat.
8. **Manajemen Pesanan & Verifikasi Bukti Transfer**:
   - Filter status: *Pending*, *Menunggu Pembayaran*, *Menunggu Verifikasi*, *Dibayar*, *Diproses*, *Dikirim*, *Selesai*, *Dibatalkan*.
   - Detail pesanan interaktif dan approval bukti transfer pelanggan.
9. **Laporan Penjualan & Ekspor CSV**:
   - Filter tanggal laporan, kalkulasi omzet otomatis, dan ekspor data siap cetak / Excel.

---

## 🔒 Standar Keamanan & Best Practices Produksi

- **Zero-Trust Calculations**: Kalkulasi harga dan subtotal selalu dihitung ulang di backend dari database.
- **Strict Database Transactions (`DB::transaction`)**: Integritas data checkout & verifikasi order 100% konsisten.
- **Multi-Stage Docker Builds**: Frontend dibungkus dalam container Nginx minimalis (ukuran ringan dan aman).
- **Single-Domain Reverse Proxy**: Frontend Nginx mem-proxy `/api` dan `/storage` langsung ke backend, meniadakan masalah CORS di produksi.
- **Isolated Network & Volumes**: Database terisolasi di internal bridge network tanpa eksposur port yang tidak perlu.
- **Git Security Protection**: File kredensial sensitif (`.env`, database files, log, direktori build) telah dilindungi ketat di `.gitignore`.

---

## 📁 Struktur Monorepo Proyek

```
Web_promosi_bibit/
├── backend/                             # Backend API (Laravel 11, PHP 8.3)
│   ├── app/                             # Controllers, Models, Services
│   ├── database/                        # Migrations & Seeders
│   ├── routes/api.php                   # API Endpoints
│   ├── Dockerfile                       # Multi-stage / Production PHP-FPM 8.3 Alpine
│   ├── nginx.conf                       # Nginx reverse proxy untuk PHP-FPM
│   ├── supervisord.conf                 # Supervisor manager (PHP-FPM + Nginx)
│   ├── docker-entrypoint.sh             # Startup script (key, storage:link, caches)
│   ├── .dockerignore                    # Aturan build Docker
│   ├── .gitignore                       # Aturan Git Backend
│   └── .env.example                     # Template konfigurasi Backend
│
├── frontend/                            # Client App (React 19 + Vite 8 + Tailwind CSS 4)
│   ├── src/                             # Komponen, Halaman, Context, Services
│   ├── public/                          # Asset publik
│   ├── Dockerfile                       # Multi-stage Node builder + Nginx Alpine
│   ├── nginx.conf                       # Reverse proxy `/api` & `/storage` + SPA routing
│   ├── .dockerignore                    # Aturan build Docker
│   ├── .gitignore                       # Aturan Git Frontend
│   └── .env.example                     # Template konfigurasi Frontend
│
├── .env.example                         # Template konfigurasi Docker Compose global
├── .gitignore                           # Aturan keamanan Git tingkat root
├── docker-compose.yml                   # Orkestrasi produksi multi-container
└── README.md                            # Dokumentasi lengkap
```

---

## 🐳 Panduan Deploy Menggunakan Docker (Produksi)

### 1. Salin Konfigurasi Environment
Salin template `.env.example` ke `.env` di folder root:
```bash
cp .env.example .env
```
Sesuaikan kata sandi database dan port pada file `.env` jika diperlukan.

### 2. Jalankan Seluruh Layanan dengan Docker Compose
Jalankan perintah berikut untuk membangun (*build*) image dan mengaktifkan container di background:
```bash
docker compose up -d --build
```

Container yang akan berjalan:
1. **`rumahbibit-db`**: Database MariaDB 10.11 LTS.
2. **`rumahbibit-backend`**: Backend Laravel 11 (PHP 8.3-FPM + Nginx di port internal 8000).
3. **`rumahbibit-frontend`**: Frontend React Vite + Nginx Reverse Proxy (Port 80).

### 3. Jalankan Migrasi & Data Seeder
Setelah container berjalan dan database sehat (*healthy*):
```bash
docker compose exec backend php artisan migrate --force --seed
```

### 4. Akses Aplikasi
- **Aplikasi Web Publik**: Buka `http://localhost` (atau IP server Anda) di browser.
- **Panel Admin**: Buka `http://localhost/admin/login`

### 5. Perintah Manajemen Docker yang Sering Digunakan
- **Melihat status container**:
  ```bash
  docker compose ps
  ```
- **Melihat log aplikasi real-time**:
  ```bash
  docker compose logs -f
  ```
- **Mematikan seluruh container**:
  ```bash
  docker compose down
  ```
- **Mematikan dan mereset volume (Data DB dibersihkan)**:
  ```bash
  docker compose down -v
  ```

---

## 💻 Panduan Menjalankan Lokal Tanpa Docker (Local Development)

### Prasyarat
- PHP 8.2+ & Composer
- Node.js 18+ & npm/pnpm
- MySQL / MariaDB (XAMPP atau standalone)

### 1. Setup Backend
```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve --port=8000
```

### 2. Setup Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

---

## 🔑 Kredensial Login Admin Default

- **URL Login Admin**: `http://localhost/admin/login`
- **Username**: `zainuri` *(atau email: `admin@rumahbibit.com`)*
- **Password**: `password123`

---

## 📦 Panduan Git & Deployment ke GitHub

Repository resmi: `https://github.com/satiyo040801/web-pejualan-bibit.git`

Untuk mengirim pembaruan ke GitHub:
```bash
git add .
git commit -m "feat: production-ready monorepo with docker and security best practices"
git branch -M main
git push -u origin main
```
*Seluruh file rahasia (.env, database file, node_modules, vendor, file cache) telah otomatis terlindungi dan diabaikan oleh `.gitignore`.*
