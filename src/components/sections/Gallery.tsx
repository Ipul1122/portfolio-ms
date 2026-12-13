import React, { useState, useEffect, useRef, useCallback } from 'react';
import { animate, scrambleText } from 'animejs';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Play,
  Pause,
  Layers,
  ExternalLink,
  Code2,
  Images,
  Target,
  Wrench,
  TrendingUp,
  Link2,
  Check,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Flagship Project Screenshots
import cpHome from '../../img/company-profile/halaman-utama.jpg';
import cpAdmin from '../../img/company-profile/dashboard-admin.jpg';
import cpArticles from '../../img/company-profile/kelola-artikel.jpg';
import cpAi from '../../img/company-profile/ringkasan-ai.jpg';
import cpSeo from '../../img/company-profile/SEO-Optimized Architecture.jpg';

import hrisAdmin from '../../img/hris/dashboard-admin-or-hr.jpg';
import hrisEmp from '../../img/hris/dashboard-karyawan.jpg';
import hrisGeo from '../../img/hris/geolocation-absen-karyawan.jpg';
import hrisHoliday from '../../img/hris/hari-libur.jpg';
import hrisLeave from '../../img/hris/jadwal-izin-cuti-sakit-karyawan.jpg';
import hrisPayroll from '../../img/hris/slip-gaji.jpg';

import posDash from '../../img/aplikasi-pos/dashboard-pos.jpeg';
import posStock from '../../img/aplikasi-pos/kelola-barang-masuk-keluar.jpeg';
import posDebt from '../../img/aplikasi-pos/halaman-utang-piutang.jpeg';
import posReport from '../../img/aplikasi-pos/laporan-harian-mingguan-bulanan-tahunan.jpeg';
import posHistory from '../../img/aplikasi-pos/riwayat-pengeluaran-pemasukkan-barang.jpeg';

import lvApp from '../../img/LocalVault/aplikasi-desktop-mobile-seperti-ILovePDF.jpg';
import lvThreads from '../../img/LocalVault/thread-info-aplikasi-LocalVault.jpeg';

export interface ProjectScreenshot {
  src: string;
  caption: {
    ID: string;
    EN: string;
  };
}

export interface FeaturedProject {
  id: string;
  slug: string;
  title: {
    ID: string;
    EN: string;
  };
  subtitle: string;
  category: {
    ID: string;
    EN: string;
  };
  problem: {
    ID: string;
    EN: string;
  };
  solution: {
    ID: string;
    EN: string;
  };
  result: {
    ID: string;
    EN: string;
  };
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshots: ProjectScreenshot[];
}

export interface GalleryPhoto {
  id: string;
  slug: string;
  image: string;
  title: string;
  category: {
    ID: string;
    EN: string;
  };
  githubUrl?: string;
  liveUrl?: string;
  desc: {
    ID: string;
    EN: string;
  };
  tags: string[];
  screenshots?: ProjectScreenshot[];
}

interface LightboxState {
  title: string;
  category: string;
  screenshots: ProjectScreenshot[];
  activeShotIndex: number;
  desc: string;
  problem?: string;
  solution?: string;
  result?: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  slug?: string;
  carouselIndex?: number;
}

