import type { Language } from '../context/LanguageContext';

const SITE_URL = 'https://www.msyaifulloh.my.id';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

interface PageMeta {
  title: string;
  description: string;
  keywords: string;
}

const COMMON_KEYWORDS_ID =
  'msyaifulloh, Muhammad Syaifulloh, Jasa Pembuatan Website, Jasa Pembuatan Aplikasi Web & Mobile, Full-Stack Web Developer Jakarta, Laravel, React, HRIS, POS Offline';
const COMMON_KEYWORDS_EN =
  'msyaifulloh, Muhammad Syaifulloh, Full-Stack Web Developer Jakarta, Web & Mobile App Development, Laravel, React, HRIS, Offline POS, Technical SEO';

const PAGE_META: Record<Language, Record<string, PageMeta>> = {
  ID: {
    home: {
      title: 'Muhammad Syaifulloh (msyaifulloh) — Full-Stack Web Developer Jakarta',
      description:
        'Portofolio resmi Muhammad Syaifulloh (Syaiful). Jasa Pembuatan Website SEO-optimized, Jasa Pembuatan Aplikasi Web & Mobile (HRIS, POS Offline, Custom CMS) berbasis Laravel & React di Jakarta.',
      keywords: COMMON_KEYWORDS_ID,
    },
    about: {
      title: 'Tentang Muhammad Syaifulloh — Full-Stack Web & Mobile Developer',
      description:
        'Profil Muhammad Syaifulloh, Full-Stack Web Developer Jakarta (Laravel & ReactJS), Asisten Dosen, dan arsitek sistem informasi manajemen yang aman dan scalable.',
      keywords: `${COMMON_KEYWORDS_ID}, Profil Developer, Asisten Dosen`,
    },
    skills: {
      title: 'Keahlian Teknis — Muhammad Syaifulloh (Laravel, React, TypeScript, SQL)',
      description:
        'Kompetensi teknis Muhammad Syaifulloh dalam pengembangan web & mobile: Laravel 12, React, TypeScript, Vue.js, MySQL, Microsoft SQL Server, dan Technical SEO.',
      keywords: `${COMMON_KEYWORDS_ID}, Laravel 12, TypeScript, Microsoft SQL Server`,
    },
    experience: {
      title: 'Pengalaman & Layanan Jasa Pembuatan Website — Muhammad Syaifulloh',
      description:
        'Rekam jejak Full-Stack Developer Muhammad Syaifulloh (Telesales & QA Monitoring, PT Cakrawala Parama Internasional, Asisten Dosen, Freelance) & layanan jasa pembuatan website/aplikasi.',
      keywords: `${COMMON_KEYWORDS_ID}, Pengalaman Kerja, Freelance Web Developer`,
    },
    gallery: {
      title: 'Galeri Proyek & Studi Kasus — Muhammad Syaifulloh (msyaifulloh)',
      description:
        'Showcase portofolio Muhammad Syaifulloh: Corporate Website & Bilingual CMS (cakrawala-internasional.co.id), Enterprise HRIS (goodpeople-hcms.com), Offline Mobile POS, dan LocalVault.',
      keywords: `${COMMON_KEYWORDS_ID}, Portofolio Website, Studi Kasus HRIS, Aplikasi POS`,
    },
    contact: {
      title: 'Kontak & Konsultasi Proyek — Muhammad Syaifulloh',
      description:
        'Hubungi Muhammad Syaifulloh untuk Jasa Pembuatan Website, Jasa Pembuatan Aplikasi Web & Mobile, audit arsitektur sistem, atau kolaborasi proyek di Jakarta & Remote.',
      keywords: `${COMMON_KEYWORDS_ID}, Kontak Developer, Konsultasi Website`,
    },
  },
  EN: {
    home: {
      title: 'Muhammad Syaifulloh (msyaifulloh) — Full-Stack Web Developer Jakarta',
      description:
        'Official portfolio of Muhammad Syaifulloh (Syaiful). Full-Stack Web & Mobile Developer in Jakarta specializing in SEO-optimized websites, Enterprise HRIS, Offline POS, and Custom CMS.',
      keywords: COMMON_KEYWORDS_EN,
    },
    about: {
      title: 'About Muhammad Syaifulloh — Full-Stack Web & Mobile Developer',
      description:
        'Background of Muhammad Syaifulloh, Full-Stack Web Developer in Jakarta (Laravel & ReactJS), Academic Teaching Assistant, and scalable management system architect.',
      keywords: `${COMMON_KEYWORDS_EN}, Developer Profile, Teaching Assistant`,
    },
    skills: {
      title: 'Technical Stack — Muhammad Syaifulloh (Laravel, React, TypeScript, SQL)',
      description:
        'Verified technical competencies of Muhammad Syaifulloh across Laravel 12, React, TypeScript, Vue.js, MySQL, Microsoft SQL Server, and Technical SEO.',
      keywords: `${COMMON_KEYWORDS_EN}, Laravel 12, TypeScript, Microsoft SQL Server`,
    },
    experience: {
      title: 'Experience & Freelance Services — Muhammad Syaifulloh',
      description:
        'Work trajectory of Muhammad Syaifulloh (Telesales & QA Monitoring, PT Cakrawala Parama Internasional, Teaching Assistant, Freelance) & custom web/mobile development services.',
      keywords: `${COMMON_KEYWORDS_EN}, Work Experience, Freelance Developer`,
    },
    gallery: {
      title: 'Project Showcase & Case Studies — Muhammad Syaifulloh (msyaifulloh)',
      description:
        'Featured case studies by Muhammad Syaifulloh: Corporate Bilingual CMS (cakrawala-internasional.co.id), Enterprise HRIS (goodpeople-hcms.com), Offline Mobile POS, and LocalVault.',
      keywords: `${COMMON_KEYWORDS_EN}, Portfolio Showcase, HRIS Case Study, Mobile POS`,
    },
    contact: {
      title: 'Contact & Project Inquiry — Muhammad Syaifulloh',
      description:
        'Get in touch with Muhammad Syaifulloh for custom web & mobile application development, technical SEO websites, or system architecture consulting.',
      keywords: `${COMMON_KEYWORDS_EN}, Hire Full-Stack Developer`,
    },
  },
};

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function updateDocumentSeo(lang: Language, section: string, slug: string) {
  if (typeof document === 'undefined') return;

  const meta = PAGE_META[lang][section] || PAGE_META[lang].home;
  const canonicalUrl = `${SITE_URL}/${lang.toLowerCase()}/${slug}`;

  document.documentElement.lang = lang.toLowerCase();
  document.title = meta.title;

  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
  setLinkTag('canonical', canonicalUrl);

  // Open Graph
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);

  // Twitter
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);
}
