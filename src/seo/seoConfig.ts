import { siteConfig } from '../config';
import { CLOUDINARY_OG_IMAGES } from '../data/cloudinaryMedia';
import {
  AppLanguage,
  LANGUAGE_HREFLANG,
  LANGUAGE_OG_LOCALE,
  TranslatedBaseRoute,
  normalizeLanguageAwarePath,
} from '../i18n/routes';

export type PageSchemaType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface HreflangAlternate {
  hreflang: string;
  href: string;
}

export interface RouteSEOConfig {
  /** Normalized route path, e.g. '/', '/hi/', '/bn/kurtis' */
  path: string;
  /** Route language code */
  lang: AppLanguage;
  /** Regional hreflang / inLanguage code (en-IN, hi-IN, bn-IN) */
  hreflang: string;
  /** Open Graph locale string (en_IN, hi_IN, bn_IN) */
  ogLocale: string;
  /** Shared base route key across EN/HI/BN translated pages */
  translationGroup?: TranslatedBaseRoute;
  /** Exact <title> string */
  title: string;
  /** Exact <meta name="description"> string */
  description: string;
  /** Canonical absolute URL */
  canonicalUrl: string;
  /** Open Graph type */
  ogType: 'website';
  /** Social share image URL (absolute HTTPS) */
  ogImage: string;
  /** Social share image descriptive alt text */
  ogImageAlt: string;
  /** Whether route should be indexed and included in sitemap.xml */
  indexable: boolean;
  /** Schema.org WebPage subtype */
  schemaType: PageSchemaType;
  /** Visible and schema breadcrumbs (omit or empty on Home) */
  breadcrumbs: BreadcrumbItem[];
}

export const SITE_URL = 'https://sujog.in';
export const SITE_NAME = 'SUJOG Boutique';
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const FOUNDER_ID = `${SITE_URL}/#founder-sutapa-sanyal`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DEFAULT_OG_IMAGE = CLOUDINARY_OG_IMAGES.boutique;
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_ALT =
  'SUJOG Boutique — Traditional Indian sarees, stylish kurtis and Fashion Jewellery (Trendy AD, Gold-Plated & Oxidized) in Mahavir Enclave, New Delhi';
export const LOGO_URL = `${SITE_URL}/favicon.png`;

