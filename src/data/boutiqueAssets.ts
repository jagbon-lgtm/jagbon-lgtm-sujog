export interface BoutiquePhotoAsset {
  id: string;
  imageUrl: string;
  width: number;
  height: number;
  label: string;
}

const CLOUDINARY_BASE = 'https://res.cloudinary.com/nhhhz69v/image/upload/';

/**
 * Verified active SUJOG Boutique and Founder Cloudinary assets (1254 × 1254 WebP).
 * User-supplied versioned URLs are preserved verbatim; remaining assets use
 * versionless delivery URLs following the supplied public ID structure.
 */
export const BOUTIQUE_ASSETS = {
  // Active homepage editorial pair
  'SJ-BTQ-006': {
    id: 'SJ-BTQ-006',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-006-Illuminated-Wall-Sign.webp`,
    width: 1254,
    height: 1254,
    label: 'Illuminated Wall Sign',
  },
  'SJ-BTQ-008': {
    id: 'SJ-BTQ-008',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-008-Saree-Showcase.webp`,
    width: 1254,
    height: 1254,
    label: 'Saree Showcase',
  },

  // Active Visit Us 6-photo gallery
  'SJ-BTQ-013': {
    id: 'SJ-BTQ-013',
    imageUrl: `${CLOUDINARY_BASE}v1797738645/SJ-BTQ-013-Showroom-and-Counter.webp`,
    width: 1254,
    height: 1254,
    label: 'Showroom and Counter',
  },
  'SJ-BTQ-002': {
    id: 'SJ-BTQ-002',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-002-Illuminated-Jewellery-Wall.webp`,
    width: 1254,
    height: 1254,
    label: 'Illuminated Jewellery Wall',
  },
  'SJ-BTQ-007': {
    id: 'SJ-BTQ-007',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-007-Kurti-and-Saree-Rack.webp`,
    width: 1254,
    height: 1254,
    label: 'Kurti and Saree Rack',
  },
  'SJ-BTQ-010': {
    id: 'SJ-BTQ-010',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-010-Hanging-Sarees.webp`,
    width: 1254,
    height: 1254,
    label: 'Hanging Sarees',
  },
  'SJ-BTQ-012': {
    id: 'SJ-BTQ-012',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-012-Saree-Display-Table.webp`,
    width: 1254,
    height: 1254,
    label: 'Saree Display Table',
  },

  // Latest corrected exterior street sign (Visit Us & Contact Us)
  'SJ-BTQ-004': {
    id: 'SJ-BTQ-004',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-004-Street-Sign.webp`,
    width: 1254,
    height: 1254,
    label: 'Street Sign',
  },

  // Homepage Card 3 — What's New at SUJOG authentic boutique display (Phase 12A.2)
  'SJ-BTQ-011': {
    id: 'SJ-BTQ-011',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-011-Saree-Shelves.webp`,
    width: 1254,
    height: 1254,
    label: 'Saree Shelves',
  },

  // Founder portrait (exclusively for Homepage Meet Sutapa & Our Inspiration founder section, once each per locale)
  'SJ-SUT-001': {
    id: 'SJ-SUT-001',
    imageUrl: `${CLOUDINARY_BASE}v1797740484/SJ-SUT-001-Founder-at-Boutique.webp`,
    width: 1254,
    height: 1254,
    label: 'Founder at Boutique',
  },
} as const satisfies Record<string, BoutiquePhotoAsset>;

export const BOUTIQUE_HOMEPAGE_PHOTOS = [
  BOUTIQUE_ASSETS['SJ-BTQ-006'],
  BOUTIQUE_ASSETS['SJ-BTQ-008'],
] as const;

export const BOUTIQUE_GALLERY_PHOTOS = [
  BOUTIQUE_ASSETS['SJ-BTQ-013'],
  BOUTIQUE_ASSETS['SJ-BTQ-002'],
  BOUTIQUE_ASSETS['SJ-BTQ-007'],
  BOUTIQUE_ASSETS['SJ-BTQ-008'],
  BOUTIQUE_ASSETS['SJ-BTQ-010'],
  BOUTIQUE_ASSETS['SJ-BTQ-012'],
] as const;

export type BoutiqueGalleryPhotoId =
  (typeof BOUTIQUE_GALLERY_PHOTOS)[number]['id'];

export const BOUTIQUE_STREET_SIGN_PHOTO = BOUTIQUE_ASSETS['SJ-BTQ-004'];

export const FOUNDER_BOUTIQUE_PHOTO = BOUTIQUE_ASSETS['SJ-SUT-001'];

/**
 * Verified reserve photographs retained for future editorial updates.
 * Intentionally NOT displayed or preloaded on any public page in Phase 11F.
 */
export const BOUTIQUE_RESERVE_PHOTOS: readonly BoutiquePhotoAsset[] = [
  {
    id: 'SJ-BTQ-001',
    imageUrl: `${CLOUDINARY_BASE}v1797738648/SJ-BTQ-001-Jewellery-Wall.webp`,
    width: 1254,
    height: 1254,
    label: 'Jewellery Wall',
  },
  {
    id: 'SJ-BTQ-003',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-003-Entrance-Portrait.webp`,
    width: 1254,
    height: 1254,
    label: 'Entrance Portrait',
  },
  {
    id: 'SJ-BTQ-005',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-005-Saree-Selection.webp`,
    width: 1254,
    height: 1254,
    label: 'Saree Selection',
  },
  {
    id: 'SJ-BTQ-009',
    imageUrl: `${CLOUDINARY_BASE}SJ-BTQ-009-Folded-Textiles.webp`,
    width: 1254,
    height: 1254,
    label: 'Folded Textiles',
  },
];
