import { siteConfig } from '../config';
import type { ProductGalleryImage } from '../types';
import { CLOUDINARY_MEDIA } from './cloudinaryMedia';
import { BOUTIQUE_ASSETS } from './boutiqueAssets';

export interface HomepageCategoryTile {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  kickerLabel?: string;
  variant?: 'image' | 'editorial_dark' | 'whatsapp_enquiry';
  imageFit?: 'contain' | 'cover-top' | 'cover-center';
  href: string;
  futureSeoPath: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface VerifiedArrivalItem {
  id: string;
  productCode: string;
  productType: 'saree' | 'shawl' | 'couple_set';
  collectionId:
    | 'woollen-kantha-shawls'
    | 'kolkata-couple-sets'
    | 'dhonekhali-taant-sarees';
  collectionName: string;
  name: string;
  description: string;
  sizingNote?: string;
  categoryId: string;
  categoryName: string;
  /** Optional confirmed price; strictly omitted when pricing is confirmed via WhatsApp. */
  priceInr?: number;
  imageUrl: string;
  imageAlt: string;
  width: number;
  height: number;
  images: readonly ProductGalleryImage[];
  productUrl: string;
}

export interface BudgetGroupItem {
  id: string;
  categoryGroup: 'kurtis' | 'sarees';
  categoryLabel: string;
  budgetLabel: string;
  maxPriceInr: number;
  hasVerifiedInventory: boolean;
  collectionHref: string;
}

export interface OccasionDiscoveryItem {
  id: string;
  name: string;
  subtitle: string;
  stylingNote: string;
  garmentHint: string;
  whatsappPromptOverride?: string;
  collectionHref: string;
  imageUrl: string;
  imageAlt: string;
}

export interface StyleVideoItem {
  id: string;
  title: string;
  youtubeVideoId: string;
  thumbnailUrl: string;
  topic: string;
  relatedProductIds: string[];
}

export interface CustomerReviewItem {
  id: string;
  customerName: string;
  reviewText: string;
  verifiedSource: string;
  reviewDate: string;
  customerPhotoUrl?: string;
}

export const SHOP_BY_CATEGORY_ITEMS: HomepageCategoryTile[] = [
  {
    id: 'traditional-indian-sarees',
    slug: 'traditional-indian-sarees',
    title: 'Traditional Indian Sarees',
    subtitle: 'Discover timeless weaves and beautiful sarees for every occasion.',
    ctaLabel: 'Explore Sarees',
    variant: 'image',
    href: '/traditional-indian-sarees',
    futureSeoPath: '/traditional-indian-sarees',
    imageUrl: CLOUDINARY_MEDIA.sar019JamdaniRedGreen,
    imageAlt:
      'Red and green Jamdani saree (SJ-SAR-019) curated at SUJOG Boutique in New Delhi',
  },
  {
    id: 'daily-wear-kurtis',
    slug: 'daily-wear-kurtis',
    title: 'Everyday Kurtis',
    subtitle: 'Comfortable styles for everyday wear.',
    ctaLabel: 'Explore Kurtis',
    variant: 'image',
    href: '/kurtis',
    futureSeoPath: '/kurtis',
    imageUrl: CLOUDINARY_MEDIA.kur001002003Banner,
    imageAlt:
      'Jamdani Floral 3-Piece Kurti Collection (SJ-KUR-001, SJ-KUR-002, SJ-KUR-003) at SUJOG Boutique',
  },
  {
    id: 'festive-wear',
    slug: 'festive-wear',
    title: 'Festive Collection',
    subtitle: 'Celebrate every occasion.',
    ctaLabel: 'Explore Festive Collection',
    variant: 'image',
    href: '/festive-sarees',
    futureSeoPath: '/festive-sarees',
    imageUrl: CLOUDINARY_MEDIA.occ002FestiveCelebrations,
    imageAlt:
      'Festive sarees and celebration ethnic wear (SJ-OCC-002) at SUJOG Boutique',
  },
  {
    id: 'artificial-jewellery',
    slug: 'american-diamond-jewellery',
    kickerLabel: 'Fashion Jewellery',
    title: 'Trendy AD Jewellery',
    subtitle:
      'Discover elegant American Diamond jewellery for everyday styling and special occasions.',
    ctaLabel: 'Explore AD Jewellery',
    variant: 'image',
    imageFit: 'contain',
    href: '/american-diamond-jewellery',
    futureSeoPath: '/american-diamond-jewellery',
    imageUrl: siteConfig.adJewelleryImageUrl,
    imageAlt:
      siteConfig.adJewelleryImageAlt ||
      'Trendy AD Jewellery — sparkling American Diamond fashion jewellery at SUJOG Boutique',
  },
  {
    id: 'matching-ornaments',
    slug: 'matching-ornaments',
    kickerLabel: 'Matching Ornaments',
    title: 'Complete Your Look',
    subtitle:
      'Find the perfect jewellery to complement your saree or kurti.',
    ctaLabel: 'Explore Matching Guide',
    variant: 'image',
    imageFit: 'cover-top',
    href: '/saree-jewellery-matching-guide',
    futureSeoPath: '/saree-jewellery-matching-guide',
    imageUrl: CLOUDINARY_MEDIA.adj006RedNecklaceModel,
    imageAlt:
      'Model wearing a maroon embroidered saree paired with a matching ruby-red American Diamond necklace set (SJ-ADJ-006) at SUJOG Boutique',
  },
  {
    id: 'new-arrivals',
    slug: 'new-arrivals',
    kickerLabel: 'New Arrivals',
    title: "What's New at SUJOG",
    subtitle:
      'Discover our latest styles and ask Sutapa about new arrivals and availability.',
    ctaLabel: 'View Highlights',
    variant: 'whatsapp_enquiry',
    imageFit: 'cover-center',
    href: '/unique-collection',
    futureSeoPath: '/unique-collection',
    imageUrl: BOUTIQUE_ASSETS['SJ-BTQ-011'].imageUrl,
    imageAlt:
      'Folded traditional Indian sarees and boxed jewellery neatly displayed on shelves inside SUJOG Boutique (SJ-BTQ-011)',
  },
];

// Phase 12D.2 — Five verified New Arrival product designs (12 unique owner-supplied Cloudinary images).
// Prices are intentionally omitted and confirmed personally on WhatsApp (+91 85888 64841).
export const VERIFIED_LATEST_ARRIVALS: VerifiedArrivalItem[] = [
  {
    id: 'SJ-SHW-001',
    productCode: 'SJ-SHW-001',
    productType: 'shawl',
    collectionId: 'woollen-kantha-shawls',
    collectionName: 'Pure Woollen Kantha & Patchwork Shawls',
    name: 'Red & Black Shantiniketan Woollen Kantha Shawl',
    description:
      'A pure woollen shawl featuring handcrafted Kantha stitching and patchwork artwork from Shantiniketan in a red and black colour combination.',
    categoryId: 'new-arrivals',
    categoryName: 'New Arrivals',
    imageUrl: CLOUDINARY_MEDIA.shw001Model,
    imageAlt:
      'Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique',
    width: 1122,
    height: 1402,
    images: [
      {
        imageUrl: CLOUDINARY_MEDIA.shw001Model,
        viewType: 'model',
        alt: 'Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique',
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.shw001FlatLay,
        viewType: 'flatLay',
        alt: 'Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) flat-lay view showing full handcrafted Kantha and patchwork layout',
        width: 1122,
        height: 1402,
      },
    ],
    productUrl: '/collections#product-red-black-shantiniketan-woollen-kantha-shawl',
  },
  {
    id: 'SJ-SHW-002',
    productCode: 'SJ-SHW-002',
    productType: 'shawl',
    collectionId: 'woollen-kantha-shawls',
    collectionName: 'Pure Woollen Kantha & Patchwork Shawls',
    name: 'Mustard & Black Shantiniketan Woollen Kantha Shawl',
    description:
      'A pure woollen shawl featuring handcrafted Kantha stitching and patchwork artwork from Shantiniketan in a mustard and black colour combination.',
    categoryId: 'new-arrivals',
    categoryName: 'New Arrivals',
    imageUrl: CLOUDINARY_MEDIA.shw002Model,
    imageAlt:
      'Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique',
    width: 1122,
    height: 1402,
    images: [
      {
        imageUrl: CLOUDINARY_MEDIA.shw002Model,
        viewType: 'model',
        alt: 'Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique',
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.shw002Drape,
        viewType: 'drape',
        alt: 'Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) draped view highlighting mustard and black Kantha patchwork borders',
        width: 1122,
        height: 1402,
      },
    ],
    productUrl: '/collections#product-mustard-black-shantiniketan-woollen-kantha-shawl',
  },
  {
    id: 'SJ-CPL-001',
    productCode: 'SJ-CPL-001',
    productType: 'couple_set',
    collectionId: 'kolkata-couple-sets',
    collectionName: 'Handcrafted Kolkata Couple Sets',
    name: 'Mustard & Black Handcrafted Chariot Couple Set',
    description:
      "A coordinated traditional saree and men's Panjabi featuring handcrafted Kolkata-inspired chariot artwork from Shantiniketan.",
    sizingNote: 'Panjabi sizes: 40 and 42. Custom sizing available on enquiry.',
    categoryId: 'new-arrivals',
    categoryName: 'New Arrivals',
    imageUrl: CLOUDINARY_MEDIA.cpl001Model,
    imageAlt:
      "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) showing coordinated saree and men's Bengali Panjabi with Shantiniketan artwork at SUJOG Boutique",
    width: 1122,
    height: 1402,
    images: [
      {
        imageUrl: CLOUDINARY_MEDIA.cpl001Model,
        viewType: 'model',
        alt: "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) showing coordinated saree and men's Bengali Panjabi with Shantiniketan artwork at SUJOG Boutique",
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.cpl001FlatLay,
        viewType: 'flatLay',
        alt: "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) flat-lay showing the full coordinated saree and men's Panjabi set",
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.cpl001Detail,
        viewType: 'detail',
        alt: 'Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) close-up craftsmanship detail of handcrafted Kolkata-inspired chariot artwork',
        width: 1122,
        height: 1402,
      },
    ],
    productUrl: '/collections#product-mustard-black-handcrafted-chariot-couple-set',
  },
  {
    id: 'SJ-CPL-002',
    productCode: 'SJ-CPL-002',
    productType: 'couple_set',
    collectionId: 'kolkata-couple-sets',
    collectionName: 'Handcrafted Kolkata Couple Sets',
    name: 'Handcrafted Kolkata Heritage Couple Set',
    description:
      "A coordinated traditional saree and men's Panjabi featuring Kolkata-inspired handcrafted artwork from Shantiniketan.",
    sizingNote: 'Panjabi sizes: 40 and 42. Custom sizing available on enquiry.',
    categoryId: 'new-arrivals',
    categoryName: 'New Arrivals',
    imageUrl: CLOUDINARY_MEDIA.cpl002Model,
    imageAlt:
      "Handcrafted Kolkata Heritage Couple Set (SJ-CPL-002) showing coordinated saree and men's Bengali Panjabi with Shantiniketan heritage artwork at SUJOG Boutique",
    width: 1122,
    height: 1402,
    images: [
      {
        imageUrl: CLOUDINARY_MEDIA.cpl002Model,
        viewType: 'model',
        alt: "Handcrafted Kolkata Heritage Couple Set (SJ-CPL-002) showing coordinated saree and men's Bengali Panjabi with Shantiniketan heritage artwork at SUJOG Boutique",
        width: 1122,
        height: 1402,
      },
    ],
    productUrl: '/collections#product-handcrafted-kolkata-heritage-couple-set',
  },
  {
    id: 'SJ-TNT-001',
    productCode: 'SJ-TNT-001',
    productType: 'saree',
    collectionId: 'dhonekhali-taant-sarees',
    collectionName: 'Hand-Painted Dhonekhali Taant Sarees',
    name: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree',
    description:
      'A traditional Dhonekhali Taant saree featuring handcrafted fabric painting from Shantiniketan, with red paisley motifs and an ivory colour palette.',
    categoryId: 'traditional-indian-sarees',
    categoryName: 'Traditional Indian Sarees',
    imageUrl: CLOUDINARY_MEDIA.tnt001Model,
    imageAlt:
      'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) modelled with Shantiniketan hand-painted red paisley motifs at SUJOG Boutique',
    width: 1122,
    height: 1402,
    images: [
      {
        imageUrl: CLOUDINARY_MEDIA.tnt001Model,
        viewType: 'model',
        alt: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) modelled with Shantiniketan hand-painted red paisley motifs at SUJOG Boutique',
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.tnt001FlatLay,
        viewType: 'flatLay',
        alt: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) flat-lay view showing full ivory body, red border and paisley pallu artwork',
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.tnt001Detail,
        viewType: 'detail',
        alt: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) craftsmanship close-up of hand-painted red paisley motifs from Shantiniketan',
        width: 1122,
        height: 1402,
      },
      {
        imageUrl: CLOUDINARY_MEDIA.tnt001Lifestyle,
        viewType: 'lifestyle',
        alt: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) lifestyle drape view showing elegant traditional styling',
        width: 1122,
        height: 1402,
      },
    ],
    productUrl: '/traditional-indian-sarees#SJ-TNT-001',
  },
];

