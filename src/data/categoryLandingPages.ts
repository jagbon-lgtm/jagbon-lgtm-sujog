import { siteConfig } from '../config';
import { CLOUDINARY_MEDIA } from './cloudinaryMedia';
import { ConversionEnquiryType } from '../utils/conversionEvents';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';

export type CategoryLandingId =
  | 'traditional-indian-sarees'
  | 'american-diamond-jewellery'
  | 'gold-plated-jewellery'
  | 'oxidized-jewellery'
  | 'kurtis'
  | 'bengali-sarees'
  | 'cotton-kurtis';

export interface UnpublishedSpecialistPageDraft {
  id:
    | 'dhakai-jamdani-sarees'
    | 'tussar-silk-sarees'
    | 'banarasi-linen-sarees'
    | 'kalamkari-kurtis';
  routePath: string;
  published: false;
  seoTitle: string;
  h1: string;
  whatsappCtaLabel: string;
  whatsappMessage: string;
  unpublishedReason: string;
  requiredAssets: string[];
}

export interface SareeTaxonomyNode {
  id: string;
  name: string;
  group: 'Specialist Focus' | 'Core Drapes' | 'Future Specialist Expansion';
  status: 'published_focus' | 'future_planned';
  summary: string;
  href?: string;
}

export interface CategoryHighlightCard {
  id: string;
  title: string;
  tag: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  href?: string;
}

export interface CategoryGuideCard {
  title: string;
  subtitle: string;
  description: string;
}