export const INDEXABLE_ROUTES: RouteSEOConfig[] = [
  // =========================================================================
  // ENGLISH ROUTES (19 total — all with HI/BN counterparts = 57 total)
  // =========================================================================
  {
    path: '/',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/',
    title: 'Sarees, Kurtis & Fashion Jewellery in Delhi | SUJOG',
    description:
      'Explore traditional Indian sarees, cotton kurtis and Trendy AD, Gold-Plated & Oxidized jewellery at SUJOG Boutique, New Delhi. WhatsApp for prices.',
    canonicalUrl: `${SITE_URL}/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_IMAGE_ALT,
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [],
  },
  {
    path: '/collections',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/collections',
    title: 'Sarees, Kurtis & Fashion Jewellery Collection | SUJOG',
    description:
      "Explore SUJOG's curated traditional Indian sarees, Bengali weaves, cotton kurtis and Trendy AD, Gold-Plated & Oxidized jewellery in Delhi.",
    canonicalUrl: `${SITE_URL}/collections`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt:
      'SUJOG Boutique curated collection of traditional Indian sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) in New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
    ],
  },
  {
    path: '/traditional-indian-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/traditional-indian-sarees',
    title: 'Traditional Indian Sarees in Delhi | SUJOG Boutique',
    description:
      'Explore traditional Indian sarees, silk sarees, Jamdani, Tant and more at SUJOG Boutique, Delhi. WhatsApp Sutapa for designs and prices.',
    canonicalUrl: `${SITE_URL}/traditional-indian-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt:
      'Traditional Indian sarees, silk sarees, Jamdani and Tant weaves curated by Sutapa at SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Traditional Indian Sarees', path: '/traditional-indian-sarees' },
    ],
  },
  {
    path: '/american-diamond-jewellery',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/american-diamond-jewellery',
    title: 'American Diamond Jewellery in Delhi | SUJOG Boutique',
    description:
      'Explore American Diamond necklace sets, drop earrings and everyday AD styles at SUJOG Boutique, Delhi. WhatsApp Sutapa for photos, availability and prices.',
    canonicalUrl: `${SITE_URL}/american-diamond-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.jewellery,
    ogImageAlt:
      'Trendy American Diamond fashion jewellery for weddings, sarees and celebrations at SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'AD Jewellery', path: '/american-diamond-jewellery' },
    ],
  },
  {
    path: '/gold-plated-jewellery',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/gold-plated-jewellery',
    title: 'Gold-Plated Jewellery in Delhi | SUJOG Boutique',
    description:
      'Browse gold-plated necklace sets, floral jhumkas and lattice bangles at SUJOG Boutique, Delhi. WhatsApp Sutapa for actual photos and prices.',
    canonicalUrl: `${SITE_URL}/gold-plated-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.goldPlatedJewellery,
    ogImageAlt:
      'Gold-Plated Jewellery necklace sets, floral jhumkas and lattice bangles curated at SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Gold-Plated Jewellery', path: '/gold-plated-jewellery' },
    ],
  },
  {
    path: '/oxidized-jewellery',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/oxidized-jewellery',
    title: 'Oxidized Jewellery in Delhi | SUJOG Boutique',
    description:
      'Discover oxidized-finish fashion jewellery sets with enamel accents at SUJOG Boutique, Delhi. WhatsApp Sutapa for photos, availability and prices.',
    canonicalUrl: `${SITE_URL}/oxidized-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.oxidizedJewellery,
    ogImageAlt:
      'Oxidized Jewellery statement necklace and earring sets curated at SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Oxidized Jewellery', path: '/oxidized-jewellery' },
    ],
  },
  {
    path: '/kurtis',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/kurtis',
    title: "Women's Kurtis in Delhi | Cotton & Printed Kurtis | SUJOG",
    description:
      'Discover comfortable cotton and printed kurtis at SUJOG Boutique in Delhi. WhatsApp Sutapa for latest designs, available sizes and prices.',
    canonicalUrl: `${SITE_URL}/kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.kurtis,
    ogImageAlt:
      "Comfortable cotton, printed and everyday women's kurtis at SUJOG Boutique in Mahavir Enclave, New Delhi",
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Kurtis', path: '/kurtis' },
    ],
  },
  {
    path: '/visit-us',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/visit-us',
    title: 'Saree & Fashion Boutique in Mahavir Enclave | SUJOG',
    description:
      'Visit SUJOG Boutique in Mahavir Enclave, New Delhi for sarees, kurtis and fashion jewellery. Get directions, store hours or message on WhatsApp.',
    canonicalUrl: `${SITE_URL}/visit-us`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'Visit SUJOG Boutique in Bengali Colony, Mahavir Enclave Part-1, New Delhi',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Visit Us', path: '/visit-us' },
    ],
  },
  {
    path: '/delhi-ncr-shopping-delivery',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/delhi-ncr-shopping-delivery',
    title: 'Delhi-NCR Saree, Kurti & Jewellery Shopping | SUJOG',
    description:
      'Shop traditional Indian sarees, kurtis and fashion jewellery with SUJOG Boutique. WhatsApp-assisted shopping and free Delhi-NCR shipping on orders ₹1,000+.',
    canonicalUrl: `${SITE_URL}/delhi-ncr-shopping-delivery`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'SUJOG Boutique — Saree, kurti and fashion jewellery shopping across Delhi-NCR with free shipping on orders ₹1,000+',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Delhi-NCR Shopping & Delivery', path: '/delhi-ncr-shopping-delivery' },
    ],
  },
  // Specialist & informational English routes (also available in HI & BN)
  {
    path: '/bengali-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/bengali-sarees',
    title: 'Bengali Sarees in Delhi | SUJOG Boutique',
    description:
      'Explore Bengali sarees in Delhi — Tant, Jamdani-style and festive weaves curated by Sutapa at SUJOG Boutique. WhatsApp for designs and prices.',
    canonicalUrl: `${SITE_URL}/bengali-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.bengaliSarees,
    ogImageAlt:
      'Bengali sarees including Tant and traditional festive drapes at SUJOG Boutique in New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Traditional Indian Sarees', path: '/traditional-indian-sarees' },
      { name: 'Bengali Sarees', path: '/bengali-sarees' },
    ],
  },
  {
    path: '/wedding-guest-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/wedding-guest-sarees',
    title: 'Wedding Guest Sarees in Delhi | SUJOG Boutique',
    description:
      'Curated wedding guest sarees, Haldi and Mehendi outfits, reception drapes and Fashion Jewellery at SUJOG Boutique, New Delhi. WhatsApp Sutapa for prices.',
    canonicalUrl: `${SITE_URL}/wedding-guest-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.weddingSarees,
    ogImageAlt:
      'Wedding guest sarees, Haldi & Mehendi outfits, reception drapes and Fashion Jewellery curated at SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Wedding Guest Sarees', path: '/wedding-guest-sarees' },
    ],
  },
  {
    path: '/festive-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/festive-sarees',
    title: 'Festive Sarees & Outfits in Delhi | SUJOG Boutique',
    description:
      'Explore festive sarees, kurtis and fashion jewellery for Diwali, Durga Puja, Karwa Chauth, Navratri and Kali Puja at SUJOG Boutique, New Delhi.',
    canonicalUrl: `${SITE_URL}/festive-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.festiveSarees,
    ogImageAlt:
      'Evergreen festive sarees, women’s kurtis and Fashion Jewellery curated for Indian festivals at SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Festive Sarees & Outfits', path: '/festive-sarees' },
    ],
  },
  {
    path: '/saree-jewellery-matching-guide',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/saree-jewellery-matching-guide',
    title: 'Saree and Jewellery Matching Guide | SUJOG Boutique',
    description:
      'Match jewellery to your saree fabric, colour, neckline and kurti with Sutapa’s guide at SUJOG Boutique, Delhi. Send a photo on WhatsApp for pairing ideas.',
    canonicalUrl: `${SITE_URL}/saree-jewellery-matching-guide`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.matchingGuide,
    ogImageAlt:
      'Saree and Jewellery Matching Guide — fabric, colour and neckline pairing with Fashion Jewellery (Trendy AD, Gold-Plated & Oxidized) at SUJOG Boutique',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Style with Sutapa', path: '/style-with-sutapa' },
      { name: 'Saree & Jewellery Matching Guide', path: '/saree-jewellery-matching-guide' },
    ],
  },
  {
    path: '/cotton-kurtis',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/cotton-kurtis',
    title: 'Cotton Kurtis for Women in Delhi | SUJOG Boutique',
    description:
      'Shop breathable cotton kurtis for office, daily and casual wear at SUJOG Boutique, Mahavir Enclave, Delhi. WhatsApp for sizes, designs and prices.',
    canonicalUrl: `${SITE_URL}/cotton-kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.cottonKurtis,
    ogImageAlt:
      'Comfortable cotton kurtis for women curated at SUJOG Boutique in Mahavir Enclave, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Kurtis', path: '/kurtis' },
      { name: 'Cotton Kurtis', path: '/cotton-kurtis' },
    ],
  },
  {
    path: '/style-with-sutapa',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/style-with-sutapa',
    title: 'Style with Sutapa | Saree Styling & Fashion Tips',
    description:
      'Discover saree styling ideas, Indian fabric guides and jewellery matching tips with Sutapa from SUJOG Boutique, New Delhi.',
    canonicalUrl: `${SITE_URL}/style-with-sutapa`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'Style with Sutapa — Saree styling ideas, Indian fabric knowledge and jewellery matching advice from SUJOG Boutique',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Style with Sutapa', path: '/style-with-sutapa' },
    ],
  },
  {
    path: '/unique-collection',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/unique-collection',
    title: 'New Arrivals & Unique Collection | SUJOG Boutique',
    description:
      "Explore SUJOG Boutique's New Arrivals (Shantiniketan Kantha shawls, Kolkata couple sets & Dhonekhali Taant sarees) plus Unique Collection videos. WhatsApp Sutapa for availability and prices.",
    canonicalUrl: `${SITE_URL}/unique-collection`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'SUJOG New Arrivals & Unique Collection — Curated product gallery and showcase videos from SUJOG Boutique, New Delhi',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'New Arrivals & Unique Collection', path: '/unique-collection' },
    ],
  },
  {
    path: '/our-inspiration',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/our-inspiration',
    title: 'Our Inspiration & Values | SUJOG Boutique',
    description:
      'Discover the inspiration, values and philosophy behind SUJOG Boutique, a welcoming ethnic fashion boutique in Mahavir Enclave, New Delhi.',
    canonicalUrl: `${SITE_URL}/our-inspiration`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'Our Inspiration and values behind SUJOG Boutique in Mahavir Enclave, New Delhi',
    indexable: true,
    schemaType: 'AboutPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Inspiration', path: '/our-inspiration' },
    ],
  },
  {
    path: '/contact-us',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/contact-us',
    title: 'Contact SUJOG Boutique Delhi | WhatsApp & Enquiries',
    description: `Contact ${siteConfig.officialName} on WhatsApp (${siteConfig.whatsapp}) for sarees, kurtis, fashion jewellery enquiries and visits in New Delhi.`,
    canonicalUrl: `${SITE_URL}/contact-us`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'Contact SUJOG Boutique in New Delhi via WhatsApp, phone or enquiry form',
    indexable: true,
    schemaType: 'ContactPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ],
  },
  {
    path: '/privacy-policy',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    translationGroup: '/privacy-policy',
    title: 'Privacy Policy & Data Practices | SUJOG Boutique',
    description:
      'Read how SUJOG Boutique handles enquiries, WhatsApp chats, optional analytics consent and Netlify, Cloudinary, FormSubmit.co and YouTube.',
    canonicalUrl: `${SITE_URL}/privacy-policy`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'SUJOG Boutique Privacy Policy — Mahavir Enclave, New Delhi',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },

  // =========================================================================
  // HINDI ROUTES (19 total)
  // =========================================================================
  {
    path: '/hi/',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/',
    title: 'दिल्ली में साड़ियाँ, कुर्तियाँ व ज्वेलरी | सुयोग बुटीक',
    description:
      'महावीर एन्क्लेव, नई दिल्ली के सुयोग (SUJOG) बुटीक में भारतीय साड़ियाँ, सूती कुर्तियाँ और फ़ैशन ज्वेलरी देखें। फोटो व कीमत के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'सुयोग (SUJOG) बुटीक — महावीर एन्क्लेव, नई दिल्ली में पारंपरिक भारतीय साड़ियाँ, कुर्तियाँ और फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड)',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [],
  },
  {
    path: '/hi/collections',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/collections',
    title: 'SUJOG कलेक्शन — साड़ी, कुर्ती व ज्वेलरी | दिल्ली',
    description:
      'सुयोग बुटीक का डिजिटल शोरूम देखें — पारंपरिक भारतीय साड़ियाँ, सूती कुर्तियाँ, त्योहार कलेक्शन व फ़ैशन ज्वेलरी। कीमतों के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/collections`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt:
      'सुयोग बुटीक डिजिटल शोरूम — पारंपरिक भारतीय साड़ियाँ, कुर्तियाँ और फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड), नई दिल्ली',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
    ],
  },
  {
    path: '/hi/traditional-indian-sarees',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/traditional-indian-sarees',
    title: 'दिल्ली में पारंपरिक भारतीय साड़ियाँ | सुयोग बुटीक',
    description:
      'महावीर एन्क्लेव, दिल्ली में सुतपा सान्याल द्वारा चुनी सिल्क, जामदानी व ताँत भारतीय साड़ियाँ देखें। उपलब्ध रंग व कीमतों के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/traditional-indian-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में पारंपरिक भारतीय साड़ियाँ, सिल्क, जामदानी और ताँत साड़ियाँ',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'पारंपरिक भारतीय साड़ियाँ', path: '/hi/traditional-indian-sarees' },
    ],
  },
  {
    path: '/hi/bengali-sarees',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/bengali-sarees',
    title: 'दिल्ली में बंगाली साड़ियाँ — ताँत व जामदानी | सुयोग',
    description:
      'दिल्ली में सुयोग बुटीक पर ताँत, जामदानी व उत्सव की बंगाली साड़ियाँ देखें। सुतपा सान्याल से डिज़ाइन और कीमतों के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/bengali-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.bengaliSarees,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में बंगाली साड़ियाँ, ताँत और पारंपरिक उत्सव की साड़ियाँ',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'पारंपरिक भारतीय साड़ियाँ', path: '/hi/traditional-indian-sarees' },
      { name: 'बंगाली साड़ियाँ', path: '/hi/bengali-sarees' },
    ],
  },
  {
    path: '/hi/wedding-guest-sarees',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/wedding-guest-sarees',
    title: 'शादी व फ़ंक्शन साड़ियाँ दिल्ली | सुयोग बुटीक',
    description:
      'दिल्ली में हल्दी, मेहंदी, संगीत और रिसेप्शन के लिए शादी व फ़ंक्शन साड़ियाँ और फ़ैशन ज्वेलरी देखें। कीमत व फोटो के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/wedding-guest-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.weddingSarees,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में हल्दी, मेहंदी, संगीत, शादी और रिसेप्शन के लिए चुनी गई साड़ियाँ व फ़ैशन ज्वेलरी',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'शादी व फ़ंक्शन साड़ियाँ', path: '/hi/wedding-guest-sarees' },
    ],
  },
  {
    path: '/hi/festive-sarees',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/festive-sarees',
    title: 'त्योहारों की साड़ियाँ व परिधान दिल्ली | सुयोग बुटीक',
    description:
      'नई दिल्ली में दिवाली, करवा चौथ, दुर्गा पूजा, नवरात्रि व काली पूजा के लिए साड़ियाँ, कुर्तियाँ और फ़ैशन ज्वेलरी देखें।',
    canonicalUrl: `${SITE_URL}/hi/festive-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.festiveSarees,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में दिवाली, दुर्गा पूजा, करवा चौथ और हर त्योहार के लिए साड़ियाँ, कुर्तियाँ व फ़ैशन ज्वेलरी',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'त्योहारों की साड़ियाँ और परिधान', path: '/hi/festive-sarees' },
    ],
  },
  {
    path: '/hi/saree-jewellery-matching-guide',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/saree-jewellery-matching-guide',
    title: 'साड़ी और ज्वेलरी मैचिंग गाइड | सुयोग बुटीक दिल्ली',
    description:
      'नई दिल्ली स्थित सुयोग बुटीक की गाइड — फैब्रिक, साड़ी के रंग, ब्लाउज़ नेकलाइन व कुर्ती के अनुसार फ़ैशन ज्वेलरी मैचिंग सुझाव देखें।',
    canonicalUrl: `${SITE_URL}/hi/saree-jewellery-matching-guide`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.matchingGuide,
    ogImageAlt:
      'साड़ी और ज्वेलरी मैचिंग गाइड — सुयोग बुटीक, नई दिल्ली में फैब्रिक, रंग और नेकलाइन के अनुसार फ़ैशन ज्वेलरी सुझाव',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'Style with Sutapa', path: '/hi/style-with-sutapa' },
      { name: 'साड़ी और ज्वेलरी मैचिंग गाइड', path: '/hi/saree-jewellery-matching-guide' },
    ],
  },
  {
    path: '/hi/kurtis',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/kurtis',
    title: 'दिल्ली में महिलाओं की कुर्तियाँ | सुयोग बुटीक',
    description:
      'महावीर एन्क्लेव, नई दिल्ली में रोज़मर्रा और ऑफिस के लिए सूती व प्रिंटेड कुर्तियाँ देखें। उपलब्ध साइज़ व कीमत के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.kurtis,
    ogImageAlt:
      'महावीर एन्क्लेव, नई दिल्ली के सुयोग बुटीक में महिलाओं के लिए आरामदायक सूती और प्रिंटेड कुर्तियाँ',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'कुर्तियाँ', path: '/hi/kurtis' },
    ],
  },
  {
    path: '/hi/cotton-kurtis',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/cotton-kurtis',
    title: 'दिल्ली में सूती व कॉटन कुर्तियाँ | सुयोग बुटीक',
    description:
      'महावीर एन्क्लेव, दिल्ली में रोज़मर्रा व ऑफिस के लिए सूती (कॉटन) कुर्तियाँ देखें। उपलब्ध डिज़ाइन, साइज़ व कीमत के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/cotton-kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.cottonKurtis,
    ogImageAlt:
      'महावीर एन्क्लेव, नई दिल्ली के सुयोग बुटीक में महिलाओं के लिए आरामदायक सूती कुर्तियाँ',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'कुर्तियाँ', path: '/hi/kurtis' },
      { name: 'सूती कुर्तियाँ', path: '/hi/cotton-kurtis' },
    ],
  },
  {
    path: '/hi/american-diamond-jewellery',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/american-diamond-jewellery',
    title: 'दिल्ली में अमेरिकन डायमंड (एडी) ज्वेलरी | सुयोग बुटीक',
    description:
      'नई दिल्ली स्थित सुयोग बुटीक में अमेरिकन डायमंड नेकलेस सेट, ड्रॉप इयररिंग्स व रोज़मर्रा की एडी ज्वेलरी देखें। कीमत व फोटो के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/american-diamond-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.jewellery,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में शादियों और उत्सवों के लिए ट्रेंडी अमेरिकन डायमंड फैशन ज्वेलरी',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'ट्रेंडी एडी ज्वेलरी', path: '/hi/american-diamond-jewellery' },
    ],
  },
  {
    path: '/hi/gold-plated-jewellery',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/gold-plated-jewellery',
    title: 'दिल्ली में गोल्ड-प्लेटेड ज्वेलरी | सुयोग बुटीक',
    description:
      'दिल्ली स्थित सुयोग बुटीक की गोल्ड-प्लेटेड फ़ैशन ज्वेलरी — नेकलेस सेट, फ़्लोरल झुमके व चूड़ियाँ देखें। असली फ़ोटो व कीमत के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/gold-plated-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.goldPlatedJewellery,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में गोल्ड-प्लेटेड फ़ैशन ज्वेलरी — नेकलेस सेट, झुमके और चूड़ियाँ',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'गोल्ड-प्लेटेड ज्वेलरी', path: '/hi/gold-plated-jewellery' },
    ],
  },
  {
    path: '/hi/oxidized-jewellery',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/oxidized-jewellery',
    title: 'दिल्ली में ऑक्सिडाइज्ड ज्वेलरी | सुयोग बुटीक',
    description:
      'साड़ियों और सूती कुर्तियों के साथ पहनने के लिए सुयोग बुटीक, दिल्ली में रंगीन ऑक्सिडाइज्ड ज्वेलरी सेट देखें। उपलब्धता, असली फ़ोटो व कीमतों के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/oxidized-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.oxidizedJewellery,
    ogImageAlt:
      'सुयोग बुटीक, नई दिल्ली में ऑक्सिडाइज्ड फ़ैशन ज्वेलरी सेट और मैचिंग इयररिंग्स',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'ऑक्सिडाइज्ड ज्वेलरी', path: '/hi/oxidized-jewellery' },
    ],
  },
  {
    path: '/hi/style-with-sutapa',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/style-with-sutapa',
    title: 'Style with Sutapa | साड़ी स्टाइलिंग व फैशन टिप्स | सुयोग',
    description:
      'सुयोग बुटीक की संस्थापक सुतपा सान्याल के साथ साड़ी स्टाइलिंग, भारतीय फैब्रिक की पहचान और ज्वेलरी मैचिंग टिप्स जानें।',
    canonicalUrl: `${SITE_URL}/hi/style-with-sutapa`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'Style with Sutapa — सुयोग बुटीक, नई दिल्ली की ओर से साड़ी स्टाइलिंग, फैब्रिक ज्ञान और ज्वेलरी मैचिंग सलाह',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'Style with Sutapa', path: '/hi/style-with-sutapa' },
    ],
  },
  {
    path: '/hi/unique-collection',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/unique-collection',
    title: 'नए डिज़ाइन और यूनिक कलेक्शन | SUJOG Boutique',
    description:
      'सुयोग बुटीक के नए डिज़ाइन (शांतिनिकेतन कांथा शॉल, कोलकाता कपल सेट व धोनेखाली तांत साड़ियाँ) और यूनिक कलेक्शन वीडियो शोकेस देखें। उपलब्धता और कीमत के लिए WhatsApp करें।',
    canonicalUrl: `${SITE_URL}/hi/unique-collection`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'SUJOG नए डिज़ाइन और यूनिक कलेक्शन — सुयोग बुटीक की नई प्रोडक्ट गैलरी और वीडियो शोकेस',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारा कलेक्शन', path: '/hi/collections' },
      { name: 'नए डिज़ाइन और यूनिक कलेक्शन', path: '/hi/unique-collection' },
    ],
  },
  {
    path: '/hi/our-inspiration',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/our-inspiration',
    title: 'हमारी प्रेरणा और आदर्श | सुयोग बुटीक (SUJOG Boutique)',
    description:
      'परम प्रेममय श्री श्री ठाकुर अनुकूलचंद्र के जीवन-दर्शन, कुटीर उद्योग और शिल्प-व्रत से प्रेरित सुयोग बुटीक की प्रेरणा और कहानी जानें।',
    canonicalUrl: `${SITE_URL}/hi/our-inspiration`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'महावीर एन्क्लेव, नई दिल्ली स्थित सुयोग बुटीक की आध्यात्मिक प्रेरणा और आदर्श',
    indexable: true,
    schemaType: 'AboutPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारी प्रेरणा', path: '/hi/our-inspiration' },
    ],
  },
  {
    path: '/hi/visit-us',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/visit-us',
    title: 'महावीर एन्क्लेव में साड़ी व फ़ैशन बुटीक | सुयोग',
    description:
      'बंगाली कॉलोनी, महावीर एन्क्लेव पार्ट-1, नई दिल्ली में हमारे बुटीक आइए। खुलने का समय, Google Maps रास्ता और विज़िट के लिए WhatsApp पर मदद पाएं।',
    canonicalUrl: `${SITE_URL}/hi/visit-us`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'महावीर एन्क्लेव पार्ट-1, नई दिल्ली में स्थित सुयोग बुटीक का पता और दिशानिर्देश',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'हमारे बुटीक आइए', path: '/hi/visit-us' },
    ],
  },
  {
    path: '/hi/delhi-ncr-shopping-delivery',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/delhi-ncr-shopping-delivery',
    title: 'दिल्ली-एनसीआर साड़ी, कुर्ती व ज्वेलरी शॉपिंग | सुयोग',
    description:
      'दिल्ली-एनसीआर में सुयोग बुटीक से साड़ियाँ, कुर्तियाँ और फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) खरीदें। ₹1,000+ पर मुफ़्त शिपिंग।',
    canonicalUrl: `${SITE_URL}/hi/delhi-ncr-shopping-delivery`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'सुयोग बुटीक — दिल्ली-एनसीआर में साड़ी, कुर्ती और फ़ैशन ज्वेलरी की WhatsApp सहायता व ₹1,000+ पर मुफ़्त डिलीवरी',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'दिल्ली-एनसीआर शॉपिंग व डिलीवरी', path: '/hi/delhi-ncr-shopping-delivery' },
    ],
  },
  {
    path: '/hi/contact-us',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/contact-us',
    title: 'सुयोग बुटीक दिल्ली से संपर्क करें | WhatsApp व पूछताछ',
    description: `साड़ियों, कुर्तियों, फ़ैशन ज्वेलरी और बुटीक विज़िट के लिए ${siteConfig.officialName} से WhatsApp (${siteConfig.whatsapp}) या फ़ॉर्म से संपर्क करें।`,
    canonicalUrl: `${SITE_URL}/hi/contact-us`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'महावीर एन्क्लेव, नई दिल्ली स्थित सुयोग बुटीक से WhatsApp, फ़ोन या पूछताछ फ़ॉर्म से संपर्क करें',
    indexable: true,
    schemaType: 'ContactPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'संपर्क करें', path: '/hi/contact-us' },
    ],
  },
  {
    path: '/hi/privacy-policy',
    lang: 'hi',
    hreflang: LANGUAGE_HREFLANG.hi,
    ogLocale: LANGUAGE_OG_LOCALE.hi,
    translationGroup: '/privacy-policy',
    title: 'गोपनीयता नीति | सुयोग बुटीक (SUJOG Boutique)',
    description:
      'सुयोग बुटीक पूछताछ, WhatsApp संवाद, वैकल्पिक एनालिटिक्स सहमति और Netlify, Cloudinary, FormSubmit.co व YouTube का उपयोग कैसे करता है जानें।',
    canonicalUrl: `${SITE_URL}/hi/privacy-policy`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'सुयोग बुटीक गोपनीयता नीति — महावीर एन्क्लेव, नई दिल्ली',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'होम', path: '/hi/' },
      { name: 'गोपनीयता नीति', path: '/hi/privacy-policy' },
    ],
  },

  // =========================================================================
  // BENGALI ROUTES (19 total)
  // =========================================================================
  {
    path: '/bn/',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/',
    title: 'দিল্লিতে শাড়ি, কুর্তি ও জুয়েলারি | সুযোগ বুটিক',
    description:
      'মহাবীর এনক্লেভ, নয়াদিল্লির সুযোগ বুটিকে ভারতীয় শাড়ি, সুতির কুর্তি ও ফ্যাশন জুয়েলারি দেখুন। ছবি ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'সুযোগ (SUJOG) বুটিক — মহাবীর এনক্লেভ, নয়াদিল্লিতে ঐতিহ্যবাহী ভারতীয় শাড়ি, সুতির কুর্তি ও ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড)',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [],
  },
  {
    path: '/bn/collections',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/collections',
    title: 'SUJOG কালেকশন — শাড়ি, কুর্তি ও জুয়েলারি | দিল্লি',
    description:
      'সুযোগ বুটিকের ডিজিটাল শোরুমে শাড়ি, বাংলার শাড়ি, সুতির কুর্তি ও ফ্যাশন জুয়েলারি দেখুন। দাম ও উপলব্ধতা জানতে WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/collections`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt:
      'সুযোগ বুটিকের ডিজিটাল শোরুমে ঐতিহ্যবাহী ভারতীয় শাড়ি, সুতির কুর্তি ও ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড), নয়াদিল্লি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের কালেকশন', path: '/bn/collections' },
    ],
  },
  {
    path: '/bn/traditional-indian-sarees',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/traditional-indian-sarees',
    title: 'দিল্লিতে ঐতিহ্যবাহী ভারতীয় শাড়ি | সুযোগ বুটিক',
    description:
      'নয়াদিল্লির মহাবীর এনক্লেভে সুতপা সান্যাল সংকলিত ঐতিহ্যবাহী ভারতীয় শাড়ি, সিল্ক, ঢাকাই জামদানি ও বাংলার তাঁত শাড়ি দেখুন। WhatsApp-এ ডিজাইন জানুন।',
    canonicalUrl: `${SITE_URL}/bn/traditional-indian-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে ঐতিহ্যবাহী ভারতীয় শাড়ি, সিল্ক, জামদানি ও তাঁতের শাড়ি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'ঐতিহ্যবাহী ভারতীয় শাড়ি', path: '/bn/traditional-indian-sarees' },
    ],
  },
  {
    path: '/bn/bengali-sarees',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/bengali-sarees',
    title: 'দিল্লিতে বাংলার শাড়ি | তাঁত, জামদানি ও উৎসবের শাড়ি | সুযোগ',
    description:
      'নয়াদিল্লির মহাবীর এনক্লেভে সুযোগ বুটিকে সুতপা সান্যাল সংকলিত বাংলার শাড়ি, তাঁত, জামদানি ও উৎসবের বুনন দেখুন। উপলব্ধ ডিজাইন ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/bengali-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.bengaliSarees,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে বাংলার শাড়ি, তাঁত ও ঐতিহ্যবাহী উৎসবের শাড়ি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'ঐতিহ্যবাহী ভারতীয় শাড়ি', path: '/bn/traditional-indian-sarees' },
      { name: 'বাংলার শাড়ি', path: '/bn/bengali-sarees' },
    ],
  },
  {
    path: '/bn/wedding-guest-sarees',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/wedding-guest-sarees',
    title: 'বিয়েবাড়ির শাড়ি ও রিসেপশন সাজ | সুযোগ বুটিক',
    description:
      'মহাবীর এনক্লেভ, দিল্লিতে গায়ে হলুদ, মেহেন্দি, সংগীত ও রিসেপশনের জন্য বিয়েবাড়ির শাড়ি ও ফ্যাশন জুয়েলারি দেখুন। ছবি ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/wedding-guest-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.weddingSarees,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে গায়ে হলুদ, মেহেন্দি, সংগীত, বিয়ে ও রিসেপশনের শাড়ি এবং ফ্যাশন জুয়েলারি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'বিয়েবাড়ির শাড়ি', path: '/bn/wedding-guest-sarees' },
    ],
  },
  {
    path: '/bn/festive-sarees',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/festive-sarees',
    title: 'উৎসবের শাড়ি, কুর্তি ও জুয়েলারি | সুযোগ বুটিক',
    description:
      'মহাবীর এনক্লেভ, দিল্লিতে দিওয়ালি, করবা চৌথ, দুর্গাপূজা, নবরাত্রি, রাখিবন্ধন ও সরস্বতী পূজার জন্য বাছাই করা শাড়ি, কুর্তি এবং ফ্যাশন জুয়েলারি দেখুন।',
    canonicalUrl: `${SITE_URL}/bn/festive-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.festiveSarees,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে দুর্গাপূজা, দিওয়ালি ও প্রতিটি উৎসবের জন্য শাড়ি, কুর্তি ও ফ্যাশন জুয়েলারি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'উৎসবের শাড়ি ও পোশাক', path: '/bn/festive-sarees' },
    ],
  },
  {
    path: '/bn/saree-jewellery-matching-guide',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/saree-jewellery-matching-guide',
    title: 'শাড়ি ও জুয়েলারি ম্যাচিং গাইড | সুযোগ বুটিক দিল্লি',
    description:
      'দিল্লির সুযোগ বুটিকের গাইড — কাপড়, শাড়ির রঙ, ব্লাউজের নেকলাইন ও কুর্তি অনুযায়ী ফ্যাশন জুয়েলারি ম্যাচিং পরামর্শ জানুন।',
    canonicalUrl: `${SITE_URL}/bn/saree-jewellery-matching-guide`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.matchingGuide,
    ogImageAlt:
      'শাড়ি ও জুয়েলারি ম্যাচিং গাইড — সুযোগ বুটিক, নয়াদিল্লিতে শাড়ির রঙ, কাপড় ও নেকলাইন অনুযায়ী ফ্যাশন জুয়েলারি সাজ',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'Style with Sutapa', path: '/bn/style-with-sutapa' },
      { name: 'শাড়ি ও জুয়েলারি ম্যাচিং গাইড', path: '/bn/saree-jewellery-matching-guide' },
    ],
  },
  {
    path: '/bn/kurtis',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/kurtis',
    title: 'দিল্লিতে মহিলাদের কুর্তি ও কুর্তি সেট | সুযোগ বুটিক',
    description:
      'মহাবীর এনক্লেভ, দিল্লিতে রোজকার ব্যবহার ও অফিসের জন্য আরামদায়ক সুতির ও প্রিন্টেড কুর্তি দেখুন। উপলব্ধ সাইজ ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.kurtis,
    ogImageAlt:
      'মহাবীর এনক্লেভ, নয়াদিল্লির সুযোগ বুটিকে মহিলাদের আরামদায়ক সুতির ও প্রিন্টেড কুর্তি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'কুর্তি', path: '/bn/kurtis' },
    ],
  },
  {
    path: '/bn/cotton-kurtis',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/cotton-kurtis',
    title: 'দিল্লিতে মহিলাদের জন্য সুতির কুর্তি | সুযোগ বুটিক',
    description:
      'মহাবীর এনক্লেভ, দিল্লিতে রোজকার ব্যবহার, অফিস ও আরামদায়ক সাজের জন্য মহিলাদের সুতির কুর্তি দেখুন। উপলব্ধ ডিজাইন, সাইজ ও দামের জন্য সুতপাকে WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/cotton-kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.cottonKurtis,
    ogImageAlt:
      'মহাবীর এনক্লেভ, নয়াদিল্লির সুযোগ বুটিকে মহিলাদের আরামদায়ক সুতির কুর্তি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'কুর্তি', path: '/bn/kurtis' },
      { name: 'সুতির কুর্তি', path: '/bn/cotton-kurtis' },
    ],
  },
  {
    path: '/bn/american-diamond-jewellery',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/american-diamond-jewellery',
    title: 'দিল্লিতে আমেরিকান ডায়মন্ড (এডি) জুয়েলারি | সুযোগ বুটিক',
    description:
      'দিল্লির সুযোগ বুটিকে আমেরিকান ডায়মন্ড নেকলেস সেট, ড্রপ দুল ও রোজকার এডি জুয়েলারি দেখুন। ছবি ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/american-diamond-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.jewellery,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে বিয়ে ও উৎসবের জন্য ট্রেন্ডি এডি জুয়েলারি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'ট্রেন্ডি এডি জুয়েলারি', path: '/bn/american-diamond-jewellery' },
    ],
  },
  {
    path: '/bn/gold-plated-jewellery',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/gold-plated-jewellery',
    title: 'দিল্লিতে গোল্ড-প্লেটেড জুয়েলারি | সুযোগ বুটিক',
    description:
      'মহাবীর এনক্লেভ, নয়াদিল্লির সুযোগ বুটিকে গোল্ড-প্লেটেড ফ্যাশন জুয়েলারি — নেকলেস সেট, ফ্লোরাল ঝুমকা ও চুড়ি দেখুন। আসল ছবি ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/gold-plated-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.goldPlatedJewellery,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে গোল্ড-প্লেটেড ফ্যাশন জুয়েলারি — নেকলেস সেট, ঝুমকা ও চুড়ি',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'গোল্ড-প্লেটেড জুয়েলারি', path: '/bn/gold-plated-jewellery' },
    ],
  },
  {
    path: '/bn/oxidized-jewellery',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/oxidized-jewellery',
    title: 'দিল্লিতে অক্সিডাইজড জুয়েলারি | সুযোগ বুটিক',
    description:
      'সুতির শাড়ি ও কুর্তির সাথে পরার জন্য সুযোগ বুটিক, দিল্লিতে রঙিন অক্সিডাইজড ফ্যাশন জুয়েলারি সেট দেখুন। উপলব্ধতা, আসল ছবি ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/oxidized-jewellery`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.oxidizedJewellery,
    ogImageAlt:
      'সুযোগ বুটিক, নয়াদিল্লিতে অক্সিডাইজড ফ্যাশন জুয়েলারি সেট ও ম্যাচিং দুল',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'অক্সিডাইজড জুয়েলারি', path: '/bn/oxidized-jewellery' },
    ],
  },
  {
    path: '/bn/style-with-sutapa',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/style-with-sutapa',
    title: 'Style with Sutapa | শাড়ি স্টাইলিং ও ফ্যাশন টিপস | সুযোগ',
    description:
      'নয়াদিল্লির মহাবীর এনক্লেভে অবস্থিত সুযোগ বুটিকের সুতপা সান্যালের সাথে শাড়ি ড্রেপিং, ভারতীয় কাপড় চেনার উপায় এবং ফ্যাশন জুয়েলারি ম্যাচিং টিপস জানুন।',
    canonicalUrl: `${SITE_URL}/bn/style-with-sutapa`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'Style with Sutapa — সুযোগ বুটিক, নয়াদিল্লির শাড়ি স্টাইলিং, ফ্যাব্রিক জ্ঞান ও ফ্যাশন জুয়েলারি ম্যাচিং পরামর্শ',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'Style with Sutapa', path: '/bn/style-with-sutapa' },
    ],
  },
  {
    path: '/bn/unique-collection',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/unique-collection',
    title: 'নতুন ডিজাইন ও ইউনিক কালেকশন | SUJOG Boutique',
    description:
      'সুযোগ (SUJOG) বুটিকের নতুন ডিজাইন (শান্তিনিকেতন কাঁথা শাল, কলকাতা কাপল সেট ও ধনেখালি তাঁত শাড়ি) এবং ইউনিক কালেকশন ভিডিও শোকেস দেখুন। উপলব্ধতা ও দামের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/unique-collection`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'SUJOG নতুন ডিজাইন ও ইউনিক কালেকশন — সুযোগ বুটিকের নতুন পণ্যের গ্যালারি ও ভিডিও শোকেস',
    indexable: true,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের সংগ্রহ', path: '/bn/collections' },
      { name: 'নতুন ডিজাইন ও ইউনিক কালেকশন', path: '/bn/unique-collection' },
    ],
  },
  {
    path: '/bn/our-inspiration',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/our-inspiration',
    title: 'আমাদের অনুপ্রেরণা ও মূল্যবোধ | সুযোগ বুটিক (SUJOG Boutique)',
    description:
      'পরম প্রেমময় শ্রী শ্রী ঠাকুর অনুকূলচন্দ্রের জীবনাদর্শ, কুটির শিল্প, শিল্প-ব্রত এবং পূজ্যপাদ শ্রী শ্রী আচার্যদেবের আশীর্বাদধন্য সুযোগ বুটিকের পথচলার গল্প জানুন।',
    canonicalUrl: `${SITE_URL}/bn/our-inspiration`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'মহাবীর এনক্লেভ, নয়াদিল্লির সুযোগ বুটিকের আধ্যাত্মিক অনুপ্রেরণা ও মূল্যবোধ',
    indexable: true,
    schemaType: 'AboutPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের অনুপ্রেরণা', path: '/bn/our-inspiration' },
    ],
  },
  {
    path: '/bn/visit-us',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/visit-us',
    title: 'মহাবীর এনক্লেভে শাড়ি ও ফ্যাশন বুটিক | সুযোগ বুটিক (SUJOG)',
    description:
      'বাঙালি কলোনি, মহাবীর এনক্লেভ পার্ট-১, নয়াদিল্লিতে সুযোগ বুটিকে আসুন। খোলার সময়, Google Maps পথনির্দেশ ও বুটিকে আসার তথ্যের জন্য WhatsApp করুন।',
    canonicalUrl: `${SITE_URL}/bn/visit-us`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'মহাবীর এনক্লেভ পার্ট-১, নয়াদিল্লিতে অবস্থিত সুযোগ বুটিকের ঠিকানা ও পথনির্দেশ',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'আমাদের বুটিকে আসুন', path: '/bn/visit-us' },
    ],
  },
  {
    path: '/bn/delhi-ncr-shopping-delivery',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/delhi-ncr-shopping-delivery',
    title: 'দিল্লি-এনসিআর শাড়ি, কুর্তি ও জুয়েলারি শপিং | সুযোগ',
    description:
      'দিল্লি-এনসিআর জুড়ে সুযোগ বুটিক থেকে শাড়ি, কুর্তি ও ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) কিনুন। ₹1,000+ অর্ডারে ফ্রি শিপিং।',
    canonicalUrl: `${SITE_URL}/bn/delhi-ncr-shopping-delivery`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'সুযোগ বুটিক — দিল্লি-এনসিআর জুড়ে শাড়ি, কুর্তি ও ফ্যাশন জুয়েলারি শপিং এবং ₹1,000+ অর্ডারে বিনামূল্যে ডেলিভারি',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'দিল্লি-এনসিআর শপিং ও ডেলিভারি', path: '/bn/delhi-ncr-shopping-delivery' },
    ],
  },
  {
    path: '/bn/contact-us',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/contact-us',
    title: 'সুযোগ বুটিক দিল্লিতে যোগাযোগ করুন | WhatsApp ও অনুসন্ধান',
    description: `শাড়ি, কুর্তি, ফ্যাশন জুয়েলারি ও দিল্লি বুটিক ভিজিটের জন্য ${siteConfig.officialName}-এ WhatsApp (${siteConfig.whatsapp}) বা ফর্মে যোগাযোগ করুন।`,
    canonicalUrl: `${SITE_URL}/bn/contact-us`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      'মহাবীর এনক্লেভ, নয়াদিল্লির সুযোগ বুটিকে WhatsApp, ফোন বা অনুসন্ধান ফর্মের মাধ্যমে যোগাযোগ',
    indexable: true,
    schemaType: 'ContactPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'যোগাযোগ করুন', path: '/bn/contact-us' },
    ],
  },
  {
    path: '/bn/privacy-policy',
    lang: 'bn',
    hreflang: LANGUAGE_HREFLANG.bn,
    ogLocale: LANGUAGE_OG_LOCALE.bn,
    translationGroup: '/privacy-policy',
    title: 'গোপনীয়তা নীতি | সুযোগ বুটিক (SUJOG Boutique)',
    description:
      'সুযোগ বুটিক অনুসন্ধান, WhatsApp চ্যাট, ঐচ্ছিক অ্যানালিটিক্স সম্মতি ও Netlify, Cloudinary, FormSubmit.co ও YouTube ব্যবহারের নিয়ম জানুন।',
    canonicalUrl: `${SITE_URL}/bn/privacy-policy`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'সুযোগ বুটিক গোপনীয়তা নীতি — মহাবীর এনক্লেভ, নয়াদিল্লি',
    indexable: true,
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'হোম', path: '/bn/' },
      { name: 'গোপনীয়তা নীতি', path: '/bn/privacy-policy' },
    ],
  },
];

