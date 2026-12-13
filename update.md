# TASK: Portfolio Update (Galeri, Pengalaman, Layanan Freelance) & Technical SEO + Social Media Preview

Saya melampirkan beberapa file screenshot proyek terbaru untuk dimasukkan ke dalam website portofolio `msyaifulloh.my.id`. Tolong pelajari struktur proyek saat ini dan lakukan pembaruan secara menyeluruh pada bagian berikut:

---

## 1. Update Halaman Galeri (`/id/galeri` & versi `/en` jika tersedia)
Tambahkan dan rapikan showcase portofolio untuk **4 proyek unggulan** berikut beserta deskripsi studi kasusnya (Masalah → Solusi Teknis → Hasil/Fitur Utama), gunakan screenshot yang saya lampirkan untuk masing-masing proyek, dan pastikan terdapat fitur preview/lightbox gambar agar calon klien bisa melihat detail tampilan dengan jelas:

1. **Corporate Website & Custom Bilingual CMS (`cakrawala-internasional.co.id`)**
   - **Deskripsi:** Website profil perusahaan dwi-bahasa (ID/EN) dengan Custom Admin CMS untuk manajemen artikel, kategori, galeri, serta analitik kunjungan pembaca.
   - **Highlight/Hasil:** Teroptimasi struktur SEO teknis hingga muncul otomatis pada **Google Sitelinks** dan **Google AI Overviews** (Ringkasan AI).

2. **Enterprise HRIS & Geolocation Payroll System (`goodpeople-hcms.com`)**
   - **Deskripsi:** Sistem HRIS kompleks dengan 3 tingkat RBAC (Employee, Admin/HR, Director), absensi validasi GPS geofencing + foto wajah, pengajuan izin/cuti/reimburse bertingkat, sinkronisasi kalender libur nasional & shift, serta perhitungan payroll otomatis.
   - **Highlight/Hasil:** Digunakan aktif dalam operasional harian perusahaan untuk mengotomatiskan rekap absensi dan penggajian.

3. **Offline-First Mobile POS & Inventory App (Toko Material Tari Jaya)**
   - **Deskripsi:** Aplikasi kasir mobile yang berjalan 100% offline untuk operasional toko material bangunan, mencakup pencatatan barang masuk/keluar, buku piutang/kasbon pelanggan, laporan laba kotor & arus kas (harian, mingguan, bulanan, tahunan), serta backup/restore Excel (`.xlsx`).
   - **Highlight/Hasil:** Berjalan stabil tanpa ketergantungan internet dan telah dipakai operasional toko selama lebih dari 3 bulan.

4. **LocalVault — 100% Offline Document & Media Utility Suite (Desktop & Mobile)**
   - **Deskripsi:** Aplikasi utilitas lintas perangkat mirip iLovePDF yang berjalan 100% client-side/offline tanpa upload ke server luar (PDF ↔ Word/Excel/PPT, kompresi PDF, konversi batch gambar/HEIC, ganti latar pasfoto, dan watermark dokumen rahasia seperti KTP/KK).
   - **Highlight/Hasil:** Dikomersialkan dengan skema lisensi seumur hidup dan meraih validasi organik 34.500+ tayangan di Threads.

---

## 2. Update Halaman Pengalaman (`/id/pengalaman` & versi `/en` jika tersedia)
Pastikan lini masa pengalaman kerja dan proyek mencerminkan rekam jejak terbaru secara profesional dan konsisten:
- **Full-Stack Developer** (Sistem Telesales & QA Monitoring — Laravel & Microsoft SQL Server).
- **Full-Stack Developer — PT Cakrawala Parama Internasional** (Membangun website profil perusahaan SEO-optimized `cakrawala-internasional.co.id` dan sistem HRIS terintegrasi `goodpeople-hcms.com`).
- **Teaching Assistant (Asisten Dosen) — Akademi Teknik Informatika Tunas Bangsa** (Membimbing pemrograman web PHP, MySQL, dan perancangan sistem).
- **Freelance Full-Stack Web & Mobile Developer** (Membangun aplikasi POS Mobile offline-first untuk UMKM/toko material, sistem web custom, dan produk digital komersial LocalVault).

*(Tambahkan juga section ringkas **"Layanan & Kolaborasi Freelance"** beserta tombol CTA langsung ke WhatsApp agar pengunjung yang tertarik membuat website/aplikasi bisa langsung menghubungi saya).*

---

## 3. Implementasi Technical SEO & Google Search Optimization
Optimalkan struktur SEO on-page dan teknis agar website ini mudah ditemukan di Google untuk kata kunci: **`msyaifulloh`**, **`Muhammad Syaifulloh`**, **`Jasa Pembuatan Website`**, **`Jasa Pembuatan Aplikasi Web & Mobile`**, dan **`Full-Stack Web Developer Jakarta`**:
1. **Metadata Dinamis per Halaman:** Pastikan `<title>`, `<meta name="description">`, `<meta name="keywords">`, dan `<link rel="canonical">` terpasang akurat di setiap rute (`/id`, `/id/galeri`, `/id/pengalaman`, dll.).
2. **Structured Data (JSON-LD Schema):**
   - Tambahkan `Person` schema untuk entitas **Muhammad Syaifulloh (Syaiful)** lengkap dengan `sameAs` (GitHub, LinkedIn, Threads/Instagram) dan `jobTitle` (Full-Stack Web Developer).
   - Tambahkan `ProfessionalService` / `WebSite` schema untuk layanan jasa pembuatan website & aplikasi agar mesin pencari dan AI Overviews mudah merangkum profil serta layanan saya.
3. **Sitemap & Robots:** Pastikan `sitemap.xml` dan `robots.txt` terkonfigurasi dengan benar dan mencakup seluruh halaman publik.
4. **Google Analytics / Search Console Ready:** Siapkan integrasi tag Google Analytics (GA4) atau tempat konfigurasi environment variable untuk ID analitik agar trafik pengunjung mudah dipantau.

---

## 4. Social Media & WhatsApp Rich Link Preview (Open Graph & Twitter Cards)
Ketika link `https://www.msyaifulloh.my.id` (maupun sub-halaman `/id/galeri` dan `/id/pengalaman`) dibagikan ke **WhatsApp, LinkedIn, Instagram, atau Threads**, pastikan muncul kartu preview yang meyakinkan calon klien:
1. Tambahkan tag lengkap **Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`)** dan **Twitter Card (`summary_large_image`)**.
2. Buat atau konfigurasikan gambar preview khusus berukuran **1200x630 px** (`og-image.png`) dengan desain profesional bertema brand portofolio (menampilkan nama **Muhammad Syaifulloh — Full-Stack Web & Mobile Developer**, ringkasan keahlian *Custom Web Apps, HRIS, POS, & SEO-Optimized Websites*, dan domain `msyaifulloh.my.id`).
3. Pastikan file gambar `og-image` dapat diakses publik secara cepat tanpa terblokir oleh middleware autentikasi atau `robots.txt` agar WhatsApp selalu merender thumbnail-nya.

---

## Instruksi Eksekusi
1. Periksa dulu file-file yang relevan di codebase sebelum melakukan perubahan.
2. Sesuaikan gaya visual, tipografi, dan komponen UI dengan desain yang sudah ada agar tetap konsisten dan responsif di mobile maupun desktop.
3. Setelah selesai, berikan ringkasan file apa saja yang diubah dan cara memverifikasi preview WhatsApp/Open Graph setelah deploy.