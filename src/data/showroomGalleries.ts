import { CLOUDINARY_MEDIA } from './cloudinaryMedia';

export type KurtiFilterGroup =
  | 'kurtis'
  | 'kurti-pant-sets'
  | 'three-piece-sets';

export interface ShowroomGalleryAlternateImage {
  imageUrl: string;
  alt: string;
  viewType: 'detail' | 'flatLay' | 'model' | 'lifestyle' | 'drape';
  width?: number;
  height?: number;
}

export interface ShowroomGalleryFeaturedBanner {
  id: string;
  imageUrl: string;
  width: number;
  height: number;
  targetFilterGroup?: KurtiFilterGroup;
  copyKey?: 'featuredJamdani' | 'featuredOxidized';
}

export type AdJewellerySectionGroup =
  | 'necklace-sets'
  | 'statement-earrings'
  | 'everyday'
  | 'inspiration';

export interface ShowroomGalleryPhoto {
  /** Stable immutable URL fragment ID (used in https://sujog.in/<route>#<id>) */
  id: string;
  imageUrl: string;
  alt: string;
  title: string;
  caption?: string;
  pairing?: string;
  occasion?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
  width?: number;
  height?: number;
  referenceCode?: string;
  fit?: 'cover' | 'contain';
  filterGroup?: KurtiFilterGroup;
  sectionGroup?: AdJewellerySectionGroup;
  isConcept?: boolean;
  useAdEnquiryTemplate?: boolean;
  primaryViewType?: 'detail' | 'flatLay' | 'model' | 'set' | 'pair' | 'lifestyle' | 'drape';
  additionalImages?: ShowroomGalleryAlternateImage[];
}

export interface MissingPhotoRequirement {
  categoryOrPage: string;
  routePath: string;
  status: string;
  neededAssets: string;
}

const CLOUDINARY_SAREE_BASE =
  'https://res.cloudinary.com/nhhhz69v/image/upload/';