export const NOT_FOUND_SEO: Omit<RouteSEOConfig, 'canonicalUrl' | 'schemaType'> = {
  path: '/404',
  lang: 'en',
  hreflang: LANGUAGE_HREFLANG.en,
  ogLocale: LANGUAGE_OG_LOCALE.en,
  title: 'Page Not Found | SUJOG Boutique',
  description:
    'The requested page could not be found. Explore SUJOG Boutique collections or contact us on WhatsApp.',
  ogType: 'website',
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: DEFAULT_OG_IMAGE_ALT,
  indexable: false,
  breadcrumbs: [],
};

/**
 * Prepared SEO configurations for specialist sub-category pages currently awaiting
 * verified merchandise photography and item-level textile details.
 */
export const FUTURE_SEO_CATEGORY_ROUTES: RouteSEOConfig[] = [
  {
    path: '/dhakai-jamdani-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    title: 'Dhakai Jamdani Sarees in Delhi | SUJOG Boutique',
    description:
      'Explore Dhakai Jamdani sarees curated at SUJOG Boutique in Mahavir Enclave, New Delhi. Connect with Sutapa on WhatsApp for close-up motif videos, available colours and prices.',
    canonicalUrl: `${SITE_URL}/dhakai-jamdani-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.bengaliSarees,
    ogImageAlt: 'Dhakai Jamdani sarees curated at SUJOG Boutique in New Delhi',
    indexable: false,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Traditional Indian Sarees', path: '/traditional-indian-sarees' },
      { name: 'Dhakai Jamdani Sarees', path: '/dhakai-jamdani-sarees' },
    ],
  },
  {
    path: '/tussar-silk-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    title: 'Tussar Silk Sarees in Delhi | SUJOG Boutique',
    description:
      'Discover Tussar silk sarees and festive drapes at SUJOG Boutique in New Delhi. Message Sutapa on WhatsApp for available colours, border videos and prices.',
    canonicalUrl: `${SITE_URL}/tussar-silk-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt: 'Tussar silk sarees curated at SUJOG Boutique in New Delhi',
    indexable: false,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Traditional Indian Sarees', path: '/traditional-indian-sarees' },
      { name: 'Tussar Silk Sarees', path: '/tussar-silk-sarees' },
    ],
  },
  {
    path: '/banarasi-linen-sarees',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    title: 'Banarasi Linen Sarees in Delhi | SUJOG Boutique',
    description:
      'Explore Banarasi Linen sarees curated for celebrations at SUJOG Boutique in New Delhi. Enquire with Sutapa on WhatsApp for available colours and prices.',
    canonicalUrl: `${SITE_URL}/banarasi-linen-sarees`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.sarees,
    ogImageAlt: 'Banarasi Linen sarees curated at SUJOG Boutique in New Delhi',
    indexable: false,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Traditional Indian Sarees', path: '/traditional-indian-sarees' },
      { name: 'Banarasi Linen Sarees', path: '/banarasi-linen-sarees' },
    ],
  },
  {
    path: '/kalamkari-kurtis',
    lang: 'en',
    hreflang: LANGUAGE_HREFLANG.en,
    ogLocale: LANGUAGE_OG_LOCALE.en,
    title: 'Kalamkari Kurtis in Delhi | SUJOG Boutique',
    description:
      'Discover Kalamkari-inspired kurtis at SUJOG Boutique in New Delhi. WhatsApp Sutapa for available designs, sizes and prices.',
    canonicalUrl: `${SITE_URL}/kalamkari-kurtis`,
    ogType: 'website',
    ogImage: CLOUDINARY_OG_IMAGES.kurtis,
    ogImageAlt: 'Kalamkari kurtis curated at SUJOG Boutique in New Delhi',
    indexable: false,
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Collection', path: '/collections' },
      { name: 'Kurtis', path: '/kurtis' },
      { name: 'Kalamkari Kurtis', path: '/kalamkari-kurtis' },
    ],
  },
];

