import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://www.msyaifulloh.my.id';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(TEMPLATE_PATH, 'utf-8');

const routes = [
  // Main ID & EN pages
  {
    path: 'id/beranda',
    title: 'Muhammad Syaifulloh (msyaifulloh) — Full-Stack Web Developer Jakarta',
    description:
      'Portofolio resmi Muhammad Syaifulloh (Syaiful). Jasa Pembuatan Website SEO-optimized, Jasa Pembuatan Aplikasi Web & Mobile (HRIS, POS Offline, Custom CMS) berbasis Laravel & React di Jakarta.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'id/tentang',
    title: 'Tentang Muhammad Syaifulloh — Full-Stack Web & Mobile Developer',
    description:
      'Profil Muhammad Syaifulloh, Full-Stack Web Developer Jakarta (Laravel & ReactJS), Asisten Dosen, dan arsitek sistem informasi manajemen yang aman dan scalable.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'id/keahlian',
    title: 'Keahlian Teknis — Muhammad Syaifulloh (Laravel, React, TypeScript, SQL)',
    description:
      'Kompetensi teknis Muhammad Syaifulloh dalam pengembangan web & mobile: Laravel 12, React, TypeScript, Vue.js, MySQL, Microsoft SQL Server, dan Technical SEO.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'id/pengalaman',
    title: 'Pengalaman & Layanan Jasa Pembuatan Website — Muhammad Syaifulloh',
    description:
      'Rekam jejak Full-Stack Developer Muhammad Syaifulloh (Telesales & QA Monitoring, PT Cakrawala Parama Internasional, Asisten Dosen, Freelance) & layanan jasa pembuatan website/aplikasi.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'id/galeri',
    title: 'Galeri Proyek & Studi Kasus — Muhammad Syaifulloh (msyaifulloh)',
    description:
      'Showcase portofolio Muhammad Syaifulloh: Corporate Website & Bilingual CMS (cakrawala-internasional.co.id), Enterprise HRIS (goodpeople-hcms.com), Offline Mobile POS, dan LocalVault.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'id/kontak',
    title: 'Kontak & Konsultasi Proyek — Muhammad Syaifulloh',
    description:
      'Hubungi Muhammad Syaifulloh untuk Jasa Pembuatan Website, Jasa Pembuatan Aplikasi Web & Mobile, audit arsitektur sistem, atau kolaborasi proyek di Jakarta & Remote.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'en/home',
    title: 'Muhammad Syaifulloh (msyaifulloh) — Full-Stack Web Developer Jakarta',
    description:
      'Official portfolio of Muhammad Syaifulloh (Syaiful). Full-Stack Web & Mobile Developer in Jakarta specializing in SEO-optimized websites, Enterprise HRIS, Offline POS, and Custom CMS.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'en/about',
    title: 'About Muhammad Syaifulloh — Full-Stack Web & Mobile Developer',
    description:
      'Background of Muhammad Syaifulloh, Full-Stack Web Developer in Jakarta (Laravel & ReactJS), Academic Teaching Assistant, and scalable management system architect.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'en/skills',
    title: 'Technical Stack — Muhammad Syaifulloh (Laravel, React, TypeScript, SQL)',
    description:
      'Verified technical competencies of Muhammad Syaifulloh across Laravel 12, React, TypeScript, Vue.js, MySQL, Microsoft SQL Server, and Technical SEO.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'en/experience',
    title: 'Experience & Freelance Services — Muhammad Syaifulloh',
    description:
      'Work trajectory of Muhammad Syaifulloh (Telesales & QA Monitoring, PT Cakrawala Parama Internasional, Teaching Assistant, Freelance) & custom web/mobile development services.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'en/gallery',
    title: 'Project Showcase & Case Studies — Muhammad Syaifulloh (msyaifulloh)',
    description:
      'Featured case studies by Muhammad Syaifulloh: Corporate Bilingual CMS (cakrawala-internasional.co.id), Enterprise HRIS (goodpeople-hcms.com), Offline Mobile POS, and LocalVault.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
  {
    path: 'en/contact',
    title: 'Contact & Project Inquiry — Muhammad Syaifulloh',
    description:
      'Get in touch with Muhammad Syaifulloh for custom web & mobile application development, technical SEO websites, or system architecture consulting.',
    image: `${SITE_URL}/og-image.png`,
    imageType: 'image/png',
  },
];

const galleryProjects = [
  {
    slug: 'company-profile',
    titleID: 'Corporate Website & Custom Bilingual CMS (cakrawala-internasional.co.id) — M. Syaifulloh',
    titleEN: 'Corporate Website & Custom Bilingual CMS (cakrawala-internasional.co.id) — M. Syaifulloh',
    descID:
      'Website profil perusahaan dwi-bahasa (ID/EN) dengan Custom Admin CMS untuk artikel, galeri, dan analitik. Teroptimasi SEO teknis hingga muncul otomatis di Google Sitelinks & Google AI Overviews.',
    descEN:
      'Bilingual (ID/EN) corporate website with Custom Admin CMS for articles, gallery, and analytics. Technically SEO-optimized to surface in Google Sitelinks & Google AI Overviews.',
    image: `${SITE_URL}/og/company-profile.jpg`,
    imageType: 'image/jpeg',
  },
  {
    slug: 'hris',
    titleID: 'Enterprise HRIS & Geolocation Payroll System (goodpeople-hcms.com) — M. Syaifulloh',
    titleEN: 'Enterprise HRIS & Geolocation Payroll System (goodpeople-hcms.com) — M. Syaifulloh',
    descID:
      'Sistem HRIS 3 tingkat RBAC (Employee, Admin/HR, Director) dengan absensi validasi GPS geofencing + foto wajah, izin/cuti/reimburse bertingkat, kalender libur nasional, dan payroll otomatis.',
    descEN:
      '3-tier RBAC Enterprise HRIS (Employee, Admin/HR, Director) with GPS geofencing + facial photo attendance, multi-level leave/reimburse approvals, holiday sync, and automated payroll.',
    image: `${SITE_URL}/og/hris.jpg`,
    imageType: 'image/jpeg',
  },
  {
    slug: 'pos',
    titleID: 'Offline-First Mobile POS & Inventory App (Toko Material Tari Jaya) — M. Syaifulloh',
    titleEN: 'Offline-First Mobile POS & Inventory App (Toko Material Tari Jaya) — M. Syaifulloh',
    descID:
      'Aplikasi kasir mobile 100% offline untuk toko material bangunan: barang masuk/keluar, buku piutang/kasbon, laporan laba kotor & arus kas (harian–tahunan), serta backup/restore Excel (.xlsx).',
    descEN:
      '100% offline-first mobile POS app for building materials store: stock in/out, customer receivable ledgers, profit & cashflow reports (daily–yearly), and Excel (.xlsx) backup/restore.',
    image: `${SITE_URL}/og/pos.jpg`,
    imageType: 'image/jpeg',
  },
  {
    slug: 'localvault',
    titleID: 'LocalVault — 100% Offline Document & Media Utility Suite — M. Syaifulloh',
    titleEN: 'LocalVault — 100% Offline Document & Media Utility Suite — M. Syaifulloh',
    descID:
      'Aplikasi utilitas lintas perangkat (Desktop & Mobile) 100% client-side/offline mirip iLovePDF tanpa upload server: PDF ↔ Office, kompresi PDF, konversi batch gambar/HEIC, pasfoto, dan watermark KTP/KK.',
    descEN:
      'Cross-device 100% client-side/offline document & media suite like iLovePDF with zero server uploads: PDF ↔ Office, PDF compression, batch image/HEIC, ID photo background, and watermark.',
    image: `${SITE_URL}/og/localvault.jpg`,
    imageType: 'image/jpeg',
  },
  {
    slug: 'tubel-lpdp',
    titleID: 'Tubel LPDP — Scholarship Progress System — Portofolio M. Syaifulloh',
    titleEN: 'Tubel LPDP — Scholarship Progress System — M. Syaifulloh Portfolio',
    descID:
      'Sistem informasi pengelolaan beasiswa tugas belajar LPDP, monitoring progres akademik per semester, dan verifikasi dokumen terstruktur.',
    descEN:
      'Administrative workflow system managing LPDP scholarship awardees, academic milestone verification, and compliance monitoring.',
    image: `${SITE_URL}/gallery/tubel-lpdp.webp`,
    imageType: 'image/webp',
  },
  {
    slug: 'tpa-masjid',
    titleID: 'Platform Manajemen TPA Masjid Nurul Haq (tpanurhaq.com) — M. Syaifulloh',
    titleEN: 'TPA Masjid Nurul Haq Management Platform (tpanurhaq.com) — M. Syaifulloh',
    descID:
      'Platform web manajemen data santri, pencatatan absensi pengajar, dan monitoring riwayat hafalan Al-Qur’an terintegrasi.',
    descEN:
      'Centralized web portal for student academic records, teaching attendance ledgers, and Quran memorization progress.',
    image: `${SITE_URL}/gallery/tpa_masjid.webp`,
    imageType: 'image/webp',
  },
  {
    slug: 'pellor-trans',
    titleID: 'Pellor Trans Travel — Fleet Booking Platform — M. Syaifulloh',
    titleEN: 'Pellor Trans Travel — Fleet Booking Platform — M. Syaifulloh',
    descID:
      'Portal reservasi armada transportasi dan pemesanan rute perjalanan online dengan kalkulasi tarif dinamis dan cetak tiket digital.',
    descEN:
      'Online travel ticket reservation and fleet logistics portal with automated dynamic route pricing algorithms.',
    image: `${SITE_URL}/gallery/pellor_trans_travel.webp`,
    imageType: 'image/webp',
  },
  {
    slug: 'nyiroro-green',
    titleID: 'Nyi Roro Green — Ocean Pollution Analytics — M. Syaifulloh',
    titleEN: 'Nyi Roro Green — Ocean Pollution Analytics — M. Syaifulloh',
    descID:
      'Modul web analitik dan visualisasi data interaktif untuk pemantauan polusi laut Pantai Selatan dengan prosedur Black Box QA Testing.',
    descEN:
      'Interactive public data visualization portal monitoring coastal marine pollution metrics, verified with Black Box Testing.',
    image: `${SITE_URL}/gallery/nyirorogreen.webp`,
    imageType: 'image/webp',
  },
  {
    slug: 'launtec',
    titleID: 'Launtec Management System — Portofolio M. Syaifulloh',
    titleEN: 'Launtec Management System — M. Syaifulloh Portfolio',
    descID:
      'Aplikasi manajemen operasional laundry modern dengan pelacakan status pesanan real-time, manajemen inventaris, dan cetak invoice digital.',
    descEN:
      'Structured operational management web application featuring real-time order tracking, point-of-sale logging, and digital invoicing.',
    image: `${SITE_URL}/gallery/launtec.webp`,
    imageType: 'image/webp',
  },
];

for (const proj of galleryProjects) {
  routes.push(
    {
      path: `id/galeri/${proj.slug}`,
      title: proj.titleID,
      description: proj.descID,
      image: proj.image,
      imageType: proj.imageType,
    },
    {
      path: `en/gallery/${proj.slug}`,
      title: proj.titleEN,
      description: proj.descEN,
      image: proj.image,
      imageType: proj.imageType,
    }
  );
}

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(route) {
  const url = `${SITE_URL}/${route.path}`;
  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);
  const safeImage = escapeAttr(route.image);
  const safeUrl = escapeAttr(url);

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeUrl}" />`
  );

  // Open Graph
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${safeImage}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${safeImage}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:type" content="${route.imageType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${safeTitle}" />`
  );

  // Twitter
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${safeImage}" />`
  );

  return html;
}

for (const route of routes) {
  const outDir = path.join(DIST_DIR, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), buildRouteHtml(route), 'utf-8');
}

console.log(`Generated ${routes.length} static route HTML files for SEO & OG previews.`);