// Proposed budget groups; hidden on the homepage while hasVerifiedInventory is false.
export const PROPOSED_BUDGET_GROUPS: BudgetGroupItem[] = [
  {
    id: 'kurtis-under-500',
    categoryGroup: 'kurtis',
    categoryLabel: 'Kurtis',
    budgetLabel: 'Under ₹500',
    maxPriceInr: 500,
    hasVerifiedInventory: false,
    collectionHref: '/kurtis',
  },
  {
    id: 'kurtis-under-1000',
    categoryGroup: 'kurtis',
    categoryLabel: 'Kurtis',
    budgetLabel: 'Under ₹1,000',
    maxPriceInr: 1000,
    hasVerifiedInventory: false,
    collectionHref: '/kurtis',
  },
  {
    id: 'kurtis-under-1500',
    categoryGroup: 'kurtis',
    categoryLabel: 'Kurtis',
    budgetLabel: 'Under ₹1,500',
    maxPriceInr: 1500,
    hasVerifiedInventory: false,
    collectionHref: '/kurtis',
  },
  {
    id: 'sarees-under-2000',
    categoryGroup: 'sarees',
    categoryLabel: 'Sarees',
    budgetLabel: 'Under ₹2,000',
    maxPriceInr: 2000,
    hasVerifiedInventory: false,
    collectionHref: '/traditional-indian-sarees',
  },
  {
    id: 'sarees-under-3000',
    categoryGroup: 'sarees',
    categoryLabel: 'Sarees',
    budgetLabel: 'Under ₹3,000',
    maxPriceInr: 3000,
    hasVerifiedInventory: false,
    collectionHref: '/traditional-indian-sarees',
  },
  {
    id: 'sarees-under-5000',
    categoryGroup: 'sarees',
    categoryLabel: 'Sarees',
    budgetLabel: 'Under ₹5,000',
    maxPriceInr: 5000,
    hasVerifiedInventory: false,
    collectionHref: '/traditional-indian-sarees',
  },
];