export interface CategoryCrossLink {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface CategoryFAQItem {
  question: string;
  answer: string;
}

export interface CategoryLandingConfig {
  id: CategoryLandingId;
  routePath: `/${CategoryLandingId}`;
  eyebrow: string;
  h1: string;
  intro: string;
  primaryCtaLabel: string;
  primaryCtaAriaLabel: string;
  primaryCtaMessage: string;
  enquiryType: ConversionEnquiryType;
  categoryId: string;
  categoryName: string;
  secondaryLinkLabel: string;
  secondaryLinkHref: string;
  heroImageUrl?: string;
  heroImageAlt: string;
  heroFallbackBadge?: string;
  heroFallbackTitle?: string;
  heroFallbackSubtitle?: string;
  overviewEyebrow: string;
  overviewHeading: string;
  overviewBody: string;
  highlights: CategoryHighlightCard[];
  showSareeTaxonomy?: boolean;
  guideEyebrow: string;
  guideHeading: string;
  guideBody: string;
  guideCards: CategoryGuideCard[];
  pairingEyebrow: string;
  pairingHeading: string;
  pairingBody: string;
  crossLinks: CategoryCrossLink[];
  faqHeading: string;
  faqs: CategoryFAQItem[];
  visitIntro: string;
}

/**
 * Flexible saree sub-category taxonomy supporting future regional weave pages
 * under Traditional Indian Sarees without inventing unverified live stock.
 */
export const SAREE_SPECIALIST_TAXONOMY: SareeTaxonomyNode[] = [
  {
    id: 'bengali-sarees',
    name: 'Bengali Sarees',
    group: 'Specialist Focus',
    status: 'published_focus',
    summary:
      'Rooted in SUJOG’s heritage — classic handloom Tant weaves, ceremonial red-white pairings and seasonal Puja favourites.',
    href: '/bengali-sarees',
  },
  {
    id: 'dhakai-jamdani',
    name: 'Dhakai Jamdani',
    group: 'Specialist Focus',
    status: 'published_focus',
    summary:
      'Fine, airy weaves with delicate floral motifs suited for morning rituals, family gatherings and festive grace.',
    href: '/collections#product-jamdani-cream-magenta-saree',
  },
  {
    id: 'tant-sarees',
    name: 'Tant Sarees',
    group: 'Specialist Focus',
    status: 'published_focus',
    summary:
      'Crisp, lightweight Bengali cotton handloom drapes cherished across Delhi summers and everyday traditional wear.',
    href: '/collections#product-red-handloom-squares-saree',
  },
  {
    id: 'tussar-silk',
    name: 'Tussar & Festive Silks',
    group: 'Core Drapes',
    status: 'published_focus',
    summary:
      'Richly bordered silk drapes and natural-textured Tussar picks curated for weddings, receptions and evening celebrations.',
    href: '/collections#product-tasar-beige-saree',
  },
  {
    id: 'cotton-sarees',
    name: 'Everyday Cotton Sarees',
    group: 'Core Drapes',
    status: 'published_focus',
    summary:
      'Breathable soft cotton and easy-drape sarees chosen for comfortable all-day wear at work, home and visits.',
    href: '/collections#product-ktr-cotton-floral-saree',
  },
  {
    id: 'regional-indian-weaves',
    name: 'Regional Indian Weaves (Expanding)',
    group: 'Future Specialist Expansion',
    status: 'future_planned',
    summary:
      'Our catalogue taxonomy is structured to welcome dedicated regional weaves — such as Banarasi Linen and Mangalagiri Sarees — as collections expand. Ask Sutapa on WhatsApp for current arrivals.',
  },
];

export const CATEGORY_LANDING_PAGES: Record<
  CategoryLandingId,
  CategoryLandingConfig
> = {
  'traditional-indian-sarees': {
    id: 'traditional-indian-sarees',
    routePath: '/traditional-indian-sarees',
    eyebrow: 'Traditional Indian Sarees · Mahavir Enclave, New Delhi',
    h1: 'Traditional Indian Sarees in Delhi',
    intro:
      'Explore a thoughtfully curated showcase of traditional Indian sarees at SUJOG Boutique — bringing together festive silk sarees, breathable everyday cotton drapes and our dedicated Bengali Sarees collection for women across Delhi. Message Sutapa on WhatsApp to confirm currently available colours and prices.',
    primaryCtaLabel: 'Get Latest Saree Designs on WhatsApp',
    primaryCtaAriaLabel:
      'Get latest Traditional Indian Sarees designs, colours and prices from Sutapa on WhatsApp',
    primaryCtaMessage: WHATSAPP_MESSAGES.traditionalIndianSarees,
    enquiryType: 'product_availability',
    categoryId: 'traditional_indian_sarees',
    categoryName: 'Traditional Indian Sarees',
    secondaryLinkLabel: 'Explore Bengali Sarees',
    secondaryLinkHref: '/bengali-sarees',
    heroImageUrl: CLOUDINARY_MEDIA.sar001PlumGold,
    heroImageAlt:
      'Plum Gold Saree (SJ-SAR-001) — Traditional Indian sarees curated by Sutapa at SUJOG Boutique in Mahavir Enclave, New Delhi',
    overviewEyebrow: 'Curated Saree Categories',
    overviewHeading: 'Graceful Sarees for Every Tradition & Occasion',
    overviewBody:
      'Because our boutique selection evolves regularly, each photograph on this page represents our signature aesthetic rather than a fixed stock list. Whether you are dressing for a wedding, puja or workday, Sutapa shares currently available pieces and prices personally.',
    highlights: [
      {
        id: 'festive-silk-sarees',
        title: 'Festive & Wedding Silk Sarees',
        tag: 'Silk & Zari Borders',
        description:
          'Lustrous silk drapes, refined zari borders and Tussar-inspired picks selected for weddings, receptions, Diwali and milestone celebrations.',
        imageUrl: CLOUDINARY_MEDIA.sar012AssamSilkBlushOlive,
        imageAlt:
          'Assam Silk Blush Olive Saree (SJ-SAR-012) at SUJOG Boutique',
        href: '/collections#product-red-silk-silver-border-saree',
      },
      {
        id: 'bengali-sarees-specialism',
        title: 'Bengali Sarees (Jamdani, Tant & Garad)',
        tag: 'Heritage Specialism',
        description:
          'Explore our dedicated Bengali Sarees page featuring authentic Bengali handloom cottons, delicate Jamdani weaves and ceremonial Puja classics.',
        imageUrl: CLOUDINARY_MEDIA.sar019JamdaniRedGreen,
        imageAlt:
          'Red and green Jamdani saree (SJ-SAR-019) curated within Traditional Indian Sarees at SUJOG Boutique',
        href: '/bengali-sarees',
      },
      {
        id: 'everyday-cotton-sarees',
        title: 'Everyday Cotton & Lightweight Drapes',
        tag: 'All-Day Breathability',
        description:
          'Soft cotton and airy contemporary drapes chosen for effortless movement, gentle textures and comfortable wear through Delhi seasons.',
        imageUrl: CLOUDINARY_MEDIA.sar002KotaIvory,
        imageAlt:
          'Kota Ivory lightweight saree (SJ-SAR-002) at SUJOG Boutique',
        href: '/collections#product-ktr-cotton-floral-saree',
      },
    ],
    showSareeTaxonomy: true,
    guideEyebrow: 'Choosing the Right Saree',
    guideHeading: 'Personal Guidance for Your Occasion & Comfort',
    guideBody:
      'Every drape feels different in hand. Compare lightweight cottons, delicate weaves and festive borders comfortably in our boutique or ask Sutapa for current photographs and short videos before visiting.',
    guideCards: [
      {
        title: 'Daytime Rituals & Warm Afternoons',
        subtitle: 'Cotton, Tant & Jamdani',
        description:
          'Choose breathable handloom cottons, Tant sarees or delicate Jamdani weaves when you want crisp structure without heavy weight.',
      },
      {
        title: 'Weddings, Receptions & Festive Evenings',
        subtitle: 'Silk, Tussar & Rich Borders',
        description:
          'Select lustrous silk weaves and classic gold or crimson borders that hold their grace through family ceremonies and evening gatherings.',
      },
      {
        title: 'Office Wear & Everyday Elegance',
        subtitle: 'Soft Cottons & Subtle Prints',
        description:
          'Opt for easy-pleat cottons and pastel tones suited for long hours, comfortable movement and understated daily elegance.',
      },
    ],
    pairingEyebrow: 'Complete Your Look',
    pairingHeading: 'Pair Your Saree with AD Jewellery & Personal Styling',
    pairingBody:
      'Coordinate your saree with sparkling Trendy AD Fashion Jewellery or explore styling inspiration directly with Sutapa.',
    crossLinks: [
      {
        title: 'Trendy AD Jewellery',
        description:
          'Sparkling American Diamond fashion necklace sets, jhumkas and bangles chosen to complement silk and cotton sarees.',
        ctaLabel: 'Explore AD Jewellery',
        href: '/american-diamond-jewellery',
      },
      {
        title: 'Style with Sutapa',
        description:
          'Watch Sutapa share saree draping looks, colour pairings and festive styling ideas before messaging on WhatsApp.',
        ctaLabel: 'Explore Style with Sutapa',
        href: '/#style-with-sutapa',
      },
      {
        title: 'Wedding Guest Sarees Guide',
        description:
          'Explore saree and outfit styling suggestions for Haldi, Mehendi, Sangeet, Wedding Ceremonies and Receptions.',
        ctaLabel: 'Explore Wedding Guest Sarees',
        href: '/wedding-guest-sarees',
      },
      {
        title: 'Festive Sarees & Outfits',
        description:
          'Evergreen saree, kurti and AD jewellery styling across Diwali, Durga Puja, Karwa Chauth, Navratri and Indian festivals.',
        ctaLabel: 'Explore Festive Sarees',
        href: '/festive-sarees',
      },
      {
        title: 'Saree & Jewellery Matching Guide',
        description:
          'Match silk, cotton and Jamdani sarees by colour and blouse neckline with Trendy AD Jewellery.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Our Sarees',
    faqs: [
      {
        question: 'What types of traditional Indian sarees are available at SUJOG Boutique?',
        answer:
          'SUJOG curates traditional Indian sarees across silk and festive drapes, everyday breathable cotton sarees, and our heritage specialism of Bengali weaves including Tant, Dhakai Jamdani and Garad sarees. Current availability changes regularly, so please message Sutapa on WhatsApp for latest photographs.',
      },
      {
        question: 'Do you welcome women looking for non-Bengali traditional and festive sarees?',
        answer:
          'Yes. While Bengali Sarees remain a cherished part of SUJOG’s heritage, our boutique serves women across Indian communities with silk sarees, festive weaves, linen blends and comfortable everyday cotton sarees suited for weddings, pujas, Karva Chauth, Diwali and family celebrations.',
      },
      {
        question: 'How can I check available saree colours, photographs and prices?',
        answer:
          'Simply click "Get Latest Saree Designs on WhatsApp" on this page to message Sutapa directly. She shares current boutique photographs, short videos and prices based on your occasion and preference.',
      },
      {
        question: 'Can I match jewellery with my saree at the same boutique?',
        answer:
          'Yes. You can pair your saree with our Trendy AD Fashion Jewellery and matching ornaments in-store or over WhatsApp so colours, borders and neckpieces coordinate smoothly.',
      },
      {
        question: 'Can I visit the store in Mahavir Enclave to feel the fabrics first?',
        answer: `Of course. We are located at ${siteConfig.address.fullText} and are open ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}).`,
      },
    ],
    visitIntro:
      'Visit our neighbourhood boutique in Mahavir Enclave to see sarees in natural light, compare fabric softness in person and discuss styling freely with Sutapa.',
  },

  'american-diamond-jewellery': {
    id: 'american-diamond-jewellery',
    routePath: '/american-diamond-jewellery',
    eyebrow: 'Trendy AD Fashion Jewellery · SUJOG Boutique, Delhi',
    h1: 'Trendy American Diamond Jewellery in Delhi',
    intro:
      'Discover sparkling American Diamond fashion jewellery at SUJOG Boutique — curated to pair gracefully with traditional Indian sarees, festive kurtis and wedding celebration outfits without weighing you down. Ask Sutapa on WhatsApp for photographs of currently available sets and prices.',
    primaryCtaLabel: 'Explore AD Jewellery on WhatsApp',
    primaryCtaAriaLabel:
      'Explore Trendy AD Jewellery designs and prices with Sutapa on WhatsApp',
    primaryCtaMessage: WHATSAPP_MESSAGES.adJewellery,
    enquiryType: 'ad_jewellery',
    categoryId: 'trendy-ad-jewellery',
    categoryName: 'Trendy AD Jewellery',
    secondaryLinkLabel: 'Browse in Collection',
    secondaryLinkHref: '/collections#artificial-jewellery',
    heroImageUrl: siteConfig.adJewelleryImageUrl,
    heroImageAlt:
      siteConfig.adJewelleryImageAlt ||
      'Trendy AD Jewellery — sparkling American Diamond fashion jewellery curated at SUJOG Boutique in New Delhi',
    heroFallbackBadge: 'Fashion Jewellery Curation',
    heroFallbackTitle: 'Trendy AD Jewellery Showcase',
    heroFallbackSubtitle:
      'Authentic AD fashion jewellery photographs are showcased below and shared directly by Sutapa on WhatsApp when you enquire.',
    overviewEyebrow: 'Fashion Jewellery Styles',
    overviewHeading: 'Sparkling AD Fashion Jewellery for Every Outfit',
    overviewBody:
      'Our Trendy AD Jewellery range consists of curated artificial fashion jewellery crafted with sparkling American Diamond stones — chosen for weddings, cocktail evenings, Pujas and elevated everyday kurtis.',
    highlights: [
      {
        id: 'ad-necklace-sets',
        title: 'AD Chokers & Necklace Sets',
        tag: 'Fashion Neckpieces',
        description:
          'Delicate and statement American Diamond fashion necklaces paired with coordinated earrings to highlight saree borders and festive necklines.',
        imageUrl: CLOUDINARY_MEDIA.adj005GreenNecklaceModel,
        imageAlt:
          'Model wearing Green AD Necklace Set (SJ-ADJ-005) — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        href: '/collections#artificial-jewellery',
      },
      {
        id: 'ad-earrings-jhumkas',
        title: 'Sparkling AD Earrings & Drops',
        tag: 'Lightweight Statement',
        description:
          'Versatile studs, floral drops and elongated chandelier earrings that brighten cotton kurtis, evening receptions and family get-togethers.',
        imageUrl: CLOUDINARY_MEDIA.adj013AquaFloralPearEarrings,
        imageAlt:
          'Aqua Floral Pear-Drop Earrings (SJ-ADJ-013) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        href: '/collections#artificial-jewellery',
      },
      {
        id: 'ad-bangles-bracelets',
        title: 'Festive & Reception AD Sets',
        tag: 'Complete Styling',
        description:
          'Coordinated red, green, champagne and clear stone-accented fashion jewellery sets selected to pair gracefully with silk sarees and celebratory drapes.',
        imageUrl: CLOUDINARY_MEDIA.adj006RedNecklaceModel,
        imageAlt:
          'Model wearing Red AD Necklace Set (SJ-ADJ-006) — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        href: '/saree-jewellery-matching-guide',
      },
    ],
    guideEyebrow: 'Styling & Care Guidance',
    guideHeading: 'How to Pair & Care for Your AD Fashion Jewellery',
    guideBody:
      'All American Diamond pieces at SUJOG are fashion jewellery curated for visual brilliance and comfortable wear. A few thoughtful habits keep their shine clear across celebrations.',
    guideCards: [
      {
        title: 'Pair with Sarees & Weddings',
        subtitle: 'Rich Silk, Organza & Festive Drapes',
        description:
          'Share a photograph of your saree on WhatsApp so Sutapa can hold AD necklaces and earrings alongside similar tones and borders before you choose.',
      },
      {
        title: 'Elevate Cotton & Festive Kurtis',
        subtitle: 'Subtle Drops & Delicate Sets',
        description:
          'Lightweight AD earrings or a sleek fashion pendant add instant polish to office-to-evening kurtis without overpowering the print.',
      },
      {
        title: 'Simple Fashion Jewellery Care',
        subtitle: 'Store Dry & Wear Last',
        description:
          'Apply perfume or hairspray before wearing fashion jewellery, wipe gently with a soft dry cloth after use and store pieces individually away from moisture.',
      },
    ],
    pairingEyebrow: 'Cross-Category Discovery',
    pairingHeading: 'Complete Your Look',
    pairingBody:
      'Pair your Trendy AD Jewellery with curated sarees, festive edits and kurtis — or explore our practical styling guide for effortless coordination.',
    crossLinks: [
      {
        title: 'Traditional Indian Sarees',
        description:
          'Discover festive silk, Bengali Jamdani, Tant and cotton sarees to pair with matching AD jewellery.',
        ctaLabel: 'Explore Sarees',
        href: '/traditional-indian-sarees',
      },
      {
        title: 'Festive Sarees',
        description:
          'Coordinate sparkling AD necklace sets and drop earrings with Diwali, Durga Puja, Karwa Chauth and Kali Puja looks.',
        ctaLabel: 'Explore Festive Sarees',
        href: '/festive-sarees',
      },
      {
        title: 'Bengali Sarees',
        description:
          'Pair Jamdani, Tant and Baluchari Bengali sarees with warm champagne, red or clear AD fashion pieces.',
        ctaLabel: 'Explore Bengali Sarees',
        href: '/bengali-sarees',
      },
      {
        title: "Women's Kurtis",
        description:
          'Explore breathable cotton, printed and 3-piece kurti sets that style effortlessly with lightweight AD earrings.',
        ctaLabel: 'Explore Kurtis',
        href: '/kurtis',
      },
      {
        title: 'Gold-Plated Jewellery',
        description:
          'Browse classic gold-plated necklace sets, floral jhumkas and lattice bangles for traditional Puja and wedding styling.',
        ctaLabel: 'Explore Gold-Plated Jewellery',
        href: '/gold-plated-jewellery',
      },
      {
        title: 'Oxidized Jewellery',
        description:
          'Discover artisanal oxidized-finish statement sets with vibrant enamel-style accents suited to cotton sarees and kurtis.',
        ctaLabel: 'Explore Oxidized Jewellery',
        href: '/oxidized-jewellery',
      },
      {
        title: 'Saree and Jewellery Matching Guide',
        description:
          'Match sarees and kurtis by fabric, colour and neckline—or share an outfit photo with Sutapa for ideas.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide',
      },
    ],
    faqHeading: 'Frequently Asked Questions About AD Fashion Jewellery',
    faqs: [
      {
        question: 'Is AD jewellery real diamond or fashion jewellery?',
        answer:
          'Trendy American Diamond (AD) fashion jewellery at SUJOG Boutique is designed to add sparkle to traditional and contemporary outfits. It is curated as stylish, accessible artificial fashion jewellery rather than genuine diamond or precious-metal jewellery.',
      },
      {
        question: 'Can I see photographs of current AD jewellery designs and prices on WhatsApp?',
        answer:
          'Yes. Click "Explore AD Jewellery on WhatsApp" and share whether you are looking for necklace sets, earrings or bangles, along with the outfit colour or occasion.',
      },
      {
        question: 'Do you help match AD jewellery with my saree or kurti?',
        answer:
          'Yes, Sutapa personally helps match fashion jewellery to your saree border, kurti neckline and function timing — either on WhatsApp or when you bring your outfit to the boutique.',
      },
      {
        question: 'Are AD jewellery pieces suitable for weddings and festive occasions?',
        answer:
          'Yes. We curate sparkly fashion necklace sets, statement earrings and bangles well suited for weddings, receptions, Puja evenings and family functions.',
      },
      {
        question: 'Where can I view AD jewellery in person in Delhi?',
        answer: `You can browse our fashion jewellery at ${siteConfig.address.fullText} (${siteConfig.hours.days}, ${siteConfig.hours.sessionsAnd}).`,
      },
    ],
    visitIntro:
      'Visit our Mahavir Enclave boutique to see stone sparkle under natural light and match AD fashion jewellery directly alongside your favourite saree or kurti.',
  },

  'gold-plated-jewellery': {
    id: 'gold-plated-jewellery',
    routePath: '/gold-plated-jewellery',
    eyebrow: 'Gold-Plated Jewellery · SUJOG Boutique, Delhi',
    h1: 'Gold-Plated Jewellery in Delhi',
    intro:
      'Explore warm gold-plated fashion jewellery at SUJOG Boutique — curated necklace sets, floral jhumkas, lattice bangles and beaded harams crafted to complement traditional Indian sarees and festive wear. Message Sutapa on WhatsApp for actual product photographs, availability and prices.',
    primaryCtaLabel: 'Explore Gold-Plated Jewellery on WhatsApp',
    primaryCtaAriaLabel:
      'Explore Gold-Plated Jewellery designs, availability and prices with Sutapa on WhatsApp',
    primaryCtaMessage: WHATSAPP_MESSAGES.goldPlatedJewellery,
    enquiryType: 'product_availability',
    categoryId: 'gold-plated-jewellery',
    categoryName: 'Gold-Plated Jewellery',
    secondaryLinkLabel: 'Browse All Jewellery',
    secondaryLinkHref: '/collections#artificial-jewellery',
    heroImageUrl: CLOUDINARY_MEDIA.glj008CreamBeadFloralNecklaceSet,
    heroImageAlt:
      'Cream Bead Floral Necklace Set (SJ-GLJ-008) — Gold-Plated Jewellery curated at SUJOG Boutique in New Delhi',
    heroFallbackBadge: 'Gold-Plated Curation',
    heroFallbackTitle: 'Gold-Plated Jewellery Showcase',
    heroFallbackSubtitle:
      'Warm gold-plated fashion jewellery designs are displayed below and shared directly by Sutapa on WhatsApp.',
    overviewEyebrow: 'Classic Gold-Plated Styles',
    overviewHeading: 'Timeless Gold-Plated Sets for Pujas, Weddings & Celebrations',
    overviewBody:
      'Our Gold-Plated Jewellery range consists of curated artificial fashion pieces — never solid gold — chosen for their balanced warmth alongside Bengali Tant, Jamdani, Baluchari and festive silk sarees.',
    highlights: [
      {
        id: 'glj-necklace-sets',
        title: 'Floral & Crescent Necklace Sets',
        tag: 'Statement Neckpieces',
        description:
          'Long medallion chains, beaded harams and filigree collar sets paired with matching earrings for sarees and celebratory drapes.',
        imageUrl: CLOUDINARY_MEDIA.glj005MulticolourFiligreeCollarSet,
        imageAlt:
          'Multicolour Filigree Collar Set (SJ-GLJ-005) gold-plated jewellery at SUJOG Boutique',
        href: '/collections#artificial-jewellery',
      },
      {
        id: 'glj-jhumkas',
        title: 'Floral Jhumka Earrings',
        tag: 'Classic Earrings',
        description:
          'Sculpted floral-stud jhumkas with tiered lattice domes and delicate bead drops that frame festive sarees and embroidered kurtis.',
        imageUrl: CLOUDINARY_MEDIA.glj002FloralJhumkaPair,
        imageAlt:
          'Floral Jhumka Earrings (SJ-GLJ-002) gold-plated jewellery at SUJOG Boutique',
        href: '/collections#artificial-jewellery',
      },
      {
        id: 'glj-bangles',
        title: 'Floral Lattice Bangles',
        tag: 'Wrist Accents',
        description:
          'Wide hinged gold-plated bangle pairs featuring pierced floral medallion panels that layer effortlessly with red-white Shakha Pola or silks.',
        imageUrl: CLOUDINARY_MEDIA.glj003FloralLatticeBangles,
        imageAlt:
          'Floral Lattice Bangles (SJ-GLJ-003) gold-plated jewellery at SUJOG Boutique',
        href: '/collections#matching-ornaments',
      },
    ],
    guideEyebrow: 'Styling & Care Guidance',
    guideHeading: 'How to Pair & Care for Gold-Plated Jewellery',
    guideBody:
      'Thoughtful pairing brings out the quiet sheen of gold-plated fashion jewellery while simple dry storage helps preserve its warm finish across seasons.',
    guideCards: [
      {
        title: 'Pair with Silk & Bengali Sarees',
        subtitle: 'Warm Borders & Classic Weaves',
        description:
          'Balance crimson, ivory, plum or mustard silk borders with long beaded harams or crescent lattice sets for Durga Puja and weddings.',
      },
      {
        title: 'Mix with Minimal Kurtis',
        subtitle: 'Delicate Chains & Jhumkas',
        description:
          'Pair everyday cotton kurtis or plain festive suits with the Beaded Chain Tassel Set or Floral Jhumka Earrings for effortless polish.',
      },
      {
        title: 'Simple Fashion Jewellery Care',
        subtitle: 'Keep Dry & Store Safely',
        description:
          'Apply perfume and sprays before wearing, wipe gently with a soft dry cloth after use and store each piece separately away from moisture.',
      },
    ],
    pairingEyebrow: 'Cross-Category Discovery',
    pairingHeading: 'Explore More Jewellery & Matching Outfits',
    pairingBody:
      'Compare our three curated jewellery collections or pair your gold-plated picks with traditional sarees and styling guidance.',
    crossLinks: [
      {
        title: 'Trendy AD Jewellery',
        description:
          'Sparkling American Diamond fashion necklace sets and drop earrings ideal for receptions and evening celebrations.',
        ctaLabel: 'Explore AD Jewellery',
        href: '/american-diamond-jewellery',
      },
      {
        title: 'Oxidized Jewellery',
        description:
          'Artisanal oxidized-finish statement sets with vibrant enamel-style accents suited to cotton sarees and kurtis.',
        ctaLabel: 'Explore Oxidized Jewellery',
        href: '/oxidized-jewellery',
      },
      {
        title: 'Bengali & Traditional Sarees',
        description:
          'Coordinate gold-plated sets and floral bangles with Tant, Jamdani, Baluchari and festive silk drapes.',
        ctaLabel: 'Explore Traditional Sarees',
        href: '/traditional-indian-sarees',
      },
      {
        title: 'Saree and Jewellery Matching Guide',
        description:
          'Match Trendy AD, Gold-Plated and Oxidized Jewellery by saree fabric, colour and neckline.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Gold-Plated Jewellery',
    faqs: [
      {
        question: 'Is this solid gold or gold-plated fashion jewellery?',
        answer:
          'All pieces in this collection are curated gold-plated fashion jewellery designed for traditional and festive styling. They are artificial fashion ornaments rather than solid gold or hallmarked precious-metal jewellery.',
      },
      {
        question: 'How can I check availability, actual photographs and prices?',
        answer:
          'Tap "Enquire About This Design" beneath any item or message us on WhatsApp with the reference code (for example, SJ-GLJ-008). Sutapa will share availability, actual product photographs and prices directly.',
      },
      {
        question: 'Which sarees pair best with gold-plated jewellery?',
        answer:
          'Traditional silk sarees, Baluchari, Gadwal, red-border Bengali Tant and festive cotton drapes pair beautifully with warm gold-plated necklaces, jhumkas and bangles.',
      },
      {
        question: 'Can I view gold-plated jewellery in person in Mahavir Enclave?',
        answer: `Yes, please visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
      },
    ],
    visitIntro:
      'Visit our Mahavir Enclave boutique to compare gold-plated necklaces, jhumkas and bangles alongside your favourite saree or festive outfit.',
  },

  'oxidized-jewellery': {
    id: 'oxidized-jewellery',
    routePath: '/oxidized-jewellery',
    eyebrow: 'Oxidized Jewellery · SUJOG Boutique, Delhi',
    h1: 'Oxidized Jewellery in Delhi',
    intro:
      'Discover expressive oxidized-finish fashion jewellery at SUJOG Boutique — statement necklace sets accented with teal, terracotta-red, mustard and deep blue details that bring instant character to cotton sarees, handloom drapes and everyday kurtis. Enquire on WhatsApp for actual photographs, availability and prices.',
    primaryCtaLabel: 'Explore Oxidized Jewellery on WhatsApp',
    primaryCtaAriaLabel:
      'Explore Oxidized Jewellery designs, availability and prices with Sutapa on WhatsApp',
    primaryCtaMessage: WHATSAPP_MESSAGES.oxidizedJewellery,
    enquiryType: 'product_availability',
    categoryId: 'oxidized-jewellery',
    categoryName: 'Oxidized Jewellery',
    secondaryLinkLabel: 'Browse All Jewellery',
    secondaryLinkHref: '/collections#artificial-jewellery',
    heroImageUrl: CLOUDINARY_MEDIA.oxj002TealRedGeometricModel,
    heroImageAlt:
      'Model wearing Teal and Red Geometric Panel Set (SJ-OXJ-002) oxidized jewellery with an ivory cotton-linen saree at SUJOG Boutique',
    heroFallbackBadge: 'Oxidized Curation',
    heroFallbackTitle: 'Oxidized Jewellery Showcase',
    heroFallbackSubtitle:
      'Statement oxidized-finish fashion jewellery sets are showcased below with product and model-styled views.',
    overviewEyebrow: 'Expressive Oxidized Finishes',
    overviewHeading: 'Statement Necklaces with Colourful Enamel-Style Accents',
    overviewBody:
      'Each oxidized-finish set pairs antique metallic tones with coordinated earrings and earthy colour accents — easy to style across solid kurtis, cotton-linen sarees, office ethnic wear and Navratri evenings.',
    highlights: [
      {
        id: 'oxj-crescent',
        title: 'Multicolour Crescent Styles',
        tag: 'Vibrant Accents',
        description:
          'Triple crescent pendants with metallic bead drops that add instant brightness to mustard, indigo and cream cotton kurtis.',
        imageUrl: CLOUDINARY_MEDIA.oxj001MulticolourCrescentModel,
        imageAlt:
          'Model wearing Multicolour Crescent Necklace Set (SJ-OXJ-001) oxidized jewellery with a mustard kurti',
        href: '/collections#artificial-jewellery',
      },
      {
        id: 'oxj-geometric',
        title: 'Geometric Panel Necklaces',
        tag: 'Artisanal Silhouette',
        description:
          'Structured square and diamond-mosaic drops in teal and terracotta-red that frame ivory linen and deep maroon sarees cleanly.',
        imageUrl: CLOUDINARY_MEDIA.oxj004MulticolourGeometricMosaicModel,
        imageAlt:
          'Model wearing Multicolour Geometric Mosaic Set (SJ-OXJ-004) oxidized jewellery with a maroon saree',
        href: '/collections#artificial-jewellery',
      },
      {
        id: 'oxj-antique-medallion',
        title: 'Antique Triple Medallion Set',
        tag: 'Everyday Statement',
        description:
          'Muted slate-teal and rust concentric medallions ideal for charcoal-black textured sarees and minimalist handlooms.',
        imageUrl: CLOUDINARY_MEDIA.oxj003AntiqueTripleMedallionModel,
        imageAlt:
          'Model wearing Antique Triple Medallion Set (SJ-OXJ-003) oxidized jewellery with a charcoal-black saree',
        href: '/collections#artificial-jewellery',
      },
    ],
    guideEyebrow: 'Styling & Care Guidance',
    guideHeading: 'How to Pair & Care for Oxidized Jewellery',
    guideBody:
      'Oxidized-finish fashion jewellery shines brightest against breathable handloom weaves, solid cotton kurtis and rich contrast borders.',
    guideCards: [
      {
        title: 'Handloom & Cotton-Linen Sarees',
        subtitle: 'Ivory, Indigo & Earthy Tones',
        description:
          'Pair geometric oxidized sets with ivory, charcoal or maroon cotton-linen and Tant drapes for balanced artistic character.',
      },
      {
        title: 'Solid & Printed Cotton Kurtis',
        subtitle: 'Mustard, Teal & Neutral Palettes',
        description:
          'Pick a multicolour crescent necklace set to lift a plain cotton kurti for office ethnic days, college or cultural gatherings.',
      },
      {
        title: 'Simple Care Routine',
        subtitle: 'Store Sealed & Dry',
        description:
          'Keep oxidized fashion pieces away from water, perfumes and direct humidity. Wipe lightly with a soft dry cloth and store in a zip pouch.',
      },
    ],
    pairingEyebrow: 'Cross-Category Discovery',
    pairingHeading: 'Explore More Jewellery & Handloom Outfits',
    pairingBody:
      'Compare Oxidized Jewellery with our sparkling AD and warm Gold-Plated collections — or pair directly with everyday kurtis and cotton sarees.',
    crossLinks: [
      {
        title: 'Trendy AD Jewellery',
        description:
          'Sparkling American Diamond fashion necklace sets and drop earrings for weddings, receptions and evening celebrations.',
        ctaLabel: 'Explore AD Jewellery',
        href: '/american-diamond-jewellery',
      },
      {
        title: 'Gold-Plated Jewellery',
        description:
          'Classic gold-plated necklace sets, floral jhumkas and lattice bangles crafted for festive sarees and pujas.',
        ctaLabel: 'Explore Gold-Plated Jewellery',
        href: '/gold-plated-jewellery',
      },
      {
        title: "Cotton & Everyday Kurtis",
        description:
          'Breathable cotton and printed kurtis designed to pair effortlessly with oxidized necklace sets.',
        ctaLabel: 'Explore Cotton Kurtis',
        href: '/cotton-kurtis',
      },
      {
        title: 'Saree and Jewellery Matching Guide',
        description:
          'Discover which sarees and kurtis suit AD, Gold-Plated or Oxidized Jewellery best.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Oxidized Jewellery',
    faqs: [
      {
        question: 'Is this solid silver or oxidized-finish fashion jewellery?',
        answer:
          'These sets are curated oxidized-finish artificial fashion jewellery designed to pair with cotton sarees, kurtis and festive wear. They are not solid silver or hallmarked precious-metal jewellery.',
      },
      {
        question: 'Can I see both the product view and how each set looks worn?',
        answer:
          'Yes. Each featured oxidized design (SJ-OXJ-001 to SJ-OXJ-004) includes both a close-up product view and a model-styled view inside the gallery and zoom lightbox above.',
      },
      {
        question: 'How do I check prices and current designs from the overview banner?',
        answer:
          'Enquire directly on WhatsApp with the design code or share a screenshot from the collection overview banner. Sutapa will confirm availability, actual product photographs and prices.',
      },
      {
        question: 'Where can I see oxidized jewellery in person in Delhi?',
        answer: `Visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
      },
    ],
    visitIntro:
      'Stop by our Mahavir Enclave boutique to explore oxidized-finish necklace sets alongside handloom cotton sarees and everyday kurtis.',
  },

  kurtis: {
    id: 'kurtis',
    routePath: '/kurtis',
    eyebrow: "Women's Kurtis · Comfortable Everyday Styles",
    h1: "Stylish Women's Kurtis in Delhi",
    intro:
      'Discover comfortable cotton kurtis, graceful printed styles and easy everyday silhouettes personally curated by Sutapa at SUJOG Boutique — made for workdays, neighbourhood visits, casual outings and relaxed festive mornings. Browse our showcase and confirm current sizes and colours on WhatsApp.',
    primaryCtaLabel: 'Check Latest Designs, Sizes & Prices',
    primaryCtaAriaLabel:
      "Check latest women's kurti designs, sizes and prices with Sutapa on WhatsApp",
    primaryCtaMessage: WHATSAPP_MESSAGES.kurtis,
    enquiryType: 'product_availability',
    categoryId: 'daily-wear-kurtis',
    categoryName: "Women's Kurtis",
    secondaryLinkLabel: 'Explore Cotton Kurtis',
    secondaryLinkHref: '/cotton-kurtis',
    heroImageUrl: CLOUDINARY_MEDIA.kur001002003Banner,
    heroImageAlt:
      'Jamdani Floral 3-Piece Kurti Collection (SJ-KUR-001, SJ-KUR-002, SJ-KUR-003) curated at SUJOG Boutique in Mahavir Enclave, New Delhi',
    overviewEyebrow: 'Kurti Styles Curated at SUJOG',
    overviewHeading: 'Everyday Comfort Meets Composed Style',
    overviewBody:
      'From crisp straight cotton kurtis for office routines to flared A-line prints and coordinated kurti-dupatta sets, boutique racks refresh continually — message Sutapa for current sizes and photographs.',
    highlights: [
      {
        id: 'everyday-cotton-kurtis',
        title: 'Everyday Cotton Straight Kurtis',
        tag: 'Office & Daily Wear',
        description:
          'Breathable straight-cut cotton kurtis with clean necklines and subtle thread accents built for comfortable movement throughout the day.',
        imageUrl: CLOUDINARY_MEDIA.kur004IndigoCotton,
        imageAlt:
          'Pure Cotton Indigo Print Kurti Pant Set (SJ-KUR-004) curated for office and daily comfort at SUJOG Boutique',
        href: '/cotton-kurtis',
      },
      {
        id: 'printed-a-line-kurtis',
        title: 'Printed & Flared A-Line Kurtis',
        tag: 'Casual Elegance',
        description:
          'Easy-draping printed cotton and relaxed floral silhouettes crafted for shopping trips, family visits and warm-weather gatherings.',
        imageUrl: CLOUDINARY_MEDIA.kur007BlockPrintMustard,
        imageAlt:
          'Pure Cotton Block Print White Mustard Floral Kurti (SJ-KUR-007) at SUJOG Boutique, Mahavir Enclave, Delhi',
        href: '/collections#product-pure-cotton-block-print-white-mustard-kurti',
      },
      {
        id: 'festive-kurti-sets',
        title: 'Festive Kurti & Dupatta Ensembles',
        tag: 'Occasion Ready',
        description:
          'Embroidered 3-piece kurti sets paired with coordinated dupattas when you want festive polish with effortless comfort.',
        imageUrl: CLOUDINARY_MEDIA.kur005CreamPink3Pc,
        imageAlt:
          'Floral Embroidered 3-Piece Set Cream Pink (SJ-KUR-005) at SUJOG Boutique',
        href: '/collections#product-floral-embroidered-3-piece-set-cream-pink',
      },
    ],
    guideEyebrow: 'Fit & Fabric Selection',
    guideHeading: 'Choosing Your Preferred Fit, Cut & Pairing',
    guideBody:
      'Because kurti comfort depends on cut and fabric fall, we confirm current designs and size availability individually on WhatsApp and welcome comfortable in-store trials.',
    guideCards: [
      {
        title: 'Work & Daily Routine Cuts',
        subtitle: 'Straight Fits & Breathable Cotton',
        description:
          'Structured straight kurtis pair cleanly with trousers, palazzos or leggings and remain composed across busy mornings and commutes.',
      },
      {
        title: 'Relaxed Casual & Home Comfort',
        subtitle: 'A-Line & Soft Prints',
        description:
          'Soft printed and A-line kurtis give gentle flare and airflow during Delhi summers while looking neat for impromptu guests.',
      },
      {
        title: 'Quick Size & Colour Check',
        subtitle: 'Direct WhatsApp Confirmation',
        description:
          'Message Sutapa with your usual preferred size and favourite colours to receive photos of what is currently available on the rack.',
      },
    ],
    pairingEyebrow: 'Complete Your Outfit',
    pairingHeading: 'Style Your Kurtis with AD Jewellery & Handloom Dupattas',
    pairingBody:
      'Pair a simple cotton kurti with sparkling AD studs, a contrasting cotton dupatta or explore our traditional Indian sarees for special occasions.',
    crossLinks: [
      {
        title: 'Trendy AD Jewellery',
        description:
          'Add subtle everyday sparkle with lightweight American Diamond fashion earrings and delicate pendants.',
        ctaLabel: 'Explore AD Jewellery',
        href: '/american-diamond-jewellery',
      },
      {
        title: 'Traditional Indian Sarees',
        description:
          'Explore festive silk sarees, Bengali Tant, Jamdani and breathable daily cotton sarees at SUJOG.',
        ctaLabel: 'Explore Sarees',
        href: '/traditional-indian-sarees',
      },
      {
        title: 'Matching Ornaments & Dupattas',
        description:
          'Mix and match handwoven cotton dupattas, potlis and accessories to refresh everyday kurtis.',
        ctaLabel: 'Explore Accessories',
        href: '/collections#matching-ornaments',
      },
      {
        title: 'Festive Sarees & Kurtis',
        description:
          'Browse seasonal celebration dressing for Raksha Bandhan, Basanta Utsav, Diwali, Navratri and family pujas.',
        ctaLabel: 'Explore Festive Collection',
        href: '/festive-sarees',
      },
      {
        title: 'Kurti & Jewellery Matching Guide',
        description:
          'See lightweight Trendy AD studs, drops and bangles paired cleanly with office, printed and festive kurtis.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide#kurti-jewellery',
      },
    ],
    faqHeading: "Frequently Asked Questions About Women's Kurtis",
    faqs: [
      {
        question: 'What types of kurtis does SUJOG Boutique offer?',
        answer:
          'We curate comfortable everyday cotton straight kurtis, printed A-line kurtis, relaxed Anarkali cuts, embroidered cotton tunics and coordinated festive kurti-dupatta sets.',
      },
      {
        question: 'How do I know which sizes and colours are currently available?',
        answer:
          'Tap "Check Latest Designs, Sizes & Prices" to WhatsApp Sutapa with your preferred size or fit. She will share current photographs and available options directly.',
      },
      {
        question: 'Do you carry kurtis suitable for office and daily wear in Delhi weather?',
        answer:
          'Yes. Breathable everyday cottons and composed straight or A-line cuts for work and daily comfort are core to our kurti curation.',
      },
      {
        question: 'Can I pair my kurtis with matching jewellery or dupattas at SUJOG?',
        answer:
          'Yes, you can explore handwoven cotton dupattas and Trendy AD Fashion Jewellery right alongside our kurtis for complete coordination.',
      },
      {
        question: 'Can I visit the Mahavir Enclave boutique to check fabric softness and fit?',
        answer: `Yes, please visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
      },
    ],
    visitIntro:
      'Stop by our Mahavir Enclave boutique to feel cotton weaves in person, compare cuts comfortably and get personal guidance from Sutapa.',
  },

  'bengali-sarees': {
    id: 'bengali-sarees',
    routePath: '/bengali-sarees',
    eyebrow: 'Bengali Sarees · Heritage Boutique Selection, Delhi',
    h1: 'Discover Bengali Sarees in Delhi',
    intro:
      'Rooted in Bengali Colony, Mahavir Enclave, SUJOG Boutique curates classic Bengali Tant cotton sarees, Jamdani weaves and festive Durga Puja favourites with personal attention from Sutapa. Explore our photographic showcase and message on WhatsApp for currently available colours, patterns and prices.',
    primaryCtaLabel: 'Explore Bengali Sarees on WhatsApp',
    primaryCtaAriaLabel:
      'Explore currently available Bengali sarees, colours and prices with Sutapa on WhatsApp',
    primaryCtaMessage: WHATSAPP_MESSAGES.bengaliSarees,
    enquiryType: 'product_availability',
    categoryId: 'bengali-sarees',
    categoryName: 'Bengali Sarees',
    secondaryLinkLabel: 'View Traditional Indian Sarees',
    secondaryLinkHref: '/traditional-indian-sarees',
    heroImageUrl: CLOUDINARY_MEDIA.sar019JamdaniRedGreen,
    heroImageAlt:
      'Red and green Jamdani saree (SJ-SAR-019) at SUJOG Boutique in Bengali Colony, New Delhi',
    overviewEyebrow: 'Cherished Bengali Drapes',
    overviewHeading: 'Graceful Bengali Weaves for Puja, Celebrations & Daily Wear',
    overviewBody:
      'Our Bengali saree curation evolves week by week across light cotton weaves, delicate Jamdani motifs and traditional celebratory borders. Because pieces turn over continually in-store, Sutapa shares current boutique photographs and prices directly on WhatsApp.',
    highlights: [
      {
        id: 'bengali-tant-cotton',
        title: 'Classic Bengali Tant Sarees',
        tag: 'Lightweight Cotton',
        description:
          'Crisp, airy cotton handloom-style sarees with clean borders ideal for Delhi warmth, morning rituals and Poila Boishakh.',
        imageUrl: CLOUDINARY_MEDIA.sar009RedHandloomSquares,
        imageAlt:
          'Red Handloom Squares Saree (SJ-SAR-009) curated at SUJOG Boutique',
        href: '/collections#product-red-handloom-squares-saree',
      },
      {
        id: 'bengali-puja-garad',
        title: 'Festive Garad & Puja Classics',
        tag: 'Durga Puja Special',
        description:
          'Traditional festive red-toned drapes and ceremonial Puja sarees curated for Ashtami mornings, Sindoor Khela and family celebrations.',
        imageUrl: CLOUDINARY_MEDIA.occ010DurgaPuja,
        imageAlt:
          'Durga Puja festive saree styling (SJ-OCC-010) curated at SUJOG Boutique',
        href: '/collections#product-durga-puja-festive-saree-look',
      },
      {
        id: 'bengali-jamdani-weaves',
        title: 'Jamdani & Fine Motif Sarees',
        tag: 'Artisanal Grace',
        description:
          'Delicate woven floral patterns on sheer, lightweight fabrics chosen for family receptions, Saraswati Puja and thoughtful gifting.',
        imageUrl: CLOUDINARY_MEDIA.sar013JamdaniCreamMagenta,
        imageAlt:
          'Jamdani Cream Magenta Saree (SJ-SAR-013) curated at SUJOG Boutique',
        href: '/collections#product-jamdani-cream-magenta-saree',
      },
    ],
    guideEyebrow: 'Styling & Choosing',
    guideHeading: 'Choosing a Bengali Saree with Personal Guidance',
    guideBody:
      'Whether you prefer crisp starch finishes for classic pleats or soft unstarched comfort, Sutapa helps you check border width, blouse coordination and fabric drape before you visit or confirm.',
    guideCards: [
      {
        title: 'Durga Puja & Ashtami Mornings',
        subtitle: 'Red-White Borders & Garad Style',
        description:
          'Pair classic cream or off-white bodies with deep crimson borders and traditional Shakha Pola or subtle Trendy AD accents.',
      },
      {
        title: 'Saraswati Puja & Poila Boishakh',
        subtitle: 'Tant Cottons & Sunlit Hues',
        description:
          'Bright Basanti yellows, coral tones and airy cotton weaves keep daytime celebrations comfortable in Delhi’s changing seasons.',
      },
      {
        title: 'Gifting & Family Ceremonies',
        subtitle: 'Honest Guidance on WhatsApp',
        description:
          'Tell Sutapa who you are shopping for and your preferred colour family — she will send short close-up clips and available price options.',
      },
    ],
    pairingEyebrow: 'Complete the Look',
    pairingHeading: 'Explore Traditional Sarees, AD Jewellery & Styling Videos',
    pairingBody:
      'Bengali Sarees sit within our broader Traditional Indian Sarees collection and pair smoothly with Trendy AD Fashion Jewellery or classic red-white ornaments.',
    crossLinks: [
      {
        title: 'Traditional Indian Sarees',
        description:
          'Browse festive silks, everyday cotton sarees and expanding Indian regional drapes under our main saree umbrella.',
        ctaLabel: 'Explore Traditional Sarees',
        href: '/traditional-indian-sarees',
      },
      {
        title: 'Trendy AD Jewellery',
        description:
          'Sparkling American Diamond necklace sets, chokers and earrings that complement silk and Tant saree borders cleanly.',
        ctaLabel: 'Explore AD Jewellery',
        href: '/american-diamond-jewellery',
      },
      {
        title: 'Shakha Pola & Matching Accessories',
        description:
          'Traditional red-and-white Bengali bangle pairings, bindis and saree pins curated alongside our saree counter.',
        ctaLabel: 'View Matching Ornaments',
        href: '/collections#matching-ornaments',
      },
      {
        title: 'Durga Puja & Festive Guide',
        description:
          'Explore celebration styling for Durga Puja, Saraswati Puja, Poila Boishakh and seasonal gatherings.',
        ctaLabel: 'Explore Festive Sarees',
        href: '/festive-sarees#durga-puja',
      },
      {
        title: 'Saree & Jewellery Matching Guide',
        description:
          'Style Tant, Jamdani and silk weaves by colour, border and blouse neckline with Trendy AD Jewellery.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Bengali Sarees',
    faqs: [
      {
        question: 'Where can I find Bengali sarees in South or West Delhi?',
        answer:
          'SUJOG Boutique is located in Bengali Colony, Mahavir Enclave Part-1 (near Kali Mandir), New Delhi — an easy neighbourhood visit from Dwarka, Palam and Janakpuri.',
      },
      {
        question: 'Which Bengali saree styles are featured at SUJOG Boutique?',
        answer:
          'We curate Bengali Tant cotton sarees, Jamdani motif weaves, festive Garad classics and soft everyday cotton drapes. Availability evolves weekly, so message Sutapa on WhatsApp for latest photos.',
      },
      {
        question: 'How do I check current saree colours and prices before visiting?',
        answer:
          'Tap "Explore Bengali Sarees on WhatsApp" above or click "Enquire About This Design" beneath any gallery photograph to check current options with Sutapa.',
      },
      {
        question: 'Can I match Shakha Pola or Trendy AD jewellery with my Bengali saree?',
        answer:
          'Yes. Alongside Bengali sarees, we curate traditional Shakha Pola and bindi sets as well as sparkling Trendy AD Fashion Jewellery for weddings and Puja evenings.',
      },
    ],
    visitIntro:
      'Located right in Bengali Colony, Mahavir Enclave Part-1, SUJOG Boutique welcomes you to examine Bengali saree borders and weave lightness in person.',
  },

  'cotton-kurtis': {
    id: 'cotton-kurtis',
    routePath: '/cotton-kurtis',
    eyebrow: 'Cotton Kurtis · Breathable Everyday Wear, Delhi',
    h1: 'Comfortable Cotton Kurtis for Women',
    intro:
      'Stay comfortable through Delhi workdays, warm afternoons and daily errands with breathable cotton kurtis curated at SUJOG Boutique. Explore our showcase below and confirm currently available sizes, colours and prices directly with Sutapa on WhatsApp.',
    primaryCtaLabel: 'Check Cotton Kurti Designs on WhatsApp',
    primaryCtaAriaLabel:
      'Check available cotton kurti designs, sizes and prices with Sutapa on WhatsApp',
    primaryCtaMessage: WHATSAPP_MESSAGES.cottonKurtis,
    enquiryType: 'product_availability',
    categoryId: 'cotton-kurtis',
    categoryName: 'Cotton Kurtis',
    secondaryLinkLabel: "View All Women's Kurtis",
    secondaryLinkHref: '/kurtis',
    heroImageUrl: CLOUDINARY_MEDIA.kur004IndigoCotton,
    heroImageAlt:
      'Pure Cotton Indigo Print Kurti Pant Set (SJ-KUR-004) curated at SUJOG Boutique in Mahavir Enclave, New Delhi',
    overviewEyebrow: 'Breathable Cotton Styles',
    overviewHeading: 'Everyday Cotton Kurtis Designed for Comfort & Ease',
    overviewBody:
      'Because cotton kurti sizes and prints move fast at our boutique, our website highlights the silhouettes we keep rather than static stock counts. Message Sutapa with your size to view fresh photos from today’s rack.',
    highlights: [
      {
        id: 'pure-cotton-straight',
        title: 'Cotton Straight Kurtis',
        tag: 'Work & Office Ready',
        description:
          'Minimalist straight-cut cotton kurtis with tidy neck embroidery and breathable side slits for polished all-day comfort.',
        href: '/collections#product-pure-cotton-indigo-print-kurti-pant-set',
      },
      {
        id: 'cotton-tunic-tops',
        title: 'Embroidered Cotton Tunics',
        tag: 'Subtle Threadwork',
        description:
          'Short and mid-length cotton tunics with understated thread detailing that pair effortlessly with palazzos, leggings or trousers.',
        href: '/collections#product-pure-cotton-aubergine-floral-v-neck-set',
      },
      {
        id: 'casual-cotton-prints',
        title: 'Printed Daily & Summer Cuts',
        tag: 'Soft Airy Feel',
        description:
          'Gentle floral and geometric everyday prints chosen for home comfort, market outings and relaxed family visits.',
        href: '/collections#product-pure-cotton-block-print-white-mustard-kurti',
      },
    ],
    guideEyebrow: 'Fit, Fabric & Styling',
    guideHeading: 'Finding Your Right Cotton Kurti Fit & Pairing',
    guideBody:
      'Different cuts suit different days. Ask Sutapa to check bust/hip comfort and length across current cotton kurtis in your preferred size.',
    guideCards: [
      {
        title: 'Office & Teaching Routines',
        subtitle: 'Breathable Straight Cuts',
        description:
          'Choose structured cotton straight kurtis in muted pastels, indigo or earthy tones that stay neat from morning commute to evening.',
      },
      {
        title: 'Warm Delhi Afternoons',
        subtitle: 'Soft Light-Weave Cottons',
        description:
          'Prioritise soft everyday cotton silhouettes with relaxed arm movement and skin-friendly stitching for daily indoor and outdoor wear.',
      },
      {
        title: 'Check Your Exact Size First',
        subtitle: 'Direct WhatsApp Photo Check',
        description:
          'Message Sutapa with your preferred size and colour choice before visiting so she can share photographs of what is ready on the rack.',
      },
    ],
    pairingEyebrow: 'Complete Your Daily Look',
    pairingHeading: 'Style Cotton Kurtis with Dupattas & Everyday Accessories',
    pairingBody:
      'Refresh a simple cotton kurti in seconds with a contrasting handwoven dupatta or lightweight Trendy AD studs — explore complementary categories below.',
    crossLinks: [
      {
        title: "All Women's Kurtis",
        description:
          'Explore printed A-line silhouettes, Anarkali cuts and coordinated festive kurti-dupatta sets at SUJOG.',
        ctaLabel: 'Explore All Kurtis',
        href: '/kurtis',
      },
      {
        title: 'Handwoven Dupattas & Accessories',
        description:
          'Mix and match soft cotton dupattas, everyday accessories and bindis to expand your kurti wardrobe.',
        ctaLabel: 'Browse Accessories',
        href: '/collections#matching-ornaments',
      },
      {
        title: 'Trendy AD Jewellery',
        description:
          'Add subtle everyday sparkle with lightweight American Diamond fashion studs and delicate pendants.',
        ctaLabel: 'Explore AD Jewellery',
        href: '/american-diamond-jewellery',
      },
      {
        title: 'Kurti & Jewellery Matching Guide',
        description:
          'Match everyday cotton and office kurtis with subtle AD earrings and accessories.',
        ctaLabel: 'Explore Matching Guide',
        href: '/saree-jewellery-matching-guide#kurti-jewellery',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Cotton Kurtis',
    faqs: [
      {
        question: 'Are these cotton kurtis suitable for hot Delhi summers and office wear?',
        answer:
          'Yes. Our cotton kurtis are selected specifically for breathable daily wear, office routines and comfortable movement across warm weather.',
      },
      {
        question: 'How can I check which sizes are currently available?',
        answer:
          'Click "Check Cotton Kurti Designs on WhatsApp" and share your usual size or fit preference. Sutapa will send photos of pieces currently available in-store.',
      },
      {
        question: 'Can I pair my cotton kurti with matching dupattas or light earrings?',
        answer:
          'Yes. We carry soft cotton dupattas and lightweight Trendy AD Jewellery earrings you can coordinate together in-store or over WhatsApp.',
      },
      {
        question: 'Can I visit the boutique in Mahavir Enclave to check fabric quality in person?',
        answer: `Yes, visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
      },
    ],
    visitIntro:
      'Drop by our neighbourhood boutique in Mahavir Enclave Part-1 to feel cotton weaves in person, compare lengths and find comfortable daily fits.',
  },
};

/**
 * Specialist SEO category drafts intentionally held in unpublished status (`published: false`).
 * They are excluded from public routing, navigation, and sitemap.xml until genuine SUJOG
 * photography and verified weave/product details are provided.
 */
export const UNPUBLISHED_SPECIALIST_PAGES: UnpublishedSpecialistPageDraft[] = [
  {
    id: 'dhakai-jamdani-sarees',
    routePath: '/dhakai-jamdani-sarees',
    published: false,
    seoTitle: 'Dhakai Jamdani Sarees in Delhi | SUJOG Boutique',
    h1: 'Explore Dhakai Jamdani Sarees in Delhi',
    whatsappCtaLabel: 'Explore Dhakai Jamdani Sarees on WhatsApp',
    whatsappMessage: WHATSAPP_MESSAGES.dhakaiJamdaniSarees,
    unpublishedReason:
      'Awaiting genuine SUJOG close-up motif/weave photographs and confirmed handloom/craft specifics before publishing.',
    requiredAssets: [
      '3–6 real daylight photos of SUJOG Dhakai Jamdani sarees (including motif & pallu close-ups)',
      'Confirmed weave origin and fabric details verified by Sutapa',
    ],
  },
  {
    id: 'tussar-silk-sarees',
    routePath: '/tussar-silk-sarees',
    published: false,
    seoTitle: 'Tussar Silk Sarees in Delhi | SUJOG Boutique',
    h1: 'Discover Tussar Silk Sarees in Delhi',
    whatsappCtaLabel: 'Check Tussar Silk Sarees on WhatsApp',
    whatsappMessage: WHATSAPP_MESSAGES.tussarSilkSarees,
    unpublishedReason:
      'Awaiting genuine SUJOG Tussar silk photography and confirmed silk/blend fibre specifications.',
    requiredAssets: [
      '3–6 real photos of SUJOG Tussar silk sarees showing border, pallu and texture',
      'Confirmed silk composition and care details verified by Sutapa',
    ],
  },
  {
    id: 'banarasi-linen-sarees',
    routePath: '/banarasi-linen-sarees',
    published: false,
    seoTitle: 'Banarasi Linen Sarees in Delhi | SUJOG Boutique',
    h1: 'Explore Banarasi Linen Sarees',
    whatsappCtaLabel: 'Check Banarasi Linen Sarees on WhatsApp',
    whatsappMessage: WHATSAPP_MESSAGES.banarasiLinenSarees,
    unpublishedReason:
      'No verified Banarasi Linen merchandise records or boutique photographs currently exist.',
    requiredAssets: [
      '3–6 genuine photos of SUJOG Banarasi Linen sarees',
      'Verified fabric blend, border details and boutique product attributes',
    ],
  },
  {
    id: 'kalamkari-kurtis',
    routePath: '/kalamkari-kurtis',
    published: false,
    seoTitle: 'Kalamkari Kurtis in Delhi | SUJOG Boutique',
    h1: 'Discover Kalamkari Kurtis',
    whatsappCtaLabel: 'Explore Kalamkari Kurtis on WhatsApp',
    whatsappMessage: WHATSAPP_MESSAGES.kalamkariKurtis,
    unpublishedReason:
      'No verified Kalamkari kurti photographs or confirmed print/dye attributes currently exist.',
    requiredAssets: [
      '3–6 genuine photos of SUJOG Kalamkari kurtis',
      'Confirmed print style & fabric specifics (avoiding unverified hand-painted/natural-dye claims)',
    ],
  },
];

