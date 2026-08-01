export interface AddressInfo {
  street: string;
  landmark: string;
  locality: string;
  cityPin: string;
  fullText: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
}

export interface FounderInfo {
  name: string;
  photoUrl: string;
  bioParagraphs: string[];
}

export interface ProductItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl: string;
  badge?: string;
}

export interface CollectionCategory {
  id: string;
  title: string;
  description: string;
  items: ProductItem[];
}

export interface AppConfig {
  brandName: string;
  logoUrl: string;
  storefrontImageUrl?: string;
  bengaliTagline: string;
  englishTagline: string;
  address: AddressInfo;
  googleMapsDirectionsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  formRecipientEmail?: string;
  googleFormEmbedUrl: string;
  socials: SocialLinks;
  founder: FounderInfo;
  homepageCategories: {
    title: string;
    description: string;
    imageUrl: string;
    categoryRoute: string;
  }[];
  collections: CollectionCategory[];
}