export const OCCASION_DISCOVERY_ITEMS: OccasionDiscoveryItem[] = [
  {
    id: 'haldi-ceremony',
    name: 'Haldi Ceremony',
    subtitle: 'Sunlit yellows, marigolds & lightweight drapes',
    stylingNote:
      'Ask Sutapa for cheerful turmeric, mustard, and soft cotton-silk drapes alongside matching floral or gold-toned ornaments suited for daytime rituals.',
    garmentHint: 'a saree',
    whatsappPromptOverride:
      'Hi Sutapa! I am looking for a saree for a Haldi ceremony. Could you please suggest some suitable colours and designs?',
    collectionHref: '/traditional-indian-sarees',
    imageUrl: CLOUDINARY_MEDIA.sar014JamdaniYellowOrange,
    imageAlt:
      'Yellow and orange Jamdani saree (SJ-SAR-014) curated for Haldi and sunlit daytime ceremonies',
  },
  {
    id: 'wedding-celebrations',
    name: 'Wedding Celebrations',
    subtitle: 'Rich borders, silk weaves & sparkling AD jewellery',
    stylingNote:
      'Share your function details and outfit colours on WhatsApp so Sutapa can suggest silk weaves and festive kurtis paired with matching American Diamond fashion jewellery — ideal AD jewellery for weddings.',
    garmentHint: 'ethnic wear and matching Trendy AD Jewellery',
    whatsappPromptOverride:
      'Hello Sutapa, I am dressing for a wedding celebration and would love suggestions for sarees or ethnic wear paired with matching Trendy AD Jewellery.',
    collectionHref: '/wedding-guest-sarees',
    imageUrl: CLOUDINARY_MEDIA.sar020BaluchariGreenRed,
    imageAlt:
      'Green and red Baluchari saree (SJ-SAR-020) suited for wedding celebrations at SUJOG Boutique',
  },
  {
    id: 'festive-wear',
    name: 'Festive Wear',
    subtitle: 'Durga Puja, Diwali & sparkling AD jewellery pairings',
    stylingNote:
      'Explore classic red-white ceremonial weaves, festive suits, and trendy American Diamond fashion jewellery chosen as AD jewellery for sarees and celebratory evenings.',
    garmentHint: 'festive attire and matching Trendy AD Jewellery',
    whatsappPromptOverride:
      'Hello Sutapa, I am looking for festive attire paired with matching Trendy AD Jewellery. Could you please suggest some suitable styles?',
    collectionHref: '/festive-sarees',
    imageUrl: CLOUDINARY_MEDIA.occ002FestiveCelebrations,
    imageAlt:
      'Festive sarees and coordinated celebration outfits (SJ-OCC-002) at SUJOG Boutique',
  },
  {
    id: 'saraswati-puja',
    name: 'Saraswati Puja',
    subtitle: 'Basanti yellow hues & breathable cottons',
    stylingNote:
      'Looking for golden-yellow Tant, Jamdani, or soft cottons paired with light jewellery? Connect directly for current boutique photographs.',
    garmentHint: 'a yellow saree or kurti',
    collectionHref: '/festive-sarees#saraswati-puja',
    imageUrl: CLOUDINARY_MEDIA.occ003PujaGatherings,
    imageAlt:
      'Traditional saree styling for Saraswati Puja and religious gatherings (SJ-OCC-003) at SUJOG Boutique',
  },
  {
    id: 'poila-boishakh',
    name: 'Poila Boishakh',
    subtitle: 'Traditional Bengali weaves for Noboborsho',
    stylingNote:
      'Celebrate Bengali New Year with crisp handloom Tant, Jamdani, and traditional red-white ornaments selected with personal attention.',
    garmentHint: 'a Bengali saree',
    collectionHref: '/festive-sarees#poila-boishakh',
    imageUrl: CLOUDINARY_MEDIA.occ014PoilaBoishakh,
    imageAlt:
      'Poila Boishakh festive Bengali saree styling (SJ-OCC-014) at SUJOG Boutique',
  },
  {
    id: 'office-wear',
    name: 'Office Wear',
    subtitle: 'Breathable cottons & composed everyday fits',
    stylingNote:
      'Discover straight-cut cotton kurtis, sober printed styles, and light workwear sarees selected for long, comfortable days.',
    garmentHint: 'office-wear kurtis or sarees',
    collectionHref: '/cotton-kurtis',
    imageUrl: CLOUDINARY_MEDIA.kur004IndigoCotton,
    imageAlt:
      'Pure cotton indigo print kurti pant set (SJ-KUR-004) suited for office and daily wear',
  },
  {
    id: 'everyday-elegance',
    name: 'Everyday Elegance',
    subtitle: 'Graceful silhouettes for home & neighbourhood visits',
    stylingNote:
      'Find comfortable daily kurtis, soft cotton sarees, and understated accessories you can reach for effortlessly every day.',
    garmentHint: 'comfortable everyday styles',
    collectionHref: '/cotton-kurtis',
    imageUrl: CLOUDINARY_MEDIA.kur006GamchhaCheckNavy,
    imageAlt:
      'Pure cotton navy blue gamchha check kurti (SJ-KUR-006) for everyday comfort and style',
  },
];

// Empty until Phase 10 video hub launch; do not invent YouTube video IDs.
export const STYLE_WITH_SUTAPA_VIDEOS: StyleVideoItem[] = [];

// Kept strictly empty until genuine verified customer reviews are provided.
export const VERIFIED_CUSTOMER_REVIEWS: CustomerReviewItem[] = [];