export function normalizeRoutePath(pathname: string): string {
  return normalizeLanguageAwarePath(pathname);
}

export function getRouteSEO(pathname: string): RouteSEOConfig | null {
  const normalized = normalizeRoutePath(pathname);
  return INDEXABLE_ROUTES.find((route) => route.path === normalized) || null;
}

/**
 * Returns reciprocal hreflang alternates ONLY for the 6 translated commercial route groups.
 * Returns [] for the 6 English-only pages so search engines do not receive broken or mismatched alternates.
 */
export function getAlternateHreflangsForRoute(
  route: RouteSEOConfig | null
): HreflangAlternate[] {
  if (!route || !route.translationGroup) {
    return [];
  }

  const groupRoutes = INDEXABLE_ROUTES.filter(
    (candidate) => candidate.translationGroup === route.translationGroup
  );

  if (groupRoutes.length === 0) return [];

  const enRoute = groupRoutes.find((candidate) => candidate.lang === 'en');
  const alternates: HreflangAlternate[] = groupRoutes.map((candidate) => ({
    hreflang: candidate.hreflang,
    href: candidate.canonicalUrl,
  }));

  if (enRoute) {
    alternates.push({
      hreflang: 'x-default',
      href: enRoute.canonicalUrl,
    });
  }

  return alternates;
}

