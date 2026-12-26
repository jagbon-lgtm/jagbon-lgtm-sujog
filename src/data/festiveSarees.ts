import { CLOUDINARY_MEDIA } from './cloudinaryMedia';
import { SITE_URL } from '../seo/seoConfig';

const CLOUDINARY_FESTIVAL_BASE =
  'https://res.cloudinary.com/nhhhz69v/image/upload/v1797783655/';

export const FESTIVAL_IDS = [
  'diwali',
  'karwa-chauth',
  'durga-puja',
  'navratri',
  'raksha-bandhan',
  'teej',
  'saraswati-puja',
  'poila-boishakh',
  'lohri',
  'kali-puja',
  'kojagori-lakshmi-puja',
  'basanta-utsav',
] as const;

export type FestivalId = (typeof FESTIVAL_IDS)[number];

export type FestivalVisualTheme =
  | 'photo'
  | 'emerald'
  | 'ruby'
  | 'marigold'
  | 'ivory';

export interface FestivalCardConfig {
  id: FestivalId;
  analyticsCategory: string;
  visualTheme: FestivalVisualTheme;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  secondaryLinkHref?: '/bengali-sarees' | '/traditional-indian-sarees' | '/kurtis' | '/cotton-kurtis' | '/american-diamond-jewellery';
}

export const FESTIVE_PAGE_MEDIA = {
  heroImageUrl: CLOUDINARY_MEDIA.occ002FestiveCelebrations,
  adJewelleryImageUrl: CLOUDINARY_MEDIA.adj003RedNecklaceSet,
  adJewelleryImageAlt:
    'SUJOG red stone American Diamond necklace set with matching drop earrings',
} as const;

export const FESTIVALS_CONFIG: readonly FestivalCardConfig[] = [
  {
    id: 'diwali',
    analyticsCategory: 'Traditional Indian Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-002-Festive-Celebrations.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/traditional-indian-sarees',
  },
  {
    id: 'karwa-chauth',
    analyticsCategory: 'Traditional Indian Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-009-Karwa-Chauth.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/traditional-indian-sarees',
  },
  {
    id: 'durga-puja',
    analyticsCategory: 'Bengali Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-010-Durga-Puja.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/bengali-sarees',
  },
  {
    id: 'navratri',
    analyticsCategory: 'Festive Sarees & Kurtis',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-011-Navratri.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/traditional-indian-sarees',
  },
  {
    id: 'raksha-bandhan',
    analyticsCategory: "Women's Kurtis",
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-012-Raksha-Bandhan.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/kurtis',
  },
  {
    id: 'teej',
    analyticsCategory: 'Festive Sarees & Kurtis',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-013-Teej.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/traditional-indian-sarees',
  },
  {
    id: 'saraswati-puja',
    analyticsCategory: 'Bengali Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-003-Puja-and-Religious-Gatherings.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/bengali-sarees',
  },
  {
    id: 'poila-boishakh',
    analyticsCategory: 'Bengali Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-014-Poila-Boishakh.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/bengali-sarees',
  },
  {
    id: 'lohri',
    analyticsCategory: 'Festive Sarees & Outfits',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-015-Lohri.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/traditional-indian-sarees',
  },
  {
    id: 'kali-puja',
    analyticsCategory: 'Bengali Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-016-Kali-Puja.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/bengali-sarees',
  },
  {
    id: 'kojagori-lakshmi-puja',
    analyticsCategory: 'Bengali Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-017-Kojagori-Lakshmi-Puja.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/bengali-sarees',
  },
  {
    id: 'basanta-utsav',
    analyticsCategory: 'Bengali Sarees',
    visualTheme: 'photo',
    imageUrl: `${CLOUDINARY_FESTIVAL_BASE}SJ-OCC-018-Basanta-Utsav.webp`,
    imageWidth: 1254,
    imageHeight: 1254,
    secondaryLinkHref: '/bengali-sarees',
  },
] as const;

export function isFestivalId(value: string): value is FestivalId {
  return (FESTIVAL_IDS as readonly string[]).includes(value);
}

export function extractFestivalIdFromHash(hash?: string): FestivalId | null {
  if (!hash) return null;
  const cleaned = hash.replace(/^#/, '').trim().toLowerCase();
  return isFestivalId(cleaned) ? cleaned : null;
}

export interface FestivalCampaignUrls {
  festivalId: FestivalId;
  en: string;
  hi: string;
  bn: string;
}

export const FESTIVE_CAMPAIGN_URLS: readonly FestivalCampaignUrls[] =
  FESTIVAL_IDS.map((festivalId) => ({
    festivalId,
    en: `${SITE_URL}/festive-sarees#${festivalId}`,
    hi: `${SITE_URL}/hi/festive-sarees#${festivalId}`,
    bn: `${SITE_URL}/bn/festive-sarees#${festivalId}`,
  }));
