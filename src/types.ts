export interface AddressInfo {
  street: string;
  colony: string;
  landmark: string;
  locality: string;
  city: string;
  cityPin: string;
  postalCode: string;
  country: string;
  multilineLines: string[];
  fullText: string;
}

export interface BusinessHoursInfo {
  days: string;
  morning: string;
  evening: string;
  sessionsCompact: string;
  sessionsAnd: string;
  closedNote: string;
  summary: string;
}

export interface BoutiquePhotoSlot {
  url?: string;
  alt: string;
  label: string;
}

export interface BoutiquePhotoSlots {
  exterior?: BoutiquePhotoSlot;
  entrance?: BoutiquePhotoSlot;
  interior?: BoutiquePhotoSlot;
  sareeDisplay?: BoutiquePhotoSlot;
  kurtiCollection?: BoutiquePhotoSlot;
  adJewelleryDisplay?: BoutiquePhotoSlot;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
  whatsappChannel: string;
}

export interface FounderInfo {
  name: string;
  photoUrl?: string;
  bioParagraphs: string[];
}

export type ProductGalleryViewType =
  | 'model'
  | 'flatLay'
  | 'detail'
  | 'lifestyle'
  | 'drape';

export interface ProductGalleryImage {
  imageUrl: string;
  viewType: ProductGalleryViewType;
  alt: string;
  width: number;
  height: number;
}

export interface ProductItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  badge?: string;
  productCode?: string;
  productType?: 'saree' | 'kurti' | 'jewellery' | 'ornament' | 'shawl' | 'couple_set';
  sizingNote?: string;
  aspect?: 'square' | 'portrait';
  width?: number;
  height?: number;
  additionalImages?: ProductGalleryImage[];
}

export interface CollectionCategory {
  id: string;
  title: string;
  description: string;
  items: ProductItem[];
}

export interface AppConfig {
  brandName: string;
  officialName: string;
  websiteUrl: string;
  logoUrl: string;
  bengaliTagline: string;
  englishTagline: string;
  address: AddressInfo;
  googleMapsDirectionsUrl: string;
  googleMapsEmbedUrl?: string;
  googlePlaceId?: string;
  googleBusinessProfileUrl?: string;
  googleReviewUrl?: string;
  googleReviewsReadUrl?: string;
  googleMapsCoordinates?: {
    latitude: number;
    longitude: number;
  };
  openingHours: string;
  hours: BusinessHoursInfo;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  googleFormEmbedUrl: string;
  socials: SocialLinks;
  founder: FounderInfo;
  adJewelleryImageUrl?: string;
  adJewelleryImageAlt?: string;
  boutiquePhotos?: BoutiquePhotoSlots;
  homepageCategories: {
    title: string;
    description: string;
    imageUrl: string;
    categoryRoute: string;
  }[];
  collections: CollectionCategory[];
}
