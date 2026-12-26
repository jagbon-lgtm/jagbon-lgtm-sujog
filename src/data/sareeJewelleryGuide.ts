import { CLOUDINARY_MEDIA } from './cloudinaryMedia';

export const STYLING_GUIDE_ANCHORS = [
  'share-your-outfit',
  'fabric-matching',
  'colour-matching',
  'neckline-guide',
  'kurti-jewellery',
  'ad-jewellery',
  'styling-videos',
] as const;

export type StylingGuideAnchorId = (typeof STYLING_GUIDE_ANCHORS)[number];

export const SAREE_FABRIC_IDS = [
  'silk',
  'cotton',
  'jamdani-woven',
  'printed-floral',
  'festive-wedding',
] as const;

export type SareeFabricId = (typeof SAREE_FABRIC_IDS)[number];

export interface SareeFabricConfig {
  id: SareeFabricId;
  analyticsCategory: string;
  targetHref: string;
}

export const SAREE_FABRIC_CONFIG: SareeFabricConfig[] = [
  {
    id: 'silk',
    analyticsCategory: 'Silk Sarees',
    targetHref: '/traditional-indian-sarees',
  },
  {
    id: 'cotton',
    analyticsCategory: 'Cotton Sarees',
    targetHref: '/traditional-indian-sarees',
  },
  {
    id: 'jamdani-woven',
    analyticsCategory: 'Jamdani & Woven Sarees',
    targetHref: '/bengali-sarees',
  },
  {
    id: 'printed-floral',
    analyticsCategory: 'Printed & Floral Sarees',
    targetHref: '/traditional-indian-sarees',
  },
  {
    id: 'festive-wedding',
    analyticsCategory: 'Festive & Wedding Guest Sarees',
    targetHref: '/wedding-guest-sarees',
  },
];

export const SAREE_COLOUR_IDS = [
  'red-maroon',
  'green',
  'yellow-mustard',
  'blue-navy',
  'pink',
  'black',
  'white-ivory',
  'purple',
  'pastel',
  'multicoloured-prints',
] as const;

export type SareeColourId = (typeof SAREE_COLOUR_IDS)[number];

export interface SareeColourPreset {
  id: SareeColourId;
  swatchBackground: string;
  swatchBorder: string;
  analyticsValue: string;
}

export const SAREE_COLOUR_PRESETS: SareeColourPreset[] = [
  {
    id: 'red-maroon',
    swatchBackground: 'linear-gradient(135deg, #9B1B30 0%, #6D1120 100%)',
    swatchBorder: '#530D19',
    analyticsValue: 'red_maroon',
  },
  {
    id: 'green',
    swatchBackground: 'linear-gradient(135deg, #1E6B47 0%, #0F472D 100%)',
    swatchBorder: '#0B3521',
    analyticsValue: 'green',
  },
  {
    id: 'yellow-mustard',
    swatchBackground: 'linear-gradient(135deg, #E2A926 0%, #B87D14 100%)',
    swatchBorder: '#8D5E0D',
    analyticsValue: 'yellow_mustard',
  },
  {
    id: 'blue-navy',
    swatchBackground: 'linear-gradient(135deg, #1B4B82 0%, #12294D 100%)',
    swatchBorder: '#0C1B35',
    analyticsValue: 'blue_navy',
  },
  {
    id: 'pink',
    swatchBackground: 'linear-gradient(135deg, #D4477B 0%, #A92D5C 100%)',
    swatchBorder: '#7D1E43',
    analyticsValue: 'pink',
  },
  {
    id: 'black',
    swatchBackground: 'linear-gradient(135deg, #2D2D32 0%, #121215 100%)',
    swatchBorder: '#000000',
    analyticsValue: 'black',
  },
  {
    id: 'white-ivory',
    swatchBackground: 'linear-gradient(135deg, #FAF6EB 0%, #E7DFC8 100%)',
    swatchBorder: '#B79B6B',
    analyticsValue: 'white_ivory',
  },
  {
    id: 'purple',
    swatchBackground: 'linear-gradient(135deg, #6E327C 0%, #481D54 100%)',
    swatchBorder: '#33123D',
    analyticsValue: 'purple',
  },
  {
    id: 'pastel',
    swatchBackground:
      'linear-gradient(135deg, #E8C5C8 0%, #CFE0D4 55%, #D9D2E6 100%)',
    swatchBorder: '#9A8A88',
    analyticsValue: 'pastel',
  },
  {
    id: 'multicoloured-prints',
    swatchBackground:
      'linear-gradient(135deg, #9B1B30 0%, #E2A926 35%, #1E6B47 68%, #1B4B82 100%)',
    swatchBorder: '#5C4620',
    analyticsValue: 'multicoloured_prints',
  },
];

export const BLOUSE_NECKLINE_IDS = [
  'round',
  'v-neck',
  'boat',
  'high',
  'square',
  'deep',
] as const;

export type BlouseNecklineId = (typeof BLOUSE_NECKLINE_IDS)[number];

export const KURTI_STYLE_IDS = [
  'everyday-cotton',
  'office-wear',
  'printed',
  'embroidered',
  'festive',
] as const;

export type KurtiStyleId = (typeof KURTI_STYLE_IDS)[number];

export const STYLING_GUIDE_MEDIA = {
  heroImageUrl: CLOUDINARY_MEDIA.sar006GadwalMagenta,
  adJewelleryImageUrl: CLOUDINARY_MEDIA.adj006RedNecklaceModel,
};

export const STYLING_COLOUR_EVENT = 'sujog:styling-colour-change';

export function dispatchStylingColourSelection(
  colourId: SareeColourId | null
): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<{ colourId: SareeColourId | null }>(STYLING_COLOUR_EVENT, {
      detail: { colourId },
    })
  );
}