const TRADITIONAL_SAREE_PHOTOS: ShowroomGalleryPhoto[] = [
  {
    id: 'SJ-TNT-001',
    referenceCode: 'SJ-TNT-001',
    imageUrl: CLOUDINARY_MEDIA.tnt001Model,
    title: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree',
    caption:
      'A traditional Dhonekhali Taant saree featuring handcrafted fabric painting from Shantiniketan, with red paisley motifs and an ivory colour palette.',
    occasion: 'Cultural celebrations, pujas, daytime festivities & heritage gifting.',
    alt: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) modelled with Shantiniketan hand-painted red paisley motifs at SUJOG Boutique',
    aspect: 'portrait',
    fit: 'contain',
    width: 1122,
    height: 1402,
    primaryViewType: 'model',
    additionalImages: [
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
  },
  {
    id: 'SJ-SAR-001',
    referenceCode: 'SJ-SAR-001',
    imageUrl: `${CLOUDINARY_SAREE_BASE}v1797676226/SJ-SAR-001-Plum-Gold.webp`,
    title: 'Plum Gold Saree',
    caption:
      'Rich plum drape highlighted with luminous gold accents for a poised, regal silhouette.',
    occasion: 'Evening celebrations, receptions & festive dinners.',
    alt: 'Plum Gold Saree (SJ-SAR-001) with rich plum body and gold border accents at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-002',
    referenceCode: 'SJ-SAR-002',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-002-Kota-Ivory.webp`,
    title: 'Kota Ivory Saree',
    caption:
      'Airy ivory Kota-style saree with refined translucent drape and understated border detailing.',
    occasion: 'Daytime gatherings, summer pujas & office elegance.',
    alt: 'Kota Ivory Saree (SJ-SAR-002) with lightweight ivory drape at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-003',
    referenceCode: 'SJ-SAR-003',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-003-KTR-Cotton-Floral.webp`,
    title: 'KTR Cotton Floral Saree',
    caption:
      'Soft cotton drape patterned with delicate floral motifs for effortless everyday grace.',
    occasion: 'Casual outings, brunch meetups & warm-weather wear.',
    alt: 'KTR Cotton Floral Saree (SJ-SAR-003) featuring floral motifs at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-004',
    referenceCode: 'SJ-SAR-004',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-004-Dhakai-Pink.webp`,
    title: 'Dhakai Pink Saree',
    caption:
      'Charming pink Dhakai-style weave featuring fine motif placement and a soft, graceful fall.',
    occasion: 'Family functions, daytime pujas & festive lunches.',
    alt: 'Dhakai Pink Saree (SJ-SAR-004) in soft pink with classic woven motifs at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-005',
    referenceCode: 'SJ-SAR-005',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-005-Khadi-Mirror-Ivory.webp`,
    title: 'Khadi Mirror Ivory Saree',
    caption:
      'Ivory Khadi-style textured drape accented with subtle mirror-work shimmer along the design.',
    occasion: 'Cultural events, day ceremonies & contemporary festive styling.',
    alt: 'Khadi Mirror Ivory Saree (SJ-SAR-005) with textured ivory finish and mirror accents at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-006',
    referenceCode: 'SJ-SAR-006',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-006-Cotton-Silk-Gadwal-Magenta.webp`,
    title: 'Cotton Silk Gadwal Magenta Saree',
    caption:
      'Vibrant magenta cotton-silk Gadwal-style saree balancing crisp structure with celebratory sheen.',
    occasion: 'Wedding ceremonies, festive rituals & evening hosting.',
    alt: 'Cotton Silk Gadwal Magenta Saree (SJ-SAR-006) in bright magenta tone at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-007',
    referenceCode: 'SJ-SAR-007',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-007-Tasar-Beige.webp`,
    title: 'Tasar Beige Saree',
    caption:
      'Neutral beige Tasar-style saree with natural-looking lustre and refined minimal appeal.',
    occasion: 'Formal events, daytime receptions & understated festive wear.',
    alt: 'Tasar Beige Saree (SJ-SAR-007) in classic neutral beige shade at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-008',
    referenceCode: 'SJ-SAR-008',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-008-Red-Gold-Fan-Motif.webp`,
    title: 'Red Gold Fan Motif Saree',
    caption:
      'Striking red saree decorated with intricate gold fan motifs for timeless celebratory charm.',
    occasion: 'Festivals, Durga Puja evenings & traditional family occasions.',
    alt: 'Red Gold Fan Motif Saree (SJ-SAR-008) with gold fan pattern on red at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-009',
    referenceCode: 'SJ-SAR-009',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-009-Red-Handloom-Squares.webp`,
    title: 'Red Squares Saree',
    caption:
      'Bold red saree featuring geometric square patterning that pairs crisp structure with classic colour.',
    occasion: 'Cultural gatherings, puja mornings & smart traditional styling.',
    alt: 'Red Squares Saree (SJ-SAR-009) with red body and geometric square pattern at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-010',
    referenceCode: 'SJ-SAR-010',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-010-Red-Silk-Silver-Border.webp`,
    title: 'Red Silk-Look Silver Border Saree',
    caption:
      'Deep red silky-finish drape framed by a luminous silver-toned border for crisp evening contrast.',
    occasion: 'Cocktail dinners, festive nights & wedding guest looks.',
    alt: 'Red Silk-Look Silver Border Saree (SJ-SAR-010) with silver border on red at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-011',
    referenceCode: 'SJ-SAR-011',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-011-Red-Jamdani-Leaf.webp`,
    title: 'Red Jamdani Leaf Saree',
    caption:
      'Classic red Jamdani-style saree woven with rhythmic leaf motifs for airy heritage appeal.',
    occasion: 'Durga Puja, festive gatherings & cherished family ceremonies.',
    alt: 'Red Jamdani Leaf Saree (SJ-SAR-011) featuring leaf motifs on red at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-012',
    referenceCode: 'SJ-SAR-012',
    imageUrl: `${CLOUDINARY_SAREE_BASE}v1797698380/SJ-SAR-012-Assam-Silk-Blush-Olive.webp`,
    title: 'Assam Silk Blush Olive Saree',
    caption:
      'Soft blush paired with earthy olive contrast in an Assam Silk-style saree with graceful sheen.',
    occasion: 'Day weddings, receptions & refined festive occasions.',
    alt: 'Assam Silk Blush Olive Saree (SJ-SAR-012) in blush pink and olive green tones at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-013',
    referenceCode: 'SJ-SAR-013',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-013-Jamdani-Cream-Magenta.webp`,
    title: 'Jamdani Cream Magenta Saree',
    caption:
      'Luminous cream Jamdani-style body contrasted with bold magenta borders and festive motifs.',
    occasion: 'Poila Boishakh, daytime rituals & joyful family gatherings.',
    alt: 'Jamdani Cream Magenta Saree (SJ-SAR-013) in cream with magenta border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-014',
    referenceCode: 'SJ-SAR-014',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-014-Jamdani-Yellow-Orange.webp`,
    title: 'Jamdani Yellow Orange Saree',
    caption:
      'Sunlit yellow Jamdani-style saree brightened with warm orange highlights and crisp motif work.',
    occasion: 'Haldi mornings, Basanta Utsav & Saraswati Puja celebrations.',
    alt: 'Jamdani Yellow Orange Saree (SJ-SAR-014) in bright yellow and orange tones at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-015',
    referenceCode: 'SJ-SAR-015',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-015-Jamdani-Grey-Navy.webp`,
    title: 'Jamdani Grey Navy Saree',
    caption:
      'Modern grey Jamdani-style saree paired with deep navy borders for sleek, versatile elegance.',
    occasion: 'Office festivities, art events & contemporary evening styling.',
    alt: 'Jamdani Grey Navy Saree (SJ-SAR-015) with grey body and navy blue border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-016',
    referenceCode: 'SJ-SAR-016',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-016-Jamdani-Pink-Plum.webp`,
    title: 'Jamdani Pink Plum Saree',
    caption:
      'Delicate pink Jamdani-style drape framed by rich plum contrast for soft feminine sophistication.',
    occasion: 'Afternoon receptions, anniversaries & festive family get-togethers.',
    alt: 'Jamdani Pink Plum Saree (SJ-SAR-016) in soft pink with plum border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-017',
    referenceCode: 'SJ-SAR-017',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-017-Jamdani-Yellow-Magenta.webp`,
    title: 'Jamdani Yellow Magenta Saree',
    caption:
      'Cheerful yellow Jamdani-style saree edged with vivid magenta contrast that lights up daytime wear.',
    occasion: 'Festive mornings, Haldi ceremonies & springtime celebrations.',
    alt: 'Jamdani Yellow Magenta Saree (SJ-SAR-017) in vibrant yellow with magenta border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-018',
    referenceCode: 'SJ-SAR-018',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-018-Jamdani-Ivory-Teal.webp`,
    title: 'Jamdani Ivory Teal Saree',
    caption:
      'Serene ivory Jamdani-style saree accentuated with cool teal borders for crisp timeless poise.',
    occasion: 'Morning pujas, summer lunches & graceful daytime occasions.',
    alt: 'Jamdani Ivory Teal Saree (SJ-SAR-018) with ivory body and teal border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-019',
    referenceCode: 'SJ-SAR-019',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-019-Jamdani-Red-Green.webp`,
    title: 'Jamdani Red Green Saree',
    caption:
      'Iconic red and green Jamdani-style pairing celebrating vibrant festive colour harmony.',
    occasion: 'Navratri, Durga Puja, Teej & auspicious family events.',
    alt: 'Jamdani Red Green Saree (SJ-SAR-019) in traditional red and green contrast at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-020',
    referenceCode: 'SJ-SAR-020',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-020-Baluchari-Green-Red.webp`,
    title: 'Baluchari Green Red Saree',
    caption:
      'Deep green Baluchari-style saree enriched with classic red border and ornamental pallu detailing.',
    occasion: 'Traditional ceremonies, Durga Puja nights & wedding celebrations.',
    alt: 'Baluchari Green Red Saree (SJ-SAR-020) in rich green with red border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-021',
    referenceCode: 'SJ-SAR-021',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-021-Banarasi-Linen-Mustard-Red.webp`,
    title: 'Banarasi Linen Mustard Red Saree',
    caption:
      'Warm mustard Banarasi Linen-style saree contrasted with bold red borders and golden sheen.',
    occasion: 'Festive evenings, wedding functions & celebratory brunches.',
    alt: 'Banarasi Linen Mustard Red Saree (SJ-SAR-021) in mustard yellow with red border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-022',
    referenceCode: 'SJ-SAR-022',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-022-Banarasi-Linen-Pink-Green.webp`,
    title: 'Banarasi Linen Pink Green Saree',
    caption:
      'Bright pink Banarasi Linen-style drape framed with emerald green contrast for joyful festive flair.',
    occasion: 'Wedding guests, family receptions & vibrant seasonal festivities.',
    alt: 'Banarasi Linen Pink Green Saree (SJ-SAR-022) in pink with green contrast border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-023',
    referenceCode: 'SJ-SAR-023',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-023-Banarasi-Linen-Mint-Navy.webp`,
    title: 'Banarasi Linen Mint Navy Saree',
    caption:
      'Fresh mint Banarasi Linen-style saree balanced with deep navy border accents and subtle shimmer.',
    occasion: 'Day-to-evening receptions, festive dinners & elegant parties.',
    alt: 'Banarasi Linen Mint Navy Saree (SJ-SAR-023) in soft mint green with navy border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-SAR-024',
    referenceCode: 'SJ-SAR-024',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-SAR-024-Banarasi-Linen-Sky-Blue-Red.webp`,
    title: 'Banarasi Linen Sky Blue Red Saree',
    caption:
      'Airy sky-blue Banarasi Linen-style drape paired with crisp red contrast for lively modern charm.',
    occasion: 'Festive daywear, cultural gatherings & celebratory family events.',
    alt: 'Banarasi Linen Sky Blue Red Saree (SJ-SAR-024) in sky blue with red border at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
];

const CLOUDINARY_KURTI_BASE =
  'https://res.cloudinary.com/nhhhz69v/image/upload/';

export const SHOWROOM_FEATURED_BANNERS: Partial<
  Record<
    | 'traditional-indian-sarees'
    | 'bengali-sarees'
    | 'kurtis'
    | 'cotton-kurtis'
    | 'american-diamond-jewellery'
    | 'gold-plated-jewellery'
    | 'oxidized-jewellery',
    ShowroomGalleryFeaturedBanner
  >
> = {
  kurtis: {
    id: 'jamdani-floral-3-piece-collection',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-001-002-003-Jamdani-Floral-3-Piece-Collection.webp`,
    width: 1254,
    height: 1254,
    targetFilterGroup: 'three-piece-sets',
    copyKey: 'featuredJamdani',
  },
  'oxidized-jewellery': {
    id: 'SJ-OXJ-000',
    imageUrl: `${CLOUDINARY_SAREE_BASE}SJ-OXJ-000-Matching-Collection-Overview.webp`,
    width: 1254,
    height: 1254,
    copyKey: 'featuredOxidized',
  },
};

const KURTI_SHOWROOM_PHOTOS: ShowroomGalleryPhoto[] = [
  {
    id: 'SJ-KUR-001',
    referenceCode: 'SJ-KUR-001',
    filterGroup: 'three-piece-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-001-Jamdani-Floral-3-Piece-Peach-Model.webp`,
    title: 'Peach Jamdani Floral 3-Piece Set',
    caption:
      'Soft peach Jamdani floral 3-piece set offering an airy, coordinated festive silhouette.',
    occasion: 'Daytime festivities, family lunches & spring gatherings.',
    alt: 'Peach Jamdani Floral 3-Piece Set (SJ-KUR-001) modelled at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-KUR-002',
    referenceCode: 'SJ-KUR-002',
    filterGroup: 'three-piece-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}v1797700172/SJ-KUR-002-Jamdani-Floral-3-Piece-Mint-Model.webp`,
    title: 'Mint Jamdani Floral 3-Piece Set',
    caption:
      'Refreshing mint green Jamdani floral 3-piece set with coordinated styling for graceful ease.',
    occasion: 'Brunches, summer celebrations & casual festive hosting.',
    alt: 'Mint Jamdani Floral 3-Piece Set (SJ-KUR-002) modelled at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-KUR-003',
    referenceCode: 'SJ-KUR-003',
    filterGroup: 'three-piece-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-003-Jamdani-Floral-3-Piece-Mustard-Model.webp`,
    title: 'Mustard Jamdani Floral 3-Piece Set',
    caption:
      'Warm mustard Jamdani floral 3-piece set bringing sunlit charm to festive daytime dressing.',
    occasion: 'Haldi ceremonies, Basanta Utsav & daytime pujas.',
    alt: 'Mustard Jamdani Floral 3-Piece Set (SJ-KUR-003) modelled at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-003-Jamdani-Floral-3-Piece-Mustard-Detail.webp`,
        alt: 'Close-up floral detail of Mustard Jamdani Floral 3-Piece Set (SJ-KUR-003) at SUJOG Boutique, New Delhi',
        viewType: 'detail',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-KUR-004',
    referenceCode: 'SJ-KUR-004',
    filterGroup: 'kurti-pant-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-004-Pure-Cotton-Indigo-Print-Kurti-Pant-Set.webp`,
    title: 'Indigo Printed Cotton Kurti and Pant Set',
    caption:
      'Classic indigo-printed pure cotton kurti and matching pant set built for breathable all-day comfort.',
    occasion: 'Office wear, travel days & relaxed everyday outings.',
    alt: 'Indigo Printed Cotton Kurti and Pant Set (SJ-KUR-004) in pure cotton at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-KUR-005',
    referenceCode: 'SJ-KUR-005',
    filterGroup: 'three-piece-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-005-Floral-Embroidered-3-Piece-Cream-Pink-Model.webp`,
    title: 'Cream and Pink Embroidered 3-Piece Set',
    caption:
      'Delicate cream and pink floral-embroidered 3-piece set blending soft hues with neat festive detailing.',
    occasion: 'Intimate ceremonies, anniversaries & festive family dinners.',
    alt: 'Cream and Pink Embroidered 3-Piece Set (SJ-KUR-005) modelled at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-005-Floral-Embroidered-3-Piece-Cream-Pink-Detail.webp`,
        alt: 'Embroidery close-up of Cream and Pink Embroidered 3-Piece Set (SJ-KUR-005) at SUJOG Boutique, New Delhi',
        viewType: 'detail',
        width: 1254,
        height: 1254,
      },
      {
        imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-005-Floral-Embroidered-3-Piece-Cream-Pink-Flat-Lay.webp`,
        alt: 'Flat lay view of Cream and Pink Embroidered 3-Piece Set (SJ-KUR-005) at SUJOG Boutique, New Delhi',
        viewType: 'flatLay',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-KUR-006',
    referenceCode: 'SJ-KUR-006',
    filterGroup: 'kurtis',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-006-Pure-Cotton-Gamchha-Check-Navy-Blue.webp`,
    title: 'Navy Blue Cotton Gamchha Check Kurti',
    caption:
      'Deep navy pure cotton kurti styled with timeless Gamchha check accents for crisp everyday charm.',
    occasion: 'Workwear, college & casual weekend styling.',
    alt: 'Navy Blue Cotton Gamchha Check Kurti (SJ-KUR-006) in pure cotton at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-KUR-007',
    referenceCode: 'SJ-KUR-007',
    filterGroup: 'kurtis',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-007-Pure-Cotton-Block-Print-White-Mustard-Floral.webp`,
    title: 'White and Mustard Block-Printed Cotton Kurti',
    caption:
      'Breezy white and mustard floral block-printed pure cotton kurti offering fresh sunlit simplicity.',
    occasion: 'Daily wear, warm-weather errands & casual lunches.',
    alt: 'White and Mustard Block-Printed Cotton Kurti (SJ-KUR-007) in pure cotton at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-KUR-008',
    referenceCode: 'SJ-KUR-008',
    filterGroup: 'kurtis',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-008-Pen-Kalamkari-Ivory-Olive-Model.webp`,
    title: 'Ivory and Olive Pen Kalamkari Kurti',
    caption:
      'Artistic ivory and olive Pen Kalamkari-style kurti designed for distinctive, understated elegance.',
    occasion: 'Cultural gatherings, office Fridays & smart daytime outings.',
    alt: 'Ivory and Olive Pen Kalamkari Kurti (SJ-KUR-008) modelled at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-008-Pen-Kalamkari-Ivory-Olive-Flat-Lay.webp`,
        alt: 'Flat lay view of Ivory and Olive Pen Kalamkari Kurti (SJ-KUR-008) at SUJOG Boutique, New Delhi',
        viewType: 'flatLay',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-KUR-009',
    referenceCode: 'SJ-KUR-009',
    filterGroup: 'kurti-pant-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}v1797700162/SJ-KUR-009-Pure-Cotton-Aubergine-Floral-V-Neck-Kurti-Pant-Set.webp`,
    title: 'Aubergine Cotton V-Neck Kurti and Pant Set',
    caption:
      'Rich aubergine pure cotton floral kurti and pant set featuring a flattering V-neck silhouette.',
    occasion: 'Evening meetups, festive casuals & smart everyday wear.',
    alt: 'Aubergine Cotton V-Neck Kurti and Pant Set (SJ-KUR-009) in pure cotton at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
  {
    id: 'SJ-KUR-010',
    referenceCode: 'SJ-KUR-010',
    filterGroup: 'kurti-pant-sets',
    imageUrl: `${CLOUDINARY_KURTI_BASE}SJ-KUR-010-Pure-Cotton-Crimson-Batik-Style-Kurti-Pant-Set.webp`,
    title: 'Crimson Batik-Style Cotton Kurti and Pant Set',
    caption:
      'Vibrant crimson batik-style printed pure cotton kurti and pant set with effortless coordinated poise.',
    occasion: 'Festive daywear, family visits & lively casual celebrations.',
    alt: 'Crimson Batik-Style Cotton Kurti and Pant Set (SJ-KUR-010) in pure cotton at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
  },
];

const CLOUDINARY_JEWELLERY_BASE =
  'https://res.cloudinary.com/nhhhz69v/image/upload/';

const JEWELLERY_SHOWROOM_PHOTOS: ShowroomGalleryPhoto[] = [
  // --- SECTION 1: Necklace & Earring Sets (Source-based: 9 cards, 11 visual assets incl. 2 model views) ---
  {
    id: 'SJ-ADJ-001',
    referenceCode: 'SJ-ADJ-001',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797667128/SJ-ADJ-001-Gold-Leaf-Necklace-Set.png`,
    title: 'Gold-Tone Leaf Necklace Set',
    caption:
      'Graceful leaf-motif fashion necklace set with matching earrings in a warm gold-tone finish.',
    pairing: 'Traditional sarees, Jamdani weaves and festive silk drapes.',
    occasion: 'Festive celebrations, pujas and traditional family gatherings.',
    alt: 'Gold-Tone Leaf Necklace Set (SJ-ADJ-001) with matching earrings curated at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-003',
    referenceCode: 'SJ-ADJ-003',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-003-Red-AD-Necklace-Set.png`,
    title: 'Red AD Necklace Set',
    caption:
      'Statement fashion necklace set accented with rich red hues and sparkling detailing for celebratory shine.',
    pairing: 'Red, maroon, ivory and warm gold-toned festive sarees.',
    occasion: 'Wedding celebrations, receptions and grand festive evenings.',
    alt: 'Red AD Necklace Set (SJ-ADJ-003) with coordinated earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-006-Red-Necklace-Model.png`,
        alt: 'Model wearing Red AD Necklace Set (SJ-ADJ-003) styled with traditional attire at SUJOG Boutique, New Delhi',
        viewType: 'model',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-ADJ-004',
    referenceCode: 'SJ-ADJ-004',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-004-Green-AD-Necklace-Set.png`,
    title: 'Green AD Necklace Set',
    caption:
      'Refined fashion necklace set featuring vivid green highlights paired with luminous stone-accented sparkle.',
    pairing: 'Emerald, ivory, blush pink and contrasting festive sarees.',
    occasion: 'Weddings, festive nights and elegant reception styling.',
    alt: 'Green AD Necklace Set (SJ-ADJ-004) with coordinated earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797667123/SJ-ADJ-005-Green-Necklace-Model.png`,
        alt: 'Model wearing Green AD Necklace Set (SJ-ADJ-004) styled with festive attire at SUJOG Boutique, New Delhi',
        viewType: 'model',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-ADJ-007',
    referenceCode: 'SJ-ADJ-007',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797917749/SJ-ADJ-007-Champagne-Pear-Drop-Necklace-Set.webp`,
    title: 'Champagne Pear-Drop Necklace Set',
    caption:
      'Gold-tone scalloped necklace fringed with warm champagne pear-drop accents and matching floral drop earrings.',
    pairing: 'Beige, ivory, peach, plum and warm silk sarees.',
    occasion: 'Evening receptions, festive dinners and family celebrations.',
    alt: 'Champagne Pear-Drop Necklace Set (SJ-ADJ-007) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-008',
    referenceCode: 'SJ-ADJ-008',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-008-Clear-Floral-Star-Necklace-Set.webp`,
    title: 'Clear Floral Star Necklace Set',
    caption:
      'Luminous clear-stone AD fashion necklace set featuring floral star clusters and coordinated drop earrings.',
    pairing: 'Pastel sarees, wine or emerald evening drapes and cocktail gowns.',
    occasion: 'Receptions, anniversaries and festive night gatherings.',
    alt: 'Clear Floral Star Necklace Set (SJ-ADJ-008) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-009',
    referenceCode: 'SJ-ADJ-009',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-009-Blush-Pink-Fringe-Necklace-Set.webp`,
    title: 'Blush Pink Fringe Necklace Set',
    caption:
      'Graceful fringe-style fashion necklace highlighted with blush-pink stones and coordinated drop earrings.',
    pairing: 'Blush pink, lavender, mint, silver-grey and ivory sarees.',
    occasion: 'Day receptions, engagement gatherings and festive parties.',
    alt: 'Blush Pink Fringe Necklace Set (SJ-ADJ-009) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-010',
    referenceCode: 'SJ-ADJ-010',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-010-Green-Square-Fringe-Necklace-Set.webp`,
    title: 'Green Square Fringe Necklace Set',
    caption:
      'Geometric square-cut green fringe necklace set framed with clear sparkling stone accents and matching earrings.',
    pairing: 'Ivory, gold, mustard, pink and emerald silk sarees.',
    occasion: 'Festive evenings, sangeet nights and family functions.',
    alt: 'Green Square Fringe Necklace Set (SJ-ADJ-010) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-011',
    referenceCode: 'SJ-ADJ-011',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-011-Dark-Square-Fringe-Necklace-Set.webp`,
    title: 'Dark Square Fringe Necklace Set',
    caption:
      'Dramatic deep-toned square fringe AD fashion necklace set finished with shimmering borders and coordinated earrings.',
    pairing: 'Charcoal, silver, burgundy, navy and jewel-toned sarees.',
    occasion: 'Evening parties, receptions and celebratory dinners.',
    alt: 'Dark Square Fringe Necklace Set (SJ-ADJ-011) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-012',
    referenceCode: 'SJ-ADJ-012',
    sectionGroup: 'necklace-sets',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-012-Red-Clear-Asymmetric-Cascade-Set.webp`,
    title: 'Red & Clear Asymmetric Cascade Set',
    caption:
      'Contemporary asymmetric cascade necklace combining vivid red accents with clear sparkling stones and matching earrings.',
    pairing: 'Red-border Bengali sarees, ivory drapes and maroon festive silks.',
    occasion: 'Durga Puja evenings, wedding guest looks and receptions.',
    alt: 'Red and Clear Asymmetric Cascade Set (SJ-ADJ-012) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },

  // --- SECTION 2: Statement & Drop Earrings (Source-based: 4 cards, 4 visual assets) ---
  {
    id: 'SJ-ADJ-013',
    referenceCode: 'SJ-ADJ-013',
    sectionGroup: 'statement-earrings',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-013-Aqua-Floral-Pear-Drop-Earrings.webp`,
    title: 'Aqua Floral Pear-Drop Earrings',
    caption:
      'Elongated marquise-leaf floral drop earrings crowned with luminous aqua oval studs and pear-drop frames.',
    pairing: 'Aqua, teal, ivory, silver-grey and pastel festive sarees.',
    occasion: 'Evening receptions, sangeet nights and cocktail gatherings.',
    alt: 'Aqua Floral Pear-Drop Earrings (SJ-ADJ-013) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-014',
    referenceCode: 'SJ-ADJ-014',
    sectionGroup: 'statement-earrings',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-014-Green-Square-Chandelier-Earrings.webp`,
    title: 'Green Square Chandelier Earrings',
    caption:
      'Statement tiered chandelier earrings featuring vivid green square accents framed in bright clear sparkle.',
    pairing: 'Emerald, ivory, blush pink, magenta and gold silk sarees.',
    occasion: 'Weddings, festive nights and celebration dinners.',
    alt: 'Green Square Chandelier Earrings (SJ-ADJ-014) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-015',
    referenceCode: 'SJ-ADJ-015',
    sectionGroup: 'statement-earrings',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-015-Tricolour-Triple-Pear-Earrings.webp`,
    title: 'Tricolour Triple-Pear Earrings',
    caption:
      'Playful yet refined triple-pear drop earrings blending complementary stone tones for versatile festive pairing.',
    pairing: 'Solid silk sarees, Jamdani weaves and festive embroidered kurtis.',
    occasion: 'Cultural events, Durga Puja and vibrant daytime weddings.',
    alt: 'Tricolour Triple-Pear Earrings (SJ-ADJ-015) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-019',
    referenceCode: 'SJ-ADJ-019',
    sectionGroup: 'statement-earrings',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-019-Dark-Square-Chandelier-Earrings.webp`,
    title: 'Dark Square Chandelier Earrings',
    caption:
      'Bold dark-toned square chandelier earrings offering crisp shimmer and balanced dramatic presence.',
    pairing: 'Black, charcoal, silver, deep plum and monochrome sarees.',
    occasion: 'Cocktail evenings, evening receptions and festive parties.',
    alt: 'Dark Square Chandelier Earrings (SJ-ADJ-019) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },

  // --- SECTION 3: Everyday Jewellery (Source-based: 4 cards, 4 visual assets) ---
  {
    id: 'SJ-ADJ-002',
    referenceCode: 'SJ-ADJ-002',
    sectionGroup: 'everyday',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-002-Pink-Drop-Earrings.png`,
    title: 'Pink Drop Earrings',
    caption:
      'Delicate pink-toned sparkling drop earrings styled to bring soft radiance and easy movement.',
    pairing: 'Pastel sarees, everyday and festive kurtis.',
    occasion: 'Evening gatherings, family dinners and daytime celebrations.',
    alt: 'Pink Drop Earrings (SJ-ADJ-002) fashion jewellery curated at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-016',
    referenceCode: 'SJ-ADJ-016',
    sectionGroup: 'everyday',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-016-Green-Floral-Drop-Earrings.webp`,
    title: 'Green Floral Drop Earrings',
    caption:
      'Compact floral drop earrings accented with fresh green highlights for easy, polished day-to-evening wear.',
    pairing: 'Printed cotton kurtis, mint sarees and lightweight handlooms.',
    occasion: 'Office ethnic days, casual lunches and intimate family visits.',
    alt: 'Green Floral Drop Earrings (SJ-ADJ-016) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-017',
    referenceCode: 'SJ-ADJ-017',
    sectionGroup: 'everyday',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-017-Red-Floral-Drop-Earrings.webp`,
    title: 'Red Floral Drop Earrings',
    caption:
      'Refined red floral drop earrings adding a cheerful pop of sparkle without feeling heavy on the ear.',
    pairing: 'Red-border cotton sarees, cream kurtis and everyday festive wear.',
    occasion: 'Morning pujas, brunches and casual festive meetups.',
    alt: 'Red Floral Drop Earrings (SJ-ADJ-017) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-018',
    referenceCode: 'SJ-ADJ-018',
    sectionGroup: 'everyday',
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-018-Champagne-Concentric-Drop-Earrings.webp`,
    title: 'Champagne Concentric Drop Earrings',
    caption:
      'Warm champagne concentric-halo drop earrings designed for subtle everyday shimmer and versatile pairing.',
    pairing: 'Beige, ivory, peach, mustard and neutral kurtis or sarees.',
    occasion: 'Workwear elegance, dinners and understated celebrations.',
    alt: 'Champagne Concentric Drop Earrings (SJ-ADJ-018) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },

  // --- SECTION 4: Design & Styling Inspiration (Illustrative Concepts: 12 cards, 12 assets) ---
  {
    id: 'SJ-ADJ-020',
    referenceCode: 'SJ-ADJ-020',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-020-Concept-Blue-Halo-Studs.webp`,
    title: 'Blue Halo Studs (Concept)',
    caption:
      'Illustrative concept of deep blue oval halo studs surrounded by crisp clear stone accents.',
    pairing: 'Navy, ivory, silver-grey and crisp cotton-silk sarees.',
    occasion: 'Concept inspiration for workwear, dinners and smart ethnic looks.',
    alt: 'Illustrative design concept: Blue Halo Studs (SJ-ADJ-020) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-021',
    referenceCode: 'SJ-ADJ-021',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-021-Concept-Clear-Marquise-Leaf-Earrings.webp`,
    title: 'Clear Marquise Leaf Earrings (Concept)',
    caption:
      'Illustrative concept of airy clear-stone marquise leaf earrings for delicate botanical sparkle.',
    pairing: 'Pastel georgettes, white chikankari kurtis and organza sarees.',
    occasion: 'Concept inspiration for daytime gatherings and evening parties.',
    alt: 'Illustrative design concept: Clear Marquise Leaf Earrings (SJ-ADJ-021) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-022',
    referenceCode: 'SJ-ADJ-022',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-022-Concept-Rose-Tone-Pear-Pendant-Set.webp`,
    title: 'Rose-Tone Pear Pendant Set (Concept)',
    caption:
      'Illustrative concept of a rose-tone pear-drop pendant on a fine chain with matching petite earrings.',
    pairing: 'Blush, mauve, beige and dusty-rose sarees or kurtis.',
    occasion: 'Concept inspiration for intimate dinners and light festive wear.',
    alt: 'Illustrative design concept: Rose-Tone Pear Pendant Set (SJ-ADJ-022) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-023',
    referenceCode: 'SJ-ADJ-023',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-023-Concept-Mint-Cluster-Studs.webp`,
    title: 'Mint Cluster Studs (Concept)',
    caption:
      'Illustrative concept of soft mint cluster studs suited for fresh, understated colour harmony.',
    pairing: 'Mint, ivory, yellow and floral printed cotton kurtis.',
    occasion: 'Concept inspiration for summer mornings and daytime outings.',
    alt: 'Illustrative design concept: Mint Cluster Studs (SJ-ADJ-023) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-024',
    referenceCode: 'SJ-ADJ-024',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-024-Concept-Sapphire-Blue-Station-Necklace.webp`,
    title: 'Sapphire-Blue Station Necklace (Concept)',
    caption:
      'Illustrative concept of a sleek silver-tone station necklace dotted with deep blue crystal-style accents.',
    pairing: 'Indigo, powder blue, ivory and minimal silk sarees.',
    occasion: 'Concept inspiration for contemporary office-to-evening looks.',
    alt: 'Illustrative design concept: Sapphire-Blue Station Necklace (SJ-ADJ-024) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'detail',
  },
  {
    id: 'SJ-ADJ-025',
    referenceCode: 'SJ-ADJ-025',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-025-Concept-Two-Tone-Tennis-Bracelet.webp`,
    title: 'Two-Tone Tennis Bracelet (Concept)',
    caption:
      'Illustrative concept of a slim two-tone tennis-style fashion bracelet lined with clear sparkling stones.',
    pairing: 'Stacked with minimal watches or sleek evening sarees.',
    occasion: 'Concept inspiration for cocktail evenings and dinner looks.',
    alt: 'Illustrative design concept: Two-Tone Tennis Bracelet (SJ-ADJ-025) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'detail',
  },
  {
    id: 'SJ-ADJ-026',
    referenceCode: 'SJ-ADJ-026',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-026-Concept-Clear-Bezel-Pendant-Set.webp`,
    title: 'Clear Bezel Pendant Set (Concept)',
    caption:
      'Illustrative concept of a minimalist clear bezel-set pendant with matching delicate stud earrings.',
    pairing: 'Everyday kurtis, pastel linens and subtle festive sarees.',
    occasion: 'Concept inspiration for effortless daily sparkle.',
    alt: 'Illustrative design concept: Clear Bezel Pendant Set (SJ-ADJ-026) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-027',
    referenceCode: 'SJ-ADJ-027',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-027-Concept-Lavender-Petite-Drop-Earrings.webp`,
    title: 'Lavender Petite Drop Earrings (Concept)',
    caption:
      'Illustrative concept of petite lavender-tinted drop earrings designed for soft pastel colour coordination.',
    pairing: 'Lilac, lavender, ivory, grey and floral summer sarees.',
    occasion: 'Concept inspiration for daytime celebrations and brunches.',
    alt: 'Illustrative design concept: Lavender Petite Drop Earrings (SJ-ADJ-027) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-028',
    referenceCode: 'SJ-ADJ-028',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-028-Concept-Gold-Tone-Crystal-Huggies.webp`,
    title: 'Gold-Tone Crystal Huggies (Concept)',
    caption:
      'Illustrative concept of compact gold-tone huggie hoop earrings accented with fine clear sparkle.',
    pairing: 'Warm cotton kurtis, casual handlooms and everyday layering.',
    occasion: 'Concept inspiration for comfortable daily wear.',
    alt: 'Illustrative design concept: Gold-Tone Crystal Huggies (SJ-ADJ-028) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-ADJ-029',
    referenceCode: 'SJ-ADJ-029',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-029-Concept-Green-Clear-Leaf-Bracelet.webp`,
    title: 'Green & Clear Leaf Bracelet (Concept)',
    caption:
      'Illustrative concept of a delicate leaf-link bracelet combining fresh green and clear crystal-style tones.',
    pairing: 'Emerald, ivory, mint and floral sarees or festive suits.',
    occasion: 'Concept inspiration for festive wrist styling.',
    alt: 'Illustrative design concept: Green and Clear Leaf Bracelet (SJ-ADJ-029) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'detail',
  },
  {
    id: 'SJ-ADJ-030',
    referenceCode: 'SJ-ADJ-030',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-ADJ-030-Concept-Rose-Cluster-Pendant-Set.webp`,
    title: 'Rose Cluster Pendant Set (Concept)',
    caption:
      'Illustrative concept of a feminine rose-pink cluster pendant necklace paired with matching cluster studs.',
    pairing: 'Pink, cream, champagne and embroidered pastel kurtis.',
    occasion: 'Concept inspiration for gifting and intimate gatherings.',
    alt: 'Illustrative design concept: Rose Cluster Pendant Set (SJ-ADJ-030) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-ADJ-031',
    referenceCode: 'SJ-ADJ-031',
    sectionGroup: 'inspiration',
    isConcept: true,
    useAdEnquiryTemplate: true,
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797917840/SJ-ADJ-031-Concept-Delicate-Crystal-V-Necklace.webp`,
    title: 'Delicate Crystal V-Necklace (Concept)',
    caption:
      'Illustrative concept of a dainty silver-tone marquise-leaf V-necklace set with coordinated petite studs.',
    pairing: 'V-neck blouses, pastel organzas and contemporary evening sarees.',
    occasion: 'Concept inspiration for modern festive and reception styling.',
    alt: 'Illustrative design concept: Delicate Crystal V-Necklace (SJ-ADJ-031) — styling inspiration only, not confirmed stock at SUJOG Boutique',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
];

const GOLD_PLATED_JEWELLERY_PHOTOS: ShowroomGalleryPhoto[] = [
  {
    id: 'SJ-GLJ-001',
    referenceCode: 'SJ-GLJ-001',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797905382/SJ-GLJ-001-Beaded-Chain-Tassel-Set.webp`,
    title: 'Beaded Chain Tassel Set',
    caption:
      'Minimalist gold-plated beaded chain featuring graduated round motifs and a classic bell-tassel back tie.',
    pairing: 'Everyday cotton sarees, handloom drapes and plain festive kurtis.',
    occasion: 'Daily elegance, office celebrations and daytime family visits.',
    alt: 'Beaded Chain Tassel Set (SJ-GLJ-001) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-GLJ-002',
    referenceCode: 'SJ-GLJ-002',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-002-Floral-Jhumka-Pair.webp`,
    title: 'Floral Jhumka Earrings',
    caption:
      'Sculpted floral-stud gold-plated jhumkas with tiered lattice domes and delicate dangling bead drops.',
    pairing: 'Tant, silk and festive sarees as well as embroidered kurtis.',
    occasion: 'Pujas, traditional gatherings and festive evenings.',
    alt: 'Floral Jhumka Earrings pair view (SJ-GLJ-002) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-002-Floral-Jhumka-Detail.webp`,
        alt: 'Floral Jhumka Earrings side and back detail view (SJ-GLJ-002) at SUJOG Boutique, New Delhi',
        viewType: 'detail',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-GLJ-003',
    referenceCode: 'SJ-GLJ-003',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-003-Floral-Lattice-Bangles.webp`,
    title: 'Floral Lattice Bangles',
    caption:
      'Wide hinged gold-plated bangle pair designed with pierced floral medallion panels and raised bead rims.',
    pairing: 'Red-border Bengali sarees, festive silks and layered traditional stacks.',
    occasion: 'Durga Puja, wedding ceremonies and family celebrations.',
    alt: 'Floral Lattice Bangles (SJ-GLJ-003) gold-plated jewellery pair at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'pair',
  },
  {
    id: 'SJ-GLJ-004',
    referenceCode: 'SJ-GLJ-004',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-004-Crescent-Lattice-Necklace-Set.webp`,
    title: 'Crescent Lattice Necklace Set',
    caption:
      'Cascading crescent-motif gold-plated necklace with open lattice drops and matching fan-shaped earrings.',
    pairing: 'Silk sarees, zari-bordered festive drapes and evening ethnic looks.',
    occasion: 'Wedding receptions, milestone dinners and festive nights.',
    alt: 'Crescent Lattice Necklace Set (SJ-GLJ-004) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-GLJ-005',
    referenceCode: 'SJ-GLJ-005',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-005-Multicolour-Filigree-Collar-Set.webp`,
    title: 'Multicolour Filigree Collar Set',
    caption:
      'Openwork gold-plated collar necklace with multicolour stone-look accents, pearl-style bead edges and matching drop earrings.',
    pairing: 'Solid ivory, cream, maroon, teal and Jamdani sarees.',
    occasion: 'Festive evenings, family functions and celebratory gifting.',
    alt: 'Multicolour Filigree Collar Set (SJ-GLJ-005) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-GLJ-006',
    referenceCode: 'SJ-GLJ-006',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-006-Ivory-Petal-Pendant-Set.webp`,
    title: 'Ivory Petal Pendant Set',
    caption:
      'Long braided-chain gold-plated pendant set featuring a lustrous ivory petal-style sunburst pendant and matching floral earrings.',
    pairing: 'Ivory, pastel, peach and handloom silk sarees or graceful kurtis.',
    occasion: 'Daytime pujas, lunches and refined festive gatherings.',
    alt: 'Ivory Petal Pendant Set (SJ-GLJ-006) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-GLJ-007',
    referenceCode: 'SJ-GLJ-007',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-GLJ-007-Floral-Round-Medallion-Set.webp`,
    title: 'Floral Round Medallion Set',
    caption:
      'Long double-chain gold-plated medallion set with textured floral petals, pearl-style edging, crimson accents and matching studs.',
    pairing: 'Crimson, plum, mustard and traditional silk sarees.',
    occasion: 'Wedding ceremonies, Durga Puja and traditional evenings.',
    alt: 'Floral Round Medallion Set (SJ-GLJ-007) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
  {
    id: 'SJ-GLJ-008',
    referenceCode: 'SJ-GLJ-008',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797905359/SJ-GLJ-008-Cream-Bead-Floral-Necklace-Set.webp`,
    title: 'Cream Bead Floral Necklace Set',
    caption:
      'Three-strand cream pearl-style beaded haram with filigree floral gold-plated spacers, wide curved pendant and matching drop studs.',
    pairing: 'Traditional Bengali sarees, Baluchari, Gadwal and festive silk drapes.',
    occasion: 'Weddings, receptions, pujas and graceful evening celebrations.',
    alt: 'Cream Bead Floral Necklace Set (SJ-GLJ-008) gold-plated jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
  },
];

const OXIDIZED_JEWELLERY_PHOTOS: ShowroomGalleryPhoto[] = [
  {
    id: 'SJ-OXJ-001',
    referenceCode: 'SJ-OXJ-001',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-OXJ-001-Multicolour-Crescent-Necklace-Set.webp`,
    title: 'Multicolour Crescent Necklace Set',
    caption:
      'Triple crescent oxidized-finish necklace paired with round hoop-drop earrings in teal, terracotta-red, mustard and royal blue enamel-style accents with metallic bead drops.',
    pairing: 'Mustard, indigo, cream cotton kurtis and handloom everyday sarees.',
    occasion: 'Casual festive mornings, cultural outings and smart daytime wear.',
    alt: 'Multicolour Crescent Necklace Set (SJ-OXJ-001) oxidized jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-OXJ-001-Multicolour-Crescent-Model.webp`,
        alt: 'Model wearing Multicolour Crescent Necklace Set (SJ-OXJ-001) with a mustard yellow kurti at SUJOG Boutique, New Delhi',
        viewType: 'model',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-OXJ-002',
    referenceCode: 'SJ-OXJ-002',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-OXJ-002-Teal-Red-Geometric-Panel-Set.webp`,
    title: 'Teal & Red Geometric Panel Set',
    caption:
      'Geometric oxidized-finish bar necklace with twin square hanging panels in teal and terracotta-red accents, completed with matching square drop earrings.',
    pairing: 'Ivory cotton-linen sarees, Tant weaves and earthy solid kurtis.',
    occasion: 'Office ethnic days, art gatherings and relaxed daytime visits.',
    alt: 'Teal and Red Geometric Panel Set (SJ-OXJ-002) oxidized jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797906868/SJ-OXJ-002-Teal-Red-Geometric-Panel-Model.webp`,
        alt: 'Model wearing Teal and Red Geometric Panel Set (SJ-OXJ-002) with an ivory cotton-linen saree at SUJOG Boutique, New Delhi',
        viewType: 'model',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-OXJ-003',
    referenceCode: 'SJ-OXJ-003',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}v1797906891/SJ-OXJ-003-Antique-Triple-Medallion-Set.webp`,
    title: 'Antique Triple Medallion Set',
    caption:
      'Antique oxidized-finish necklace with a rectangular floral bar, three layered concentric medallions in muted slate-teal and rust tones, and matching circular drop earrings.',
    pairing: 'Charcoal-black textured sarees, monochrome handlooms and deep rust kurtis.',
    occasion: 'Evening cultural events, contemporary saree styling and family dinners.',
    alt: 'Antique Triple Medallion Set (SJ-OXJ-003) oxidized jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-OXJ-003-Antique-Triple-Medallion-Model.webp`,
        alt: 'Model wearing Antique Triple Medallion Set (SJ-OXJ-003) with a charcoal-black textured saree at SUJOG Boutique, New Delhi',
        viewType: 'model',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    id: 'SJ-OXJ-004',
    referenceCode: 'SJ-OXJ-004',
    imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-OXJ-004-Multicolour-Geometric-Mosaic-Set.webp`,
    title: 'Multicolour Geometric Mosaic Set',
    caption:
      'Oxidized-finish bar necklace featuring three diamond-mosaic floral drops in terracotta, teal, mustard and deep blue accents with long matching mosaic drop earrings.',
    pairing: 'Deep maroon, rust or dark handloom sarees with zari borders and festive cottons.',
    occasion: 'Navratri evenings, Puja mornings and vibrant festive gatherings.',
    alt: 'Multicolour Geometric Mosaic Set (SJ-OXJ-004) oxidized jewellery at SUJOG Boutique, New Delhi',
    aspect: 'square',
    fit: 'contain',
    width: 1254,
    height: 1254,
    primaryViewType: 'set',
    additionalImages: [
      {
        imageUrl: `${CLOUDINARY_JEWELLERY_BASE}SJ-OXJ-004-Multicolour-Geometric-Mosaic-Model.webp`,
        alt: 'Model wearing Multicolour Geometric Mosaic Set (SJ-OXJ-004) with a deep maroon zari-border saree at SUJOG Boutique, New Delhi',
        viewType: 'model',
        width: 1254,
        height: 1254,
      },
    ],
  },
];

/**
 * Central low-maintenance digital showroom gallery configuration.
 * Only verified, non-duplicated authentic SUJOG photographs are listed here.
 * Adding new boutique photos only requires inserting an entry with a unique stable `id`.
 */
export const SHOWROOM_GALLERIES: Record<
  | 'traditional-indian-sarees'
  | 'bengali-sarees'
  | 'kurtis'
  | 'cotton-kurtis'
  | 'american-diamond-jewellery'
  | 'gold-plated-jewellery'
  | 'oxidized-jewellery',
  ShowroomGalleryPhoto[]
> = {
  'traditional-indian-sarees': TRADITIONAL_SAREE_PHOTOS,
  'bengali-sarees': TRADITIONAL_SAREE_PHOTOS.filter((photo) =>
    ['SJ-TNT-001', 'SJ-SAR-011', 'SJ-SAR-008', 'SJ-SAR-020', 'SJ-SAR-013'].includes(photo.id)
  ),
  kurtis: KURTI_SHOWROOM_PHOTOS,
  'cotton-kurtis': KURTI_SHOWROOM_PHOTOS.filter((photo) =>
    [
      'SJ-KUR-004',
      'SJ-KUR-006',
      'SJ-KUR-007',
      'SJ-KUR-009',
      'SJ-KUR-010',
    ].includes(photo.id)
  ),
  'american-diamond-jewellery': JEWELLERY_SHOWROOM_PHOTOS,
  'gold-plated-jewellery': GOLD_PLATED_JEWELLERY_PHOTOS,
  'oxidized-jewellery': OXIDIZED_JEWELLERY_PHOTOS,
};

/**
 * Explicit inventory of real SUJOG photography still required from the boutique
 * before expanding gallery grids or publishing reserved SEO sub-category pages.
 */
export const MISSING_PHOTO_REQUIREMENTS: MissingPhotoRequirement[] = [
  {
    categoryOrPage: 'Trendy AD Jewellery (/american-diamond-jewellery & Collections)',
    routePath: '/american-diamond-jewellery',
    status: 'Published with 29 curated cards (31 verified Cloudinary assets: 19 source-based incl. 2 model views + 12 illustrative design concepts)',
    neededAssets:
      'Additional daylight photographs of upcoming bangle, choker and earring designs may be added over time.',
  },
  {
    categoryOrPage: 'Gold-Plated Jewellery (/gold-plated-jewellery)',
    routePath: '/gold-plated-jewellery',
    status: 'Published with 8 curated designs (9 verified Cloudinary photographs including SJ-GLJ-002 detail view)',
    neededAssets:
      'Additional model-worn views of necklace sets and bangles may be added over time.',
  },
  {
    categoryOrPage: 'Oxidized Jewellery (/oxidized-jewellery)',
    routePath: '/oxidized-jewellery',
    status: 'Published with 1 collection overview banner and 4 curated designs (9 verified Cloudinary photographs including 4 model views)',
    neededAssets:
      'Individual photographs for the remaining designs shown in the overview banner may be added as curated.',
  },
  {
    categoryOrPage: "Women's Kurtis & Cotton Kurtis (/kurtis & /cotton-kurtis)",
    routePath: '/cotton-kurtis',
    status: 'Published with 1 genuine boutique kurti rack photograph',
    neededAssets:
      '2–5 additional natural-light photographs showing individual cotton straight kurtis, neck embroidery details, printed A-line styles and ethnic daily outfits.',
  },
  {
    categoryOrPage: 'Dhakai Jamdani Sarees (/dhakai-jamdani-sarees)',
    routePath: '/dhakai-jamdani-sarees',
    status: 'Prepared Unpublished (awaiting real craft photos & merchandise specifics)',
    neededAssets:
      '3–6 photographs of genuine SUJOG Dhakai Jamdani sarees including close-up weave/motif shots and drape/pallu views.',
  },
  {
    categoryOrPage: 'Tussar Silk Sarees (/tussar-silk-sarees)',
    routePath: '/tussar-silk-sarees',
    status: 'Prepared Unpublished (awaiting real silk weave photos & fibre details)',
    neededAssets:
      '3–6 photographs of real SUJOG Tussar silk sarees showing natural texture, border/pallu detailing and confirmed material notes.',
  },
  {
    categoryOrPage: 'Banarasi Linen Sarees (/banarasi-linen-sarees)',
    routePath: '/banarasi-linen-sarees',
    status: 'Prepared Unpublished (awaiting authentic product photos & specifics)',
    neededAssets:
      '3–6 photographs of real SUJOG Banarasi Linen sarees plus confirmed fabric blend/border attributes.',
  },
  {
    categoryOrPage: 'Kalamkari Kurtis (/kalamkari-kurtis)',
    routePath: '/kalamkari-kurtis',
    status: 'Prepared Unpublished (awaiting authentic product photos & print confirmation)',
    neededAssets:
      '3–6 photographs of real SUJOG Kalamkari kurtis plus confirmed print/dye technique notes (avoiding unverified hand-painted/natural-dye claims).',
  },
  {
    categoryOrPage: 'Wedding Guest Sarees (/wedding-guest-sarees)',
    routePath: '/wedding-guest-sarees',
    status: 'Published with curated boutique visuals & editorial cards (awaiting event-specific photos)',
    neededAssets:
      'Dedicated daylight/evening photographs for Haldi yellow sarees, Mehendi green drapes/kurtis, Sangeet festive silk/organza drapes, Reception evening sarees and real AD Jewellery wedding sets.',
  },
  {
    categoryOrPage: 'Festive Sarees & Outfits (/festive-sarees)',
    routePath: '/festive-sarees',
    status: 'Published with authentic boutique hero/cards & editorial sections (awaiting festival-specific photos)',
    neededAssets:
      'Individual festival photographs for Diwali silk drapes, Karwa Chauth red sarees, Navratri festive wear, Teej greens, Kali Puja evening drapes, Kojagori Lakshmi Puja sarees, Basanta Utsav festive wear, Lohri festive outfits and real Trendy AD Jewellery festive sets.',
  },
  {
    categoryOrPage: 'Saree & Jewellery Matching Guide (/saree-jewellery-matching-guide)',
    routePath: '/saree-jewellery-matching-guide',
    status: 'Published with authentic saree hero visual & structured styling blocks (awaiting real AD jewellery styling & neckline close-up photography)',
    neededAssets:
      'Real SUJOG Boutique Trendy AD Jewellery photographs (necklace sets, chokers, jhumkas, studs) photographed alongside saree borders (silk, cotton, Jamdani) plus real boutique blouse neckline & kurti earring styling photos.',
  },
];
