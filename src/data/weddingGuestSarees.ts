import { CLOUDINARY_MEDIA } from './cloudinaryMedia';
import { ConversionEnquiryType } from '../utils/conversionEvents';

export type WeddingFunctionId =
  | 'haldi'
  | 'mehendi'
  | 'sangeet'
  | 'wedding_ceremony'
  | 'reception';

export interface WeddingFunctionCardConfig {
  id: WeddingFunctionId;
  enquiryType: ConversionEnquiryType;
  weddingOccasion: WeddingFunctionId;
  /** Unique authentic boutique photo (never repeated across the 5 cards), or bespoke editorial card styling */
  imageUrl?: string;
  visualTheme: 'photo' | 'emerald_sangeet' | 'ivory_reception';
}

export const WEDDING_GUEST_PAGE_MEDIA = {
  heroImageUrl: CLOUDINARY_MEDIA.sar020BaluchariGreenRed,
  adJewelleryImageUrl: CLOUDINARY_MEDIA.adj005GreenNecklaceModel,
  adJewelleryImageAlt:
    'Model wearing SUJOG green American Diamond necklace set with matching earrings',
} as const;

export const WEDDING_FUNCTIONS_CONFIG: readonly WeddingFunctionCardConfig[] = [
  {
    id: 'haldi',
    enquiryType: 'haldi_outfit',
    weddingOccasion: 'haldi',
    imageUrl: CLOUDINARY_MEDIA.sar014JamdaniYellowOrange,
    visualTheme: 'photo',
  },
  {
    id: 'mehendi',
    enquiryType: 'mehendi_outfit',
    weddingOccasion: 'mehendi',
    imageUrl: CLOUDINARY_MEDIA.kur002MintModel,
    visualTheme: 'photo',
  },
  {
    id: 'sangeet',
    enquiryType: 'sangeet_outfit',
    weddingOccasion: 'sangeet',
    visualTheme: 'emerald_sangeet',
  },
  {
    id: 'wedding_ceremony',
    enquiryType: 'wedding_ceremony',
    weddingOccasion: 'wedding_ceremony',
    imageUrl: CLOUDINARY_MEDIA.sar008RedGoldFan,
    visualTheme: 'photo',
  },
  {
    id: 'reception',
    enquiryType: 'reception_sarees',
    weddingOccasion: 'reception',
    visualTheme: 'ivory_reception',
  },
] as const;