export const Gallery: React.FC = () => {
  const { lang, t, galleryProjectSlug, setGalleryProjectSlug } = useLanguage();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [cardActiveShot, setCardActiveShot] = useState<Record<string, number>>({});
  const [featuredIndex, setFeaturedIndex] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);

  // Responsive dimensions state
  const [spacing, setSpacing] = useState<number>(280);
  const [cardWidth, setCardWidth] = useState<number>(380);

  // Refs
  const sectionRef = useRef<HTMLElement | null>(null);
  const featuredScrollRef = useRef<HTMLDivElement | null>(null);
  const suppressLightboxRef = useRef<boolean>(false);
  const isFeaturedScrollingRef = useRef<boolean>(false);
  const featuredScrollLockTimerRef = useRef<number | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);
  const hasEnteredRef = useRef<boolean>(false);
  const prevLangRef = useRef<string>(lang);
  const autoPlayTimerRef = useRef<number | null>(null);
  const dragStartXRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);

  const featuredProjects: FeaturedProject[] = [
    {
      id: 'cakrawala-cms',
      slug: 'company-profile',
      title: {
        ID: 'Corporate Website & Custom Bilingual CMS',
        EN: 'Corporate Website & Custom Bilingual CMS',
      },
      subtitle: 'cakrawala-internasional.co.id',
      category: {
        ID: 'Web Korporat & Technical SEO',
        EN: 'Corporate Web & Technical SEO',
      },
      problem: {
        ID: 'Perusahaan membutuhkan website profil resmi dwi-bahasa (ID/EN) yang mudah dikelola tim internal tanpa bergantung pada developer, sekaligus mampu bersaing di halaman pertama pencarian Google.',
        EN: 'The company needed an official bilingual (ID/EN) corporate website easily managed by internal staff without developer dependency, while ranking competitively on Google Search.',
      },
      solution: {
        ID: 'Membangun Custom Admin CMS dengan manajemen artikel, kategori, galeri, serta analitik kunjungan pembaca, dipadukan arsitektur Technical SEO (JSON-LD Schema, semantic HTML, sitemap dinamis, dan optimasi Core Web Vitals).',
        EN: 'Built a Custom Admin CMS featuring article, category, gallery, and reader analytics management, paired with Technical SEO architecture (JSON-LD Schema, semantic HTML, dynamic sitemaps, and Core Web Vitals optimization).',
      },
      result: {
        ID: 'Teroptimasi struktur SEO teknis hingga muncul otomatis pada Google Sitelinks dan Google AI Overviews (Ringkasan AI).',
        EN: 'Technically SEO-optimized to automatically surface in Google Sitelinks and Google AI Overviews.',
      },
      tags: ['Laravel 12', 'Vue.js', 'Custom CMS', 'Bilingual ID/EN', 'Technical SEO', 'Analytics'],
      liveUrl: 'https://cakrawala-internasional.co.id',
      githubUrl: 'https://github.com/Ipul1122/compro',
      screenshots: [
        {
          src: cpHome,
          caption: {
            ID: 'Halaman Utama Bilingual (ID/EN)',
            EN: 'Bilingual Landing Page (ID/EN)',
          },
        },
        {
          src: cpSeo,
          caption: {
            ID: 'Google Sitelinks & Arsitektur SEO',
            EN: 'Google Sitelinks & SEO Architecture',
          },
        },
        {
          src: cpAi,
          caption: {
            ID: 'Tampil di Google AI Overviews (Ringkasan AI)',
            EN: 'Featured in Google AI Overviews',
          },
        },
        {
          src: cpAdmin,
          caption: {
            ID: 'Dashboard Admin & Analitik Pembaca',
            EN: 'Admin Dashboard & Reader Analytics',
          },
        },
        {
          src: cpArticles,
          caption: {
            ID: 'Manajemen Artikel & Kategori CMS',
            EN: 'CMS Article & Category Management',
          },
        },
      ],
    },
    {
      id: 'goodpeople-hris',
      slug: 'hris',
      title: {
        ID: 'Enterprise HRIS & Geolocation Payroll System',
        EN: 'Enterprise HRIS & Geolocation Payroll System',
      },
      subtitle: 'goodpeople-hcms.com',
      category: {
        ID: 'Enterprise HRIS & Payroll',
        EN: 'Enterprise HRIS & Payroll',
      },
      problem: {
        ID: 'Proses absensi manual, pengajuan cuti/reimburse yang tersebar, dan rekapitulasi gaji bulanan memakan waktu lama serta rentan terhadap selisih data kehadiran dan lokasi karyawan.',
        EN: 'Manual attendance logs, scattered leave/reimburse requests, and monthly payroll recaps were time-consuming and prone to attendance and location discrepancies.',
      },
      solution: {
        ID: 'Merancang sistem HRIS 3 tingkat RBAC (Employee, Admin/HR, Director) dengan absensi validasi GPS geofencing + foto wajah, alur pengajuan izin/cuti/reimburse bertingkat, sinkronisasi kalender libur nasional & shift, serta mesin kalkulasi payroll otomatis.',
        EN: 'Architected a 3-tier RBAC HRIS (Employee, Admin/HR, Director) with GPS geofencing + facial photo validation, multi-level leave/reimburse approvals, national holiday & shift sync, and an automated payroll calculation engine.',
      },
      result: {
        ID: 'Digunakan aktif dalam operasional harian perusahaan untuk mengotomatiskan rekap absensi dan penggajian secara akurat.',
        EN: 'Actively used in daily company operations to automate attendance recaps and accurate payroll processing.',
      },
      tags: ['Laravel 12', 'React', 'TypeScript', '3-Tier RBAC', 'GPS Geofencing', 'Automated Payroll'],
      liveUrl: 'https://goodpeople-hcms.com',
      githubUrl: 'https://github.com/Ipul1122/absensi-karyawan',
      screenshots: [
        {
          src: hrisAdmin,
          caption: {
            ID: 'Dashboard Admin / HR & Monitoring Kehadiran',
            EN: 'Admin / HR Dashboard & Attendance Monitoring',
          },
        },
        {
          src: hrisEmp,
          caption: {
            ID: 'Dashboard Karyawan & Ringkasan Shift',
            EN: 'Employee Dashboard & Shift Summary',
          },
        },
        {
          src: hrisGeo,
          caption: {
            ID: 'Absensi Validasi GPS Geofencing & Foto Wajah',
            EN: 'GPS Geofencing & Facial Photo Attendance',
          },
        },
        {
          src: hrisLeave,
          caption: {
            ID: 'Pengajuan Izin, Cuti & Sakit Bertingkat',
            EN: 'Multi-Level Leave & Permission Requests',
          },
        },
        {
          src: hrisHoliday,
          caption: {
            ID: 'Sinkronisasi Kalender Libur Nasional & Shift',
            EN: 'National Holiday & Shift Calendar Sync',
          },
        },
        {
          src: hrisPayroll,
          caption: {
            ID: 'Perhitungan Payroll & Slip Gaji Otomatis',
            EN: 'Automated Payroll & Digital Payslip',
          },
        },
      ],
    },
    {
      id: 'pos-tari-jaya',
      slug: 'pos',
      title: {
        ID: 'Offline-First Mobile POS & Inventory App',
        EN: 'Offline-First Mobile POS & Inventory App',
      },
      subtitle: 'Toko Material Tari Jaya',
      category: {
        ID: 'Mobile POS & Manajemen Inventaris',
        EN: 'Mobile POS & Inventory Management',
      },
      problem: {
        ID: 'Toko material bangunan membutuhkan pencatatan transaksi kasir, stok barang masuk/keluar, dan buku kasbon/piutang pelanggan yang cepat tanpa terganggu koneksi internet yang tidak stabil.',
        EN: 'A building materials store needed fast cashier transactions, incoming/outgoing stock tracking, and customer credit/receivable ledgers without relying on unstable internet.',
      },
      solution: {
        ID: 'Mengembangkan aplikasi kasir mobile 100% offline-first dengan pencatatan barang masuk/keluar, buku piutang/kasbon pelanggan, laporan laba kotor & arus kas (harian, mingguan, bulanan, tahunan), serta fitur backup/restore Excel (.xlsx).',
        EN: 'Developed a 100% offline-first mobile POS app featuring stock in/out logging, customer credit/receivable books, gross profit & cashflow reports (daily, weekly, monthly, yearly), and Excel (.xlsx) backup/restore.',
      },
      result: {
        ID: 'Berjalan stabil tanpa ketergantungan internet dan telah dipakai operasional toko selama lebih dari 3 bulan.',
        EN: 'Runs reliably with zero internet dependency and has been used in daily store operations for over 3 months.',
      },
      tags: ['Offline-First Mobile', 'POS & Kasir', 'Inventory', 'Piutang/Kasbon', 'Excel (.xlsx) Export'],
      screenshots: [
        {
          src: posDash,
          caption: {
            ID: 'Dashboard Kasir & Ringkasan Penjualan',
            EN: 'POS Dashboard & Sales Summary',
          },
        },
        {
          src: posStock,
          caption: {
            ID: 'Kelola Barang Masuk & Keluar',
            EN: 'Incoming & Outgoing Inventory Management',
          },
        },
        {
          src: posDebt,
          caption: {
            ID: 'Buku Utang & Piutang (Kasbon) Pelanggan',
            EN: 'Customer Receivables & Credit Ledger',
          },
        },
        {
          src: posReport,
          caption: {
            ID: 'Laporan Harian, Mingguan, Bulanan & Tahunan',
            EN: 'Daily, Weekly, Monthly & Annual Reports',
          },
        },
        {
          src: posHistory,
          caption: {
            ID: 'Riwayat Arus Kas & Backup/Restore Excel (.xlsx)',
            EN: 'Cashflow History & Excel (.xlsx) Backup/Restore',
          },
        },
      ],
    },
    {
      id: 'localvault-suite',
      slug: 'localvault',
      title: {
        ID: 'LocalVault — 100% Offline Document & Media Utility Suite',
        EN: 'LocalVault — 100% Offline Document & Media Utility Suite',
      },
      subtitle: 'Desktop & Mobile Commercial Product',
      category: {
        ID: 'Produk Digital & Utilitas Offline',
        EN: 'Commercial Digital Product & Offline Utility',
      },
      problem: {
        ID: 'Banyak pengguna khawatir mengunggah dokumen sensitif (KTP, KK, kontrak) ke layanan PDF online seperti iLovePDF karena risiko kebocoran privasi data serta batasan kuota file.',
        EN: 'Users hesitate to upload sensitive documents (ID cards, family cards, contracts) to online PDF tools like iLovePDF due to data privacy risks and file limits.',
      },
      solution: {
        ID: 'Membangun suite utilitas lintas perangkat (Desktop & Mobile) yang memproses seluruh file 100% client-side/offline tanpa upload ke server luar: PDF ↔ Word/Excel/PPT, kompresi PDF, konversi batch gambar/HEIC, ganti latar pasfoto, dan watermark dokumen rahasia.',
        EN: 'Built a cross-device utility suite (Desktop & Mobile) processing 100% client-side/offline with zero server uploads: PDF ↔ Word/Excel/PPT, PDF compression, batch image/HEIC conversion, ID photo background replacement, and confidential document watermarking.',
      },
      result: {
        ID: 'Dikomersialkan dengan skema lisensi seumur hidup (lifetime license) dan meraih validasi organik 34.500+ tayangan di Threads.',
        EN: 'Commercialized under a lifetime license model and achieved 34,500+ organic views validation on Threads.',
      },
      tags: ['100% Client-Side', 'Offline PDF Suite', 'Desktop & Mobile', 'Image/HEIC Batch', 'Lifetime License'],
      screenshots: [
        {
          src: lvApp,
          caption: {
            ID: 'Antarmuka LocalVault — Utilitas Dokumen & Media Offline',
            EN: 'LocalVault UI — Offline Document & Media Suite',
          },
        },
        {
          src: lvThreads,
          caption: {
            ID: 'Validasi Organik 34.500+ Tayangan di Threads',
            EN: '34,500+ Organic Views Validation on Threads',
          },
        },
      ],
    },
  ];

  const galleryPhotos: GalleryPhoto[] = [
    {
      id: 'pt-cakrawala',
      slug: 'company-profile',
      title: 'Corporate Website & CMS (cakrawala-internasional.co.id)',
      image: cpHome,
      liveUrl: 'https://cakrawala-internasional.co.id',
      githubUrl: 'https://github.com/Ipul1122/compro',
      category: {
        ID: 'Web Korporat & Technical SEO',
        EN: 'Corporate Web & Technical SEO',
      },
      tags: ['Laravel 12', 'Vue.js', 'Custom CMS', 'Technical SEO', 'AI Overviews'],
      desc: {
        ID: 'Website profil perusahaan dwi-bahasa (ID/EN) dengan Custom Admin CMS dan struktur SEO teknis hingga muncul pada Google Sitelinks & Google AI Overviews.',
        EN: 'Bilingual corporate profile website with Custom Admin CMS and Technical SEO architecture featured in Google Sitelinks & Google AI Overviews.',
      },
      screenshots: featuredProjects[0].screenshots,
    },
    {
      id: 'presensi',
      slug: 'hris',
      title: 'Enterprise HRIS & Payroll (goodpeople-hcms.com)',
      image: hrisAdmin,
      liveUrl: 'https://goodpeople-hcms.com',
      githubUrl: 'https://github.com/Ipul1122/absensi-karyawan',
      category: {
        ID: 'Enterprise HRIS & Geolokasi',
        EN: 'Enterprise HRIS & Geolocation',
      },
      tags: ['Laravel 12', 'React', 'TypeScript', 'GPS Geofencing', 'Payroll'],
      desc: {
        ID: 'Sistem HRIS 3 tingkat RBAC dengan absensi GPS geofencing + foto wajah, pengajuan cuti/reimburse bertingkat, dan kalkulasi payroll otomatis.',
        EN: '3-tier RBAC HRIS with GPS geofencing + facial attendance, multi-level leave/reimburse approvals, and automated payroll calculations.',
      },
      screenshots: featuredProjects[1].screenshots,
    },
    {
      id: 'pos-tari-jaya-slide',
      slug: 'pos',
      title: 'Offline-First Mobile POS (Toko Material Tari Jaya)',
      image: posDash,
      category: {
        ID: 'Mobile POS & Inventaris Offline',
        EN: 'Offline Mobile POS & Inventory',
      },
      tags: ['Offline-First', 'Mobile POS', 'Inventory', 'Kasbon', 'Excel Export'],
      desc: {
        ID: 'Aplikasi kasir mobile 100% offline untuk toko material bangunan lengkap dengan buku piutang, laporan laba kotor & arus kas, serta backup Excel (.xlsx).',
        EN: '100% offline mobile POS app for building materials store with receivable ledgers, profit & cashflow reports, and Excel (.xlsx) backup.',
      },
      screenshots: featuredProjects[2].screenshots,
    },
    {
      id: 'localvault-slide',
      slug: 'localvault',
      title: 'LocalVault — Offline Document & Media Suite',
      image: lvApp,
      category: {
        ID: 'Produk Digital & Utilitas Offline',
        EN: 'Digital Product & Offline Utility',
      },
      tags: ['100% Offline', 'PDF Suite', 'Desktop & Mobile', '34.5K+ Views'],
      desc: {
        ID: 'Suite utilitas dokumen & media lintas perangkat 100% client-side tanpa upload server, meraih validasi organik 34.500+ tayangan di Threads.',
        EN: 'Cross-device 100% client-side document & media suite with zero server uploads, achieving 34,500+ organic views on Threads.',
      },
      screenshots: featuredProjects[3].screenshots,
    },
    {
      id: 'tubel-lpdp',
      slug: 'tubel-lpdp',
      title: 'Tubel LPDP — Scholarship Progress System',
      image: '/gallery/tubel-lpdp.webp',
      githubUrl: 'https://github.com/Ipul1122/lpdp-app',
      category: {
        ID: 'Sistem Monitoring Tugas Belajar',
        EN: 'Scholarship Monitoring Portal',
      },
      tags: ['Laravel', 'MySQL', 'Admin Portal', 'Blade', 'Tailwind CSS'],
      desc: {
        ID: 'Sistem informasi pengelolaan beasiswa tugas belajar LPDP, monitoring progres akademik per semester, dan verifikasi dokumen terstruktur.',
        EN: 'Administrative workflow system managing LPDP scholarship awardees, academic milestone verification, and compliance monitoring.',
      },
    },
    {
      id: 'tpa-masjid',
      slug: 'tpa-masjid',
      title: 'Platform Manajemen TPA Masjid Nurul Haq',
      image: '/gallery/tpa_masjid.webp',
      githubUrl: 'https://github.com/Ipul1122/management-presensi-',
      category: {
        ID: 'Platform Edukasi & Presensi Santri',
        EN: 'Educational & Student Platform',
      },
      tags: ['Laravel 12', 'MySQL', 'Tailwind CSS', 'tpanurhaq.com', 'Blade'],
      desc: {
        ID: 'Platform web manajemen data santri, pencatatan absensi pengajar, dan monitoring riwayat hafalan Al-Qur’an terintegrasi (tpanurhaq.com).',
        EN: 'Centralized web portal for student academic records, teaching attendance ledgers, and Quran memorization progress at tpanurhaq.com.',
      },
    },
    {
      id: 'pellor-trans',
      slug: 'pellor-trans',
      title: 'Pellor Trans Travel — Fleet Booking Platform',
      image: '/gallery/pellor_trans_travel.webp',
      githubUrl: 'https://github.com/Ipul1122/pellortranstravel.io',
      category: {
        ID: 'Platform Booking & Transportasi',
        EN: 'Travel & Booking Platform',
      },
      tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'Booking Engine'],
      desc: {
        ID: 'Portal reservasi armada transportasi dan pemesanan rute perjalanan online dengan kalkulasi tarif dinamis dan cetak tiket digital.',
        EN: 'Online travel ticket reservation and fleet logistics portal with automated dynamic route pricing algorithms.',
      },
    },
    {
      id: 'nyiroro-green',
      slug: 'nyiroro-green',
      title: 'Nyi Roro Green — Ocean Pollution Analytics',
      image: '/gallery/nyirorogreen.webp',
      githubUrl: 'https://github.com/Ipul1122/Nyi_Roro_Green',
      category: {
        ID: 'Visualisasi Data & Riset Lingkungan',
        EN: 'Environmental Data Analytics',
      },
      tags: ['Laravel 12', 'Data Analytics', 'Blade', 'QA Testing', 'Charts'],
      desc: {
        ID: 'Modul web analitik dan visualisasi data interaktif untuk pemantauan polusi laut Pantai Selatan dengan prosedur Black Box QA Testing.',
        EN: 'Interactive public data visualization portal monitoring coastal marine pollution metrics, verified with Black Box Testing.',
      },
    },
    {
      id: 'launtec',
      slug: 'launtec',
      title: 'Launtec Management System',
      image: '/gallery/launtec.webp',
      githubUrl: 'https://github.com/Ipul1122/launtec',
      category: {
        ID: 'Sistem Operasional SaaS',
        EN: 'SaaS Operations System',
      },
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST API'],
      desc: {
        ID: 'Aplikasi manajemen operasional laundry modern dengan pelacakan status pesanan real-time, manajemen inventaris, dan cetak invoice digital.',
        EN: 'Structured operational management web application featuring real-time order tracking, point-of-sale logging, and digital invoicing.',
      },
    },
  ];

  const totalItems = galleryPhotos.length;

  // Responsive spacing and card dimensions
  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardWidth(Math.min(270, Math.floor(width * 0.72)));
        setSpacing(Math.min(180, Math.floor(width * 0.48)));
      } else if (width < 1024) {
        setCardWidth(360);
        setSpacing(240);
      } else {
        setCardWidth(440);
        setSpacing(310);
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Header scramble text animation
  const runHeaderScramble = useCallback(() => {
    if (badgeRef.current) {
      animate(badgeRef.current, {
        innerHTML: scrambleText({
          text: t('gallery.overline'),
          chars: 'uppercase',
          cursor: '_',
          duration: 1400,
        }),
      });
    }

    if (headingRef.current) {
      animate(headingRef.current, {
        innerHTML: scrambleText({
          text: t('gallery.title'),
          chars: 'a-zA-Z0-9 &',
          cursor: true,
          duration: 1800,
        }),
      });
    }

    if (descRef.current) {
      animate(descRef.current, {
        innerHTML: scrambleText({
          text: t('gallery.desc'),
          chars: 'a-zA-Z0-9 ',
          cursor: false,
          duration: 1600,
        }),
      });
    }
  }, [t]);

  // Entrance scroll animation
  const triggerEntranceAnimation = useCallback(() => {
    if (hasEnteredRef.current) return;
    hasEnteredRef.current = true;

    const cards = document.querySelectorAll('.curved-flow-card');
    cards.forEach((card, idx) => {
      animate(card, {
        opacity: [0, 1],
        translateY: [40, 0],
        scale: [0.8, 1],
        delay: idx * 80,
        duration: 750,
        easing: 'easeOutCubic',
      });
    });
  }, []);

  // Scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!hasAnimatedRef.current) {
              runHeaderScramble();
              hasAnimatedRef.current = true;
            }
            triggerEntranceAnimation();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [runHeaderScramble, triggerEntranceAnimation]);

  useEffect(() => {
    if (prevLangRef.current !== lang) {
      prevLangRef.current = lang;
      if (hasAnimatedRef.current) {
        runHeaderScramble();
      }
    }
  }, [lang, runHeaderScramble]);

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlay || isDragging || lightbox) {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
      return;
    }

    autoPlayTimerRef.current = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalItems);
    }, 4200);

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [isAutoPlay, isDragging, lightbox, totalItems]);

  const navigateArchiveSlide = (idx: number, pushHistory: boolean = true) => {
    setCurrentIndex(idx);
    const targetPhoto = galleryPhotos[idx];
    if (targetPhoto) {
      suppressLightboxRef.current = true;
      setGalleryProjectSlug(targetPhoto.slug, pushHistory);
    }
  };

  // Next / Prev handlers for carousel
  const handleNext = () => {
    navigateArchiveSlide((currentIndex + 1) % totalItems, true);
  };

  const handlePrev = () => {
    navigateArchiveSlide((currentIndex - 1 + totalItems) % totalItems, true);
  };

  // Drag & Swipe gesture handlers
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    dragStartXRef.current = clientX;
    dragDistanceRef.current = 0;
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(deltaX);
    setDragOffset(deltaX / spacing);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (Math.abs(dragOffset) > 0.25) {
      const step = dragOffset > 0 ? -1 : 1;
      navigateArchiveSlide((currentIndex + step + totalItems) % totalItems, false);
    }
    setDragOffset(0);
  };

  const handleCopyProjectLink = (slug: string) => {
    const galleryBase = lang === 'ID' ? 'galeri' : 'gallery';
    const shareUrl = `${window.location.origin}/${lang.toLowerCase()}/${galleryBase}/${slug}`;
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug((prev) => (prev === slug ? null : prev)), 2000);
    });
  };

  const openFeaturedLightbox = (project: FeaturedProject, shotIndex: number = 0, syncUrl: boolean = true) => {
    if (syncUrl) {
      setGalleryProjectSlug(project.slug, true);
    }
    setLightbox({
      title: `${project.title[lang]} (${project.subtitle})`,
      category: project.category[lang],
      screenshots: project.screenshots,
      activeShotIndex: shotIndex,
      desc: project.result[lang],
      problem: project.problem[lang],
      solution: project.solution[lang],
      result: project.result[lang],
      tags: project.tags,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      slug: project.slug,
    });
  };

  const closeLightbox = () => {
    setLightbox(null);
    setGalleryProjectSlug(null, true);
  };

  // Clicking ANY carousel card opens the lightbox
  const handleCardClick = (photo: GalleryPhoto, index: number, syncUrl: boolean = true) => {
    if (dragDistanceRef.current > 8) return;
    setCurrentIndex(index);
    if (syncUrl) {
      setGalleryProjectSlug(photo.slug, true);
    }
    const shots: ProjectScreenshot[] =
      photo.screenshots && photo.screenshots.length > 0
        ? photo.screenshots
        : [
            {
              src: photo.image,
              caption: { ID: photo.title, EN: photo.title },
            },
          ];

    setLightbox({
      title: photo.title,
      category: photo.category[lang],
      screenshots: shots,
      activeShotIndex: 0,
      desc: photo.desc[lang],
      tags: photo.tags,
      githubUrl: photo.githubUrl,
      liveUrl: photo.liveUrl,
      slug: photo.slug,
      carouselIndex: index,
    });
  };

  // Sync deep-linked gallery project URL (e.g. /id/galeri/hris or /en/gallery/hris)
  useEffect(() => {
    if (!galleryProjectSlug) {
      setLightbox(null);
      return;
    }

    const shouldSkipLightbox = suppressLightboxRef.current;
    suppressLightboxRef.current = false;
    if (shouldSkipLightbox) {
      return;
    }

    const normalized = galleryProjectSlug.toLowerCase();
    const featuredIdx = featuredProjects.findIndex(
      (p) => p.slug === normalized || p.id === normalized
    );
    if (featuredIdx !== -1) {
      setFeaturedIndex(featuredIdx);
      if (featuredScrollRef.current) {
        isFeaturedScrollingRef.current = true;
        if (featuredScrollLockTimerRef.current) {
          window.clearTimeout(featuredScrollLockTimerRef.current);
        }
        featuredScrollLockTimerRef.current = window.setTimeout(() => {
          isFeaturedScrollingRef.current = false;
        }, 650);
        featuredScrollRef.current.scrollTo({
          left: featuredIdx * featuredScrollRef.current.clientWidth,
          behavior: 'smooth',
        });
      }
      openFeaturedLightbox(featuredProjects[featuredIdx], 0, false);
      return;
    }

    const archiveIdx = galleryPhotos.findIndex(
      (p) => p.slug === normalized || p.id === normalized
    );
    if (archiveIdx !== -1) {
      dragDistanceRef.current = 0;
      handleCardClick(galleryPhotos[archiveIdx], archiveIdx, false);
    }
  }, [galleryProjectSlug, lang]);

  const navigateFeaturedSlide = (idx: number, pushHistory: boolean = true) => {
    isFeaturedScrollingRef.current = true;
    if (featuredScrollLockTimerRef.current) {
      window.clearTimeout(featuredScrollLockTimerRef.current);
    }
    featuredScrollLockTimerRef.current = window.setTimeout(() => {
      isFeaturedScrollingRef.current = false;
    }, 650);

    setFeaturedIndex(idx);
    if (featuredScrollRef.current) {
      featuredScrollRef.current.scrollTo({
        left: idx * featuredScrollRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
    const targetProject = featuredProjects[idx];
    if (targetProject) {
      suppressLightboxRef.current = true;
      setGalleryProjectSlug(targetProject.slug, pushHistory);
    }
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox) {
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
        return;
      }

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        if (lightbox.screenshots.length > 1) {
          setLightbox((prev) =>
            prev
              ? { ...prev, activeShotIndex: (prev.activeShotIndex + 1) % prev.screenshots.length }
              : null
          );
        } else if (typeof lightbox.carouselIndex === 'number') {
          const nextIdx = (lightbox.carouselIndex + 1) % totalItems;
          handleCardClick(galleryPhotos[nextIdx], nextIdx);
        }
      } else if (e.key === 'ArrowLeft') {
        if (lightbox.screenshots.length > 1) {
          setLightbox((prev) =>
            prev
              ? {
                  ...prev,
                  activeShotIndex:
                    (prev.activeShotIndex - 1 + prev.screenshots.length) %
                    prev.screenshots.length,
                }
              : null
          );
        } else if (typeof lightbox.carouselIndex === 'number') {
          const prevIdx = (lightbox.carouselIndex - 1 + totalItems) % totalItems;
          handleCardClick(galleryPhotos[prevIdx], prevIdx);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, totalItems]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative py-20 sm:py-28 lg:py-32 px-4 sm:px-8 lg:px-12 bg-[#FDFBF7] border-t border-[#E2DDD5] overflow-hidden select-none scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#E2DDD5]">
          <div className="max-w-2xl">
            {/* Overline Badge */}
            <div
              className="flex items-center gap-2 mb-3 cursor-pointer group w-fit"
              onClick={runHeaderScramble}
              title="Click to replay scramble"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#C25E3E] group-hover:scale-125 transition-transform" />
              <span
                ref={badgeRef}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#78716C] font-semibold group-hover:text-[#C25E3E] transition-colors"
              >
                {t('gallery.overline')}
              </span>
            </div>

            {/* Main Heading */}
            <h2
              ref={headingRef}
              onClick={runHeaderScramble}
              className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1E1E1E] leading-[1.15] tracking-tight cursor-pointer"
            >
              {t('gallery.title')}
            </h2>
          </div>

          {/* Description */}
          <div className="mt-4 md:mt-0 max-w-sm">
            <p
              ref={descRef}
              className="text-xs sm:text-sm text-[#78716C] font-mono leading-relaxed"
            >
              {t('gallery.desc')}
            </p>
          </div>
        </div>

        {/* 4 Flagship Case Studies Carousel */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C25E3E]" />
              <h3 className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#1E1E1E] font-bold">
                {lang === 'ID'
                  ? '4 Proyek Unggulan & Studi Kasus'
                  : '4 Flagship Projects & Case Studies'}
              </h3>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-xs font-mono text-[#78716C] mr-1">
                {featuredIndex + 1} / {featuredProjects.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = (featuredIndex - 1 + featuredProjects.length) % featuredProjects.length;
                  navigateFeaturedSlide(next, true);
                }}
                className="p-2 rounded-full bg-[#F4F0EA] hover:bg-[#1E1E1E] text-[#1E1E1E] hover:text-[#FDFBF7] border border-[#E2DDD5] transition-colors cursor-pointer"
                aria-label="Previous featured project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = (featuredIndex + 1) % featuredProjects.length;
                  navigateFeaturedSlide(next, true);
                }}
                className="p-2 rounded-full bg-[#F4F0EA] hover:bg-[#1E1E1E] text-[#1E1E1E] hover:text-[#FDFBF7] border border-[#E2DDD5] transition-colors cursor-pointer"
                aria-label="Next featured project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Scrollable Carousel Viewport */}
          <div
            ref={featuredScrollRef}
            onScroll={(e) => {
              if (isFeaturedScrollingRef.current) return;
              const el = e.currentTarget;
              if (el.clientWidth > 0) {
                const idx = Math.round(el.scrollLeft / el.clientWidth);
                if (idx !== featuredIndex && idx >= 0 && idx < featuredProjects.length) {
                  setFeaturedIndex(idx);
                  suppressLightboxRef.current = true;
                  setGalleryProjectSlug(featuredProjects[idx].slug, false);
                }
              }
            }}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-3xl border border-[#E2DDD5] bg-[#FDFBF7] shadow-warm-sm"
            style={{ scrollbarWidth: 'none' }}
          >
            {featuredProjects.map((project, projectIdx) => {
                const activeShotIdx = cardActiveShot[project.id] ?? 0;
                const activeShot = project.screenshots[activeShotIdx] || project.screenshots[0];

                return (
                  <article
                    key={project.id}
                    className="w-full flex-shrink-0 snap-start grid grid-cols-1 lg:grid-cols-12"
                  >
                    {/* Left: Primary Screenshot + Thumbnail Strip */}
                    <div className="lg:col-span-6 flex flex-col bg-[#F4F0EA]/60 border-b lg:border-b-0 lg:border-r border-[#E2DDD5]">
                      <div className="relative bg-[#1E1E1E] aspect-[16/10] lg:flex-1 overflow-hidden group">
                        <img
                          src={activeShot.src}
                          alt={`${project.title[lang]} — ${activeShot.caption[lang]}`}
                          loading="lazy"
                          onClick={() => openFeaturedLightbox(project, activeShotIdx)}
                          className="w-full h-full object-cover object-top cursor-pointer transition-transform duration-500 group-hover:scale-[1.03]"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                          <span className="px-2.5 py-1 rounded-full bg-[#1E1E1E]/85 backdrop-blur-md text-[#FDFBF7] border border-white/15 text-[11px] font-mono font-semibold">
                            0{projectIdx + 1} • {project.category[lang]}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#1E1E1E]/85 backdrop-blur-md text-[#FDFBF7] border border-white/15 text-[11px] font-mono flex items-center gap-1.5">
                            <Images className="w-3 h-3 text-[#C25E3E]" />
                            {activeShotIdx + 1}/{project.screenshots.length}
                          </span>
                        </div>

                        {/* Lightbox Trigger */}
                        <button
                          type="button"
                          onClick={() => openFeaturedLightbox(project, activeShotIdx)}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1E1E1E]/90 hover:bg-[#C25E3E] text-[#FDFBF7] text-[11px] font-mono font-semibold border border-white/20 shadow-lg transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>{lang === 'ID' ? 'Perbesar' : 'Lightbox'}</span>
                        </button>
                      </div>

                      {/* Thumbnail Strip */}
                      <div className="px-4 py-2.5 bg-[#EFEAE2] border-t border-[#E2DDD5] flex items-center gap-2 overflow-x-auto">
                        {project.screenshots.map((shot, sIdx) => {
                          const isActive = sIdx === activeShotIdx;
                          return (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() =>
                                setCardActiveShot((prev) => ({ ...prev, [project.id]: sIdx }))
                              }
                              title={shot.caption[lang]}
                              className={`relative w-14 h-10 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                                isActive
                                  ? 'border-[#C25E3E] ring-2 ring-[#C25E3E]/25 scale-105'
                                  : 'border-transparent opacity-70 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={shot.src}
                                alt={shot.caption[lang]}
                                loading="lazy"
                                className="w-full h-full object-cover object-top"
                              />
                            </button>
                          );
                        })}
                        <span className="ml-auto text-[11px] font-mono text-[#78716C] truncate pl-2">
                          {activeShot.caption[lang]}
                        </span>
                      </div>
                    </div>

                    {/* Right: Case Study Body */}
                    <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4 bg-[#FDFBF7]">
                      <div className="space-y-3.5">
                        <div>
                          <p className="text-xs font-mono text-[#C25E3E] font-semibold mb-1">
                            {project.subtitle}
                          </p>
                          <h4 className="font-sans font-bold text-xl sm:text-2xl text-[#1E1E1E] leading-snug">
                            {project.title[lang]}
                          </h4>
                        </div>

                        {/* Masalah -> Solusi Teknis -> Hasil */}
                        <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                          <div className="p-2.5 sm:p-3 rounded-2xl bg-[#F4F0EA]/70 border border-[#E2DDD5]/80">
                            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-bold text-[#1E1E1E] mb-0.5">
                              <Target className="w-3.5 h-3.5 text-[#C25E3E]" />
                              <span>{lang === 'ID' ? 'Masalah' : 'Challenge'}</span>
                            </div>
                            <p className="text-[#5A5551]">{project.problem[lang]}</p>
                          </div>

                          <div className="p-2.5 sm:p-3 rounded-2xl bg-[#F4F0EA]/70 border border-[#E2DDD5]/80">
                            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-bold text-[#1E1E1E] mb-0.5">
                              <Wrench className="w-3.5 h-3.5 text-[#C25E3E]" />
                              <span>{lang === 'ID' ? 'Solusi Teknis' : 'Technical Solution'}</span>
                            </div>
                            <p className="text-[#5A5551]">{project.solution[lang]}</p>
                          </div>

                          <div className="p-2.5 sm:p-3 rounded-2xl bg-[#C25E3E]/10 border border-[#C25E3E]/25">
                            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-bold text-[#C25E3E] mb-0.5">
                              <TrendingUp className="w-3.5 h-3.5" />
                              <span>{lang === 'ID' ? 'Hasil & Fitur Utama' : 'Impact & Key Results'}</span>
                            </div>
                            <p className="text-[#1E1E1E] font-medium">{project.result[lang]}</p>
                          </div>
                        </div>
                      </div>

                      {/* Footer: Tags & Actions */}
                      <div className="pt-3 border-t border-[#E2DDD5] space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F4F0EA] text-[#1E1E1E] border border-[#E2DDD5]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openFeaturedLightbox(project, activeShotIdx)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E1E1E] hover:bg-[#C25E3E] text-[#FDFBF7] text-xs font-mono font-semibold transition-colors cursor-pointer"
                          >
                            <Images className="w-3.5 h-3.5" />
                            <span>
                              {lang === 'ID'
                                ? `Preview (${project.screenshots.length} Gambar)`
                                : `Preview (${project.screenshots.length} Shots)`}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyProjectLink(project.slug)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F0EA] hover:bg-[#E2DDD5] text-[#1E1E1E] border border-[#E2DDD5] text-xs font-mono font-semibold transition-colors cursor-pointer"
                          >
                            {copiedSlug === project.slug ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-700">
                                  {lang === 'ID' ? 'Link Tersalin' : 'Copied!'}
                                </span>
                              </>
                            ) : (
                              <>
                                <Link2 className="w-3.5 h-3.5 text-[#C25E3E]" />
                                <span>{lang === 'ID' ? 'Salin Link' : 'Copy Link'}</span>
                              </>
                            )}
                          </button>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F4F0EA] hover:bg-[#E2DDD5] text-[#1E1E1E] border border-[#E2DDD5] text-xs font-mono font-semibold transition-colors"
                            >
                              <span>{lang === 'ID' ? 'Kunjungi Situs' : 'Live Site'}</span>
                              <ExternalLink className="w-3.5 h-3.5 text-[#C25E3E]" />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDFBF7] hover:bg-[#F4F0EA] text-[#6E6A67] hover:text-[#1E1E1E] border border-[#E2DDD5] text-xs font-mono transition-colors"
                            >
                              <Code2 className="w-3.5 h-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
          </div>

          {/* Minimal Pagination Dots */}
          <div className="flex items-center justify-center gap-2">
            {featuredProjects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => navigateFeaturedSlide(idx, true)}
                title={proj.title[lang]}
                aria-label={`Slide ${idx + 1}: ${proj.slug}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  featuredIndex === idx
                    ? 'w-7 bg-[#C25E3E]'
                    : 'w-2 bg-[#E2DDD5] hover:bg-[#A8A29E]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3D Curved Flow Carousel Arena (Visual Archive) */}
        <div className="pt-6 border-t border-[#E2DDD5]/80 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#C25E3E]" />
              <h3 className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#1E1E1E] font-bold">
                {lang === 'ID' ? 'Arsip Visual & Proyek Lainnya' : 'Visual Archive & More Projects'}
              </h3>
            </div>
          </div>

          <div
            className="relative w-full flex flex-col items-center justify-center touch-pan-y"
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => {
              if (!isDragging) setIsAutoPlay(true);
            }}
          >
            {/* Curved Stage Area */}
            <div
              className="relative w-full h-[300px] sm:h-[380px] lg:h-[430px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden"
              style={{
                perspective: '1200px',
                perspectiveOrigin: '50% 50%',
              }}
              onMouseDown={(e) => handleDragStart(e.clientX)}
              onMouseMove={(e) => handleDragMove(e.clientX)}
              onMouseUp={handleDragEnd}
              onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
              onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
              onTouchEnd={handleDragEnd}
            >
              {galleryPhotos.map((photo, index) => {
                let rawOffset = index - currentIndex;
                if (rawOffset > totalItems / 2) rawOffset -= totalItems;
                if (rawOffset < -totalItems / 2) rawOffset += totalItems;

                const offset = rawOffset + dragOffset;
                const absOffset = Math.abs(offset);

                if (absOffset > 2.6) {
                  return null;
                }

                const translateX = offset * spacing;
                const translateZ = -absOffset * 95;
                const rotateY = -Math.sign(offset) * Math.min(30, absOffset * 24);
                const scale = Math.max(0.72, 1 - absOffset * 0.14);
                const opacity = Math.max(0, 1 - absOffset * 0.32);
                const zIndex = Math.round(50 - absOffset * 10);
                const isCenter = absOffset < 0.35;

                return (
                  <div
                    key={photo.id}
                    onClick={() => handleCardClick(photo, index)}
                    className="curved-flow-card absolute top-1/2 left-1/2 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer group transition-all"
                    style={{
                      width: `${cardWidth}px`,
                      aspectRatio: '16/11',
                      transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      zIndex,
                      opacity,
                      transition: isDragging
                        ? 'none'
                        : 'transform 0.55s cubic-bezier(0.2, 1, 0.3, 1), opacity 0.55s ease',
                      border: isCenter
                        ? '2px solid #C25E3E'
                        : '1px solid rgba(226, 221, 213, 0.8)',
                      boxShadow: isCenter
                        ? '0 20px 45px -10px rgba(194, 94, 62, 0.45), 0 10px 25px rgba(0,0,0,0.2)'
                        : '0 12px 28px -6px rgba(0,0,0,0.2)',
                    }}
                  >
                    <div className="relative w-full h-full bg-[#1E1E1E] overflow-hidden">
                      <img
                        src={photo.image}
                        alt={photo.title}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108 filter grayscale-[5%] group-hover:grayscale-0"
                      />

                      <div
                        className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 ${
                          isCenter ? 'opacity-40 group-hover:opacity-75' : 'opacity-65'
                        }`}
                      />

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                        <div className="px-4 py-2 rounded-full bg-[#1E1E1E]/90 text-[#FDFBF7] backdrop-blur-md border border-white/25 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 text-xs font-mono">
                          <Maximize2 className="w-3.5 h-3.5 text-[#C25E3E]" />
                          <span>{lang === 'ID' ? 'Buka Detail' : 'View Project'}</span>
                        </div>
                      </div>

                      <div
                        className={`absolute bottom-0 left-0 right-0 p-3.5 transform transition-all duration-300 ${
                          isCenter
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-1 opacity-70 group-hover:opacity-100'
                        }`}
                      >
                        <p className="text-white text-xs sm:text-sm font-sans font-semibold tracking-wide truncate drop-shadow-md">
                          {photo.title}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Curved Carousel Controls & Status Bar */}
            <div className="mt-6 sm:mt-10 pt-4 border-t border-[#E2DDD5]/70 flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-3xl px-2 z-20">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 sm:p-3 rounded-full bg-[#F4F0EA] hover:bg-[#1E1E1E] text-[#1E1E1E] hover:text-[#FDFBF7] border border-[#E2DDD5] hover:border-[#1E1E1E] shadow-sm hover:shadow-warm-md transition-all duration-200 cursor-pointer active:scale-95"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={handleNext}
                  className="p-2.5 sm:p-3 rounded-full bg-[#F4F0EA] hover:bg-[#1E1E1E] text-[#1E1E1E] hover:text-[#FDFBF7] border border-[#E2DDD5] hover:border-[#1E1E1E] shadow-sm hover:shadow-warm-md transition-all duration-200 cursor-pointer active:scale-95"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                  className={`p-2.5 sm:p-3 rounded-full border transition-all duration-200 cursor-pointer ${
                    isAutoPlay
                      ? 'bg-[#1E1E1E] text-[#FDFBF7] border-[#1E1E1E]'
                      : 'bg-[#F4F0EA] text-[#78716C] border-[#E2DDD5] hover:text-[#1E1E1E]'
                  }`}
                  title={isAutoPlay ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
                  aria-label="Toggle auto rotation"
                >
                  {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-[240px] justify-center">
                {galleryPhotos.map((photo, i) => (
                  <button
                    key={photo.id}
                    onClick={() => navigateArchiveSlide(i, true)}
                    title={photo.title}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === i
                        ? 'w-6 bg-[#C25E3E]'
                        : 'w-2 bg-[#E2DDD5] hover:bg-[#A8A29E]'
                    }`}
                    aria-label={`Go to slide ${i + 1}: ${photo.slug}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-[#78716C]">
                <Layers className="w-3.5 h-3.5 text-[#C25E3E]" />
                <span>
                  {currentIndex + 1} / {totalItems} •{' '}
                  {lang === 'ID' ? 'Klik untuk pratinjau' : 'Click to preview'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Screenshot Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] bg-[#1C1A18] rounded-2xl sm:rounded-3xl border border-[#3E3A36] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-7 py-4 bg-[#262320] border-b border-[#3E3A36] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C25E3E]/20 text-[#C25E3E] border border-[#C25E3E]/30 text-[11px] font-mono font-semibold flex-shrink-0">
                  {lightbox.category}
                </span>
                <span className="text-xs sm:text-sm font-mono text-[#A8A29E] truncate">
                  {lightbox.title}
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="p-1.5 sm:p-2 rounded-full bg-[#36322E] hover:bg-[#C25E3E] text-[#FDFBF7] transition-colors cursor-pointer flex-shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Scrollable */}
            <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-5">
              {/* Image Showcase with Prev/Next Controls */}
              <div className="relative rounded-2xl overflow-hidden bg-[#121212] border border-[#3E3A36] flex items-center justify-center max-h-[55vh] shadow-inner">
                <img
                  src={lightbox.screenshots[lightbox.activeShotIndex].src}
                  alt={lightbox.screenshots[lightbox.activeShotIndex].caption[lang]}
                  className="w-full h-auto max-h-[55vh] object-contain"
                />

                {lightbox.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                activeShotIndex:
                                  (prev.activeShotIndex - 1 + prev.screenshots.length) %
                                  prev.screenshots.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-[#C25E3E] text-white border border-white/20 transition-colors cursor-pointer"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                activeShotIndex:
                                  (prev.activeShotIndex + 1) % prev.screenshots.length,
                              }
                            : null
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-[#C25E3E] text-white border border-white/20 transition-colors cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Screenshot Caption & Thumbnails */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-mono text-[#FDFBF7]">
                  <span className="text-[#C25E3E] font-bold">
                    {lightbox.activeShotIndex + 1}/{lightbox.screenshots.length}
                  </span>{' '}
                  — {lightbox.screenshots[lightbox.activeShotIndex].caption[lang]}
                </p>

                {lightbox.screenshots.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto py-1">
                    {lightbox.screenshots.map((shot, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setLightbox((prev) =>
                            prev ? { ...prev, activeShotIndex: idx } : null
                          )
                        }
                        className={`w-14 h-10 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                          lightbox.activeShotIndex === idx
                            ? 'border-[#C25E3E] scale-105'
                            : 'border-[#3E3A36] opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption[lang]}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Title & Action Links */}
              <div className="space-y-4 pt-2 border-t border-[#3E3A36]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#FDFBF7]">
                    {lightbox.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {lightbox.slug && (
                      <button
                        type="button"
                        onClick={() => handleCopyProjectLink(lightbox.slug!)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C2825] hover:bg-[#1E1E1E] text-[#FDFBF7] border border-[#48423C] hover:border-[#C25E3E] text-xs font-mono font-semibold transition-all duration-200 shadow-sm cursor-pointer"
                      >
                        {copiedSlug === lightbox.slug ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-400" />
                            <span className="text-emerald-400">
                              {lang === 'ID' ? 'Link Tersalin!' : 'Link Copied!'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Link2 className="w-4 h-4 text-[#C25E3E]" />
                            <span>{lang === 'ID' ? 'Salin Link Proyek' : 'Copy Project Link'}</span>
                          </>
                        )}
                      </button>
                    )}

                    {lightbox.githubUrl && (
                      <a
                        href={lightbox.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C2825] hover:bg-[#1E1E1E] text-[#FDFBF7] hover:text-[#C25E3E] border border-[#48423C] hover:border-[#C25E3E] text-xs font-mono font-semibold transition-all duration-200 shadow-sm"
                      >
                        <Code2 className="w-4 h-4 text-[#C25E3E]" />
                        <span>{lang === 'ID' ? 'Repository GitHub' : 'GitHub Repository'}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                      </a>
                    )}

                    {lightbox.liveUrl && (
                      <a
                        href={lightbox.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C25E3E] hover:bg-[#A94C2F] text-[#FDFBF7] text-xs font-mono font-semibold transition-all duration-200 shadow-md"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{lang === 'ID' ? 'Kunjungi Website' : 'Live Website'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Case Study or Description */}
                {lightbox.problem && lightbox.solution && lightbox.result ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-[#262320] border border-[#3E3A36]">
                      <div className="font-mono text-[11px] uppercase text-[#C25E3E] font-bold mb-1">
                        {lang === 'ID' ? 'Masalah' : 'Challenge'}
                      </div>
                      <p className="text-[#D5D0C7] leading-relaxed">{lightbox.problem}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#262320] border border-[#3E3A36]">
                      <div className="font-mono text-[11px] uppercase text-[#C25E3E] font-bold mb-1">
                        {lang === 'ID' ? 'Solusi Teknis' : 'Technical Solution'}
                      </div>
                      <p className="text-[#D5D0C7] leading-relaxed">{lightbox.solution}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#262320] border border-[#C25E3E]/40">
                      <div className="font-mono text-[11px] uppercase text-[#C25E3E] font-bold mb-1">
                        {lang === 'ID' ? 'Hasil Utama' : 'Key Impact'}
                      </div>
                      <p className="text-[#FDFBF7] leading-relaxed">{lightbox.result}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-[#D5D0C7] font-sans leading-relaxed">
                    {lightbox.desc}
                  </p>
                )}

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {lightbox.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#262320] text-[#D5D0C7] border border-[#3E3A36]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-7 py-3.5 bg-[#262320] border-t border-[#3E3A36] flex items-center justify-between text-xs font-mono text-[#A8A29E]">
              <div className="flex items-center gap-1.5">
                <span className="hidden sm:inline">Navigate</span>
                <kbd className="px-1.5 py-0.5 rounded bg-[#36322E] text-[10px] text-[#FDFBF7]">←</kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-[#36322E] text-[10px] text-[#FDFBF7]">→</kbd>
                <span className="hidden sm:inline">or</span>
                <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-[#36322E] text-[10px] text-[#FDFBF7]">
                  ESC
                </kbd>
              </div>

              <div className="text-[11px] text-[#A8A29E]">
                {lightbox.screenshots.length > 1
                  ? `${lightbox.activeShotIndex + 1} / ${lightbox.screenshots.length} ${
                      lang === 'ID' ? 'Screenshot' : 'Screenshots'
                    }`
                  : lang === 'ID'
                  ? 'Pratinjau Proyek'
                  : 'Project Preview'}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