/**
 * Returns alternate og:locale values for a translated route group.
 */
export function getAlternateOgLocales(route: RouteSEOConfig | null): string[] {
  if (!route || !route.translationGroup) {
    return [];
  }
  return INDEXABLE_ROUTES.filter(
    (candidate) =>
      candidate.translationGroup === route.translationGroup &&
      candidate.lang !== route.lang
  ).map((candidate) => candidate.ogLocale);
}

export function buildStructuredDataGraph(
  route: RouteSEOConfig,
  faqItems?: ReadonlyArray<{ question: string; answer: string }>
): Record<string, unknown> {
  const sameAs = [
    siteConfig.socials.youtube,
    siteConfig.socials.instagram,
    siteConfig.socials.facebook,
    siteConfig.socials.whatsappChannel,
  ].filter(Boolean);

  const openDays = [
    'https://schema.org/Tuesday',
    'https://schema.org/Wednesday',
    'https://schema.org/Thursday',
    'https://schema.org/Friday',
    'https://schema.org/Saturday',
    'https://schema.org/Sunday',
  ];

  const streetAddress = [
    siteConfig.address.street,
    siteConfig.address.colony,
    siteConfig.address.landmark,
    siteConfig.address.locality,
  ].join(', ');

  const verifiedMapUrl =
    siteConfig.googleBusinessProfileUrl?.trim() ||
    (siteConfig.googlePlaceId?.trim()
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          siteConfig.address.fullText
        )}&destination_place_id=${encodeURIComponent(siteConfig.googlePlaceId.trim())}`
      : undefined);

  const businessDescriptionByLang: Record<AppLanguage, string> = {
    en: 'SUJOG Boutique is a welcoming Indian ethnic fashion boutique in Bengali Colony, Mahavir Enclave Part-1, New Delhi offering traditional Indian sarees (including Bengali Tant and Jamdani weaves), women’s kurtis, festive wear, Trendy AD Jewellery, Gold-Plated Jewellery, Oxidized Jewellery, and matching fashion accessories.',
    hi: 'सुयोग (SUJOG) बुटीक, बंगाली कॉलोनी, महावीर एन्क्लेव पार्ट-1, नई दिल्ली स्थित एक भौतिक भारतीय एथनिक फ़ैशन बुटीक है, जो पारंपरिक भारतीय साड़ियाँ (बंगाली ताँत व जामदानी सहित), महिलाओं की कुर्तियाँ, फ़ेस्टिव परिधान, ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड फ़ैशन ज्वेलरी और मैचिंग एक्सेसरीज़ प्रस्तुत करता है।',
    bn: 'সুযোগ (SUJOG) বুটিক হলো বেঙ্গলি কলোনি, মহাবীর এনক্লেভ পার্ট-১, নয়াদিল্লিতে অবস্থিত একটি ভারতীয় এথনিক ফ্যাশন বুটিক, যেখানে ঐতিহ্যবাহী ভারতীয় শাড়ি (বাংলার তাঁত ও জামদানিসহ), মহিলাদের কুর্তি, উৎসবের পোশাক, ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড ফ্যাশন জুয়েলারি এবং ম্যাচিং অ্যাক্সেসরিজ পাওয়া যায়।',
  };

  const businessEntity: Record<string, unknown> = {
    '@type': 'ClothingStore',
    '@id': BUSINESS_ID,
    name: siteConfig.officialName,
    alternateName: ['SUJOG', 'সুযোগ', 'सुयोग'],
    url: `${SITE_URL}/`,
    description: businessDescriptionByLang[route.lang] || businessDescriptionByLang.en,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 192,
      height: 192,
    },
    image: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    },
    founder: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: siteConfig.founder.name,
      jobTitle: 'Founder',
      url: `${SITE_URL}/our-inspiration#founder`,
      worksFor: {
        '@id': BUSINESS_ID,
      },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress,
      addressLocality: siteConfig.address.city,
      addressRegion: 'Delhi',
      postalCode: siteConfig.address.postalCode,
      addressCountry: 'IN',
    },
    ...(siteConfig.googleMapsCoordinates &&
    Number.isFinite(siteConfig.googleMapsCoordinates.latitude) &&
    Number.isFinite(siteConfig.googleMapsCoordinates.longitude)
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: siteConfig.googleMapsCoordinates.latitude,
            longitude: siteConfig.googleMapsCoordinates.longitude,
          },
        }
      : {}),
    ...(verifiedMapUrl ? { hasMap: verifiedMapUrl } : {}),
    areaServed: [
      { '@type': 'City', name: 'New Delhi' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: openDays,
        opens: '11:00',
        closes: '13:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: openDays,
        opens: '16:00',
        closes: '21:00',
      },
    ],
    paymentAccepted: 'UPI',
    currenciesAccepted: 'INR',
    sameAs,
  };

  // Single stable canonical WebSite identity across all 57 EN/HI/BN routes
  const websiteEntity: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: ['en-IN', 'hi-IN', 'bn-IN'],
    publisher: {
      '@id': BUSINESS_ID,
    },
  };

  const pageId = `${route.canonicalUrl}#webpage`;
  const breadcrumbId = `${route.canonicalUrl}#breadcrumb`;

  const webPageEntity: Record<string, unknown> = {
    '@type': route.schemaType,
    '@id': pageId,
    url: route.canonicalUrl,
    name: route.title,
    description: route.description,
    inLanguage: route.hreflang,
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    about: {
      '@id': BUSINESS_ID,
    },
    ...(route.schemaType === 'AboutPage'
      ? {
          mainEntity: {
            '@id': BUSINESS_ID,
          },
        }
      : {}),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: route.ogImage,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    },
  };

  const graph: Record<string, unknown>[] = [businessEntity, websiteEntity, webPageEntity];

  if (route.breadcrumbs.length > 0) {
    webPageEntity.breadcrumb = { '@id': breadcrumbId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: route.breadcrumbs.map((crumb, idx) => {
        const normalizedCrumbPath = normalizeLanguageAwarePath(crumb.path);
        const itemUrl =
          normalizedCrumbPath === '/'
            ? `${SITE_URL}/`
            : `${SITE_URL}${normalizedCrumbPath}`;
        return {
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: itemUrl,
        };
      }),
    });
  }

  if (faqItems && faqItems.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${route.canonicalUrl}#faq`,
      inLanguage: route.hreflang,
      isPartOf: { '@id': pageId },
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Reusable VideoObject + Article schema architecture prepared for future dedicated
 * evergreen video article pages when verified single-video watch pages are published.
 */
export interface VideoArticleSchemaInput {
  articleUrl: string;
  headline: string;
  description: string;
  videoId: string;
  thumbnailUrl: string;
  uploadDateIso: string;
  durationIso?: string;
}

export function buildVideoArticleStructuredData(
  input: VideoArticleSchemaInput
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.articleUrl,
    publisher: { '@id': BUSINESS_ID },
    video: {
      '@type': 'VideoObject',
      name: input.headline,
      description: input.description,
      thumbnailUrl: input.thumbnailUrl,
      uploadDate: input.uploadDateIso,
      ...(input.durationIso ? { duration: input.durationIso } : {}),
      embedUrl: `https://www.youtube-nocookie.com/embed/${input.videoId}`,
      contentUrl: `https://www.youtube.com/watch?v=${input.videoId}`,
    },
  };
}
