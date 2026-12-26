const CLOUDINARY_BASE = 'https://res.cloudinary.com/nhhhz69v/image/upload/';

/**
 * Verified active SUJOG Cloudinary image URLs reused across hero sections,
 * category cards, occasion tabs, collections, cross-sell spotlights and
 * 1200×630 OpenGraph / Twitter previews.
 *
 * NOTE: SJ-SUT-001 (founder portrait) is intentionally EXCLUDED here so it
 * remains exclusively in src/data/boutiqueAssets.ts for Homepage (Meet Sutapa)
 * and /our-inspiration (Founder section) only — once each per locale.
 */
export const CLOUDINARY_MEDIA = {
  // Sarees (SJ-SAR)
  sar001PlumGold: `${CLOUDINARY_BASE}v1797676226/SJ-SAR-001-Plum-Gold.webp`,
  sar002KotaIvory: `${CLOUDINARY_BASE}SJ-SAR-002-Kota-Ivory.webp`,
  sar003KtrCottonFloral: `${CLOUDINARY_BASE}SJ-SAR-003-KTR-Cotton-Floral.webp`,
  sar006GadwalMagenta: `${CLOUDINARY_BASE}SJ-SAR-006-Cotton-Silk-Gadwal-Magenta.webp`,
  sar007TasarBeige: `${CLOUDINARY_BASE}SJ-SAR-007-Tasar-Beige.webp`,
  sar008RedGoldFan: `${CLOUDINARY_BASE}SJ-SAR-008-Red-Gold-Fan-Motif.webp`,
  sar009RedHandloomSquares: `${CLOUDINARY_BASE}SJ-SAR-009-Red-Handloom-Squares.webp`,
  sar010RedSilkSilverBorder: `${CLOUDINARY_BASE}SJ-SAR-010-Red-Silk-Silver-Border.webp`,
  sar011RedJamdaniLeaf: `${CLOUDINARY_BASE}SJ-SAR-011-Red-Jamdani-Leaf.webp`,
  sar012AssamSilkBlushOlive: `${CLOUDINARY_BASE}v1797698380/SJ-SAR-012-Assam-Silk-Blush-Olive.webp`,
  sar013JamdaniCreamMagenta: `${CLOUDINARY_BASE}SJ-SAR-013-Jamdani-Cream-Magenta.webp`,
  sar014JamdaniYellowOrange: `${CLOUDINARY_BASE}SJ-SAR-014-Jamdani-Yellow-Orange.webp`,
  sar018JamdaniIvoryTeal: `${CLOUDINARY_BASE}SJ-SAR-018-Jamdani-Ivory-Teal.webp`,
  sar019JamdaniRedGreen: `${CLOUDINARY_BASE}SJ-SAR-019-Jamdani-Red-Green.webp`,
  sar020BaluchariGreenRed: `${CLOUDINARY_BASE}SJ-SAR-020-Baluchari-Green-Red.webp`,
  sar023BanarasiLinenMintNavy: `${CLOUDINARY_BASE}SJ-SAR-023-Banarasi-Linen-Mint-Navy.webp`,

  // Kurtis (SJ-KUR)
  kur001002003Banner: `${CLOUDINARY_BASE}SJ-KUR-001-002-003-Jamdani-Floral-3-Piece-Collection.webp`,
  kur001PeachModel: `${CLOUDINARY_BASE}SJ-KUR-001-Jamdani-Floral-3-Piece-Peach-Model.webp`,
  kur002MintModel: `${CLOUDINARY_BASE}v1797700172/SJ-KUR-002-Jamdani-Floral-3-Piece-Mint-Model.webp`,
  kur004IndigoCotton: `${CLOUDINARY_BASE}SJ-KUR-004-Pure-Cotton-Indigo-Print-Kurti-Pant-Set.webp`,
  kur005CreamPink3Pc: `${CLOUDINARY_BASE}SJ-KUR-005-Floral-Embroidered-3-Piece-Cream-Pink-Model.webp`,
  kur006GamchhaCheckNavy: `${CLOUDINARY_BASE}SJ-KUR-006-Pure-Cotton-Gamchha-Check-Navy-Blue.webp`,
  kur007BlockPrintMustard: `${CLOUDINARY_BASE}SJ-KUR-007-Pure-Cotton-Block-Print-White-Mustard-Floral.webp`,
  kur009AubergineCotton: `${CLOUDINARY_BASE}v1797700162/SJ-KUR-009-Pure-Cotton-Aubergine-Floral-V-Neck-Kurti-Pant-Set.webp`,
  kur010CrimsonBatik: `${CLOUDINARY_BASE}SJ-KUR-010-Pure-Cotton-Crimson-Batik-Style-Kurti-Pant-Set.webp`,

  // Trendy AD Jewellery (SJ-ADJ) — 6 existing + 25 new (31 visual assets)
  adj001GoldLeafSet: `${CLOUDINARY_BASE}v1797667128/SJ-ADJ-001-Gold-Leaf-Necklace-Set.png`,
  adj002PinkDropEarrings: `${CLOUDINARY_BASE}SJ-ADJ-002-Pink-Drop-Earrings.png`,
  adj003RedNecklaceSet: `${CLOUDINARY_BASE}SJ-ADJ-003-Red-AD-Necklace-Set.png`,
  adj004GreenNecklaceSet: `${CLOUDINARY_BASE}SJ-ADJ-004-Green-AD-Necklace-Set.png`,
  adj005GreenNecklaceModel: `${CLOUDINARY_BASE}v1797667123/SJ-ADJ-005-Green-Necklace-Model.png`,
  adj006RedNecklaceModel: `${CLOUDINARY_BASE}SJ-ADJ-006-Red-Necklace-Model.png`,
  adj007ChampagnePearDropSet: `${CLOUDINARY_BASE}v1797917749/SJ-ADJ-007-Champagne-Pear-Drop-Necklace-Set.webp`,
  adj008ClearFloralStarSet: `${CLOUDINARY_BASE}SJ-ADJ-008-Clear-Floral-Star-Necklace-Set.webp`,
  adj009BlushPinkFringeSet: `${CLOUDINARY_BASE}SJ-ADJ-009-Blush-Pink-Fringe-Necklace-Set.webp`,
  adj010GreenSquareFringeSet: `${CLOUDINARY_BASE}SJ-ADJ-010-Green-Square-Fringe-Necklace-Set.webp`,
  adj011DarkSquareFringeSet: `${CLOUDINARY_BASE}SJ-ADJ-011-Dark-Square-Fringe-Necklace-Set.webp`,
  adj012RedClearCascadeSet: `${CLOUDINARY_BASE}SJ-ADJ-012-Red-Clear-Asymmetric-Cascade-Set.webp`,
  adj013AquaFloralPearEarrings: `${CLOUDINARY_BASE}SJ-ADJ-013-Aqua-Floral-Pear-Drop-Earrings.webp`,
  adj014GreenSquareChandelier: `${CLOUDINARY_BASE}SJ-ADJ-014-Green-Square-Chandelier-Earrings.webp`,
  adj015TricolourTriplePear: `${CLOUDINARY_BASE}SJ-ADJ-015-Tricolour-Triple-Pear-Earrings.webp`,
  adj016GreenFloralDropEarrings: `${CLOUDINARY_BASE}SJ-ADJ-016-Green-Floral-Drop-Earrings.webp`,
  adj017RedFloralDropEarrings: `${CLOUDINARY_BASE}SJ-ADJ-017-Red-Floral-Drop-Earrings.webp`,
  adj018ChampagneConcentricDrops: `${CLOUDINARY_BASE}SJ-ADJ-018-Champagne-Concentric-Drop-Earrings.webp`,
  adj019DarkSquareChandelier: `${CLOUDINARY_BASE}SJ-ADJ-019-Dark-Square-Chandelier-Earrings.webp`,
  adj020ConceptBlueHaloStuds: `${CLOUDINARY_BASE}SJ-ADJ-020-Concept-Blue-Halo-Studs.webp`,
  adj021ConceptClearMarquiseLeaf: `${CLOUDINARY_BASE}SJ-ADJ-021-Concept-Clear-Marquise-Leaf-Earrings.webp`,
  adj022ConceptRosePearPendantSet: `${CLOUDINARY_BASE}SJ-ADJ-022-Concept-Rose-Tone-Pear-Pendant-Set.webp`,
  adj023ConceptMintClusterStuds: `${CLOUDINARY_BASE}SJ-ADJ-023-Concept-Mint-Cluster-Studs.webp`,
  adj024ConceptSapphireStationNecklace: `${CLOUDINARY_BASE}SJ-ADJ-024-Concept-Sapphire-Blue-Station-Necklace.webp`,
  adj025ConceptTwoToneTennisBracelet: `${CLOUDINARY_BASE}SJ-ADJ-025-Concept-Two-Tone-Tennis-Bracelet.webp`,
  adj026ConceptClearBezelPendantSet: `${CLOUDINARY_BASE}SJ-ADJ-026-Concept-Clear-Bezel-Pendant-Set.webp`,
  adj027ConceptLavenderPetiteDrops: `${CLOUDINARY_BASE}SJ-ADJ-027-Concept-Lavender-Petite-Drop-Earrings.webp`,
  adj028ConceptGoldCrystalHuggies: `${CLOUDINARY_BASE}SJ-ADJ-028-Concept-Gold-Tone-Crystal-Huggies.webp`,
  adj029ConceptGreenLeafBracelet: `${CLOUDINARY_BASE}SJ-ADJ-029-Concept-Green-Clear-Leaf-Bracelet.webp`,
  adj030ConceptRoseClusterPendantSet: `${CLOUDINARY_BASE}SJ-ADJ-030-Concept-Rose-Cluster-Pendant-Set.webp`,
  adj031ConceptDelicateVNecklace: `${CLOUDINARY_BASE}v1797917840/SJ-ADJ-031-Concept-Delicate-Crystal-V-Necklace.webp`,

  // Gold-Plated Jewellery (SJ-GLJ)
  glj001BeadedChainTasselSet: `${CLOUDINARY_BASE}v1797905382/SJ-GLJ-001-Beaded-Chain-Tassel-Set.webp`,
  glj002FloralJhumkaPair: `${CLOUDINARY_BASE}SJ-GLJ-002-Floral-Jhumka-Pair.webp`,
  glj002FloralJhumkaDetail: `${CLOUDINARY_BASE}SJ-GLJ-002-Floral-Jhumka-Detail.webp`,
  glj003FloralLatticeBangles: `${CLOUDINARY_BASE}SJ-GLJ-003-Floral-Lattice-Bangles.webp`,
  glj004CrescentLatticeNecklaceSet: `${CLOUDINARY_BASE}SJ-GLJ-004-Crescent-Lattice-Necklace-Set.webp`,
  glj005MulticolourFiligreeCollarSet: `${CLOUDINARY_BASE}SJ-GLJ-005-Multicolour-Filigree-Collar-Set.webp`,
  glj006IvoryPetalPendantSet: `${CLOUDINARY_BASE}SJ-GLJ-006-Ivory-Petal-Pendant-Set.webp`,
  glj007FloralRoundMedallionSet: `${CLOUDINARY_BASE}SJ-GLJ-007-Floral-Round-Medallion-Set.webp`,
  glj008CreamBeadFloralNecklaceSet: `${CLOUDINARY_BASE}v1797905359/SJ-GLJ-008-Cream-Bead-Floral-Necklace-Set.webp`,

  // Oxidized Jewellery (SJ-OXJ)
  oxj000CollectionOverview: `${CLOUDINARY_BASE}SJ-OXJ-000-Matching-Collection-Overview.webp`,
  oxj001MulticolourCrescentSet: `${CLOUDINARY_BASE}SJ-OXJ-001-Multicolour-Crescent-Necklace-Set.webp`,
  oxj001MulticolourCrescentModel: `${CLOUDINARY_BASE}SJ-OXJ-001-Multicolour-Crescent-Model.webp`,
  oxj002TealRedGeometricSet: `${CLOUDINARY_BASE}SJ-OXJ-002-Teal-Red-Geometric-Panel-Set.webp`,
  oxj002TealRedGeometricModel: `${CLOUDINARY_BASE}v1797906868/SJ-OXJ-002-Teal-Red-Geometric-Panel-Model.webp`,
  oxj003AntiqueTripleMedallionSet: `${CLOUDINARY_BASE}v1797906891/SJ-OXJ-003-Antique-Triple-Medallion-Set.webp`,
  oxj003AntiqueTripleMedallionModel: `${CLOUDINARY_BASE}SJ-OXJ-003-Antique-Triple-Medallion-Model.webp`,
  oxj004MulticolourGeometricMosaicSet: `${CLOUDINARY_BASE}SJ-OXJ-004-Multicolour-Geometric-Mosaic-Set.webp`,
  oxj004MulticolourGeometricMosaicModel: `${CLOUDINARY_BASE}SJ-OXJ-004-Multicolour-Geometric-Mosaic-Model.webp`,

  // Festival / Occasion collections (SJ-OCC)
  occ002FestiveCelebrations: `${CLOUDINARY_BASE}v1797783655/SJ-OCC-002-Festive-Celebrations.webp`,
  occ003PujaGatherings: `${CLOUDINARY_BASE}v1797783655/SJ-OCC-003-Puja-and-Religious-Gatherings.webp`,
  occ010DurgaPuja: `${CLOUDINARY_BASE}v1797783655/SJ-OCC-010-Durga-Puja.webp`,
  occ014PoilaBoishakh: `${CLOUDINARY_BASE}v1797783655/SJ-OCC-014-Poila-Boishakh.webp`,

  // Matching Accessories (SJ-ACC)
  acc001ShakhaPolaBindis: `${CLOUDINARY_BASE}v1797820546/SJ-ACC-001-Shakha-Pola-Bindis.webp`,
  acc002CottonDupattas: `${CLOUDINARY_BASE}SJ-ACC-002-Cotton-Dupattas.webp`,
  acc003FestivePotliClutch: `${CLOUDINARY_BASE}v1797820545/SJ-ACC-003-Festive-Potli-Clutch.webp`,
  acc004SareePinsHairAccessories: `${CLOUDINARY_BASE}SJ-ACC-004-Saree-Pins-Hair-Accessories.webp`,
  acc005ShakhaPolaDiamondMotif: `${CLOUDINARY_BASE}v1797820993/SJ-ACC-005-Shakha-Pola-Diamond-Motif.webp`,
  acc006GoldToneFloralBangles: `${CLOUDINARY_BASE}SJ-ACC-006-Gold-Tone-Floral-Bangles.webp`,
  acc007RedGoldScrollBangles: `${CLOUDINARY_BASE}v1797820992/SJ-ACC-007-Red-Gold-Scroll-Bangles.webp`,

  // Boutique (SJ-BTQ) — used only for non-product OG sharing
  btq013ShowroomCounter: `${CLOUDINARY_BASE}v1797738645/SJ-BTQ-013-Showroom-and-Counter.webp`,

  // Homepage Hero Carousel (SJ-HERO) — 2048x768 (8:3), exact owner-supplied versioned URLs
  hero001BrandedPlumGoldSaree: `${CLOUDINARY_BASE}v1798262730/SJ-HERO-001-Branded-Plum-Gold-Saree.webp`,
  hero002CleanOxidisedJewellery: `${CLOUDINARY_BASE}v1798262730/SJ-HERO-002-Clean-Oxidised-Jewellery.webp`,
  // NOTE: Visually verified as CLEAN (no embedded logo or text) despite filename
  hero003BrandedEverydaySaree: `${CLOUDINARY_BASE}v1798262729/SJ-HERO-003-Branded-Everyday-Saree.webp`,
  hero004CleanAdJewellery: `${CLOUDINARY_BASE}v1798262729/SJ-HERO-004-Clean-AD-Jewellery.webp`,
  hero005BrandedElegantKurti: `${CLOUDINARY_BASE}v1798262730/SJ-HERO-005-Branded-Elegant-Kurti.webp`,
  hero006PureWoollenKanthaShawls: `${CLOUDINARY_BASE}v1798262732/SJ-HERO-006-Pure-Woollen-Kantha-Shawls-Desktop.webp`,
  hero007HandcraftedKolkataCoupleSets: `${CLOUDINARY_BASE}v1798262731/SJ-HERO-007-Handcrafted-Kolkata-Couple-Sets-Desktop.webp`,
  hero008HandPaintedDhonekhaliTaant: `${CLOUDINARY_BASE}v1798262731/SJ-HERO-008-Hand-Painted-Dhonekhali-Taant-Desktop.webp`,

  // Promotional Banners — 2048x768 (8:3), exact owner-supplied versioned URLs (separate from hero carousel)
  promoWinterSaleBanner: `${CLOUDINARY_BASE}v1798263249/SUJOG-WS-001-Winter-Sale.webp`,
  promoFreeShippingBanner: `${CLOUDINARY_BASE}v1798263248/SUJOG-SHP-002-Free-Shipping.webp`,

  // Phase 12D.2 — New Arrivals Product Gallery (1122x1402 portrait, 12 unique owner-supplied assets)
  // Pure Woollen Kantha & Patchwork Shawls (SJ-SHW)
  shw001Model: `${CLOUDINARY_BASE}v1798274370/SJ-SHW-001-Red-Black-Shantiniketan-Shawl-Model.webp`,
  shw001FlatLay: `${CLOUDINARY_BASE}v1798274370/SJ-SHW-001-Red-Black-Shantiniketan-Shawl-Flat-Lay.webp`,
  shw002Model: `${CLOUDINARY_BASE}v1798274375/SJ-SHW-002-Mustard-Black-Shantiniketan-Shawl-Model.webp`,
  shw002Drape: `${CLOUDINARY_BASE}v1798274369/SJ-SHW-002-Mustard-Black-Shantiniketan-Shawl-Drape.webp`,

  // Handcrafted Kolkata Couple Sets (SJ-CPL)
  cpl001Model: `${CLOUDINARY_BASE}v1798274385/SJ-CPL-001-Mustard-Black-Chariot-Couple-Set-Model.webp`,
  cpl001FlatLay: `${CLOUDINARY_BASE}v1798274379/SJ-CPL-001-Mustard-Black-Chariot-Couple-Set-Flat-Lay.webp`,
  cpl001Detail: `${CLOUDINARY_BASE}v1798274382/SJ-CPL-001-Mustard-Black-Chariot-Couple-Set-Detail.webp`,
  cpl002Model: `${CLOUDINARY_BASE}v1798274382/SJ-CPL-002-Kolkata-Heritage-Couple-Set-Model.webp`,

  // Hand-Painted Dhonekhali Taant Sarees (SJ-TNT)
  tnt001Model: `${CLOUDINARY_BASE}v1798274372/SJ-TNT-001-Red-Ivory-Dhonekhali-Taant-Saree-Model.webp`,
  tnt001FlatLay: `${CLOUDINARY_BASE}v1798274377/SJ-TNT-001-Red-Ivory-Dhonekhali-Taant-Saree-Flat-Lay.webp`,
  tnt001Detail: `${CLOUDINARY_BASE}v1798274379/SJ-TNT-001-Red-Ivory-Dhonekhali-Taant-Saree-Detail.webp`,
  tnt001Lifestyle: `${CLOUDINARY_BASE}v1798274374/SJ-TNT-001-Red-Ivory-Dhonekhali-Taant-Saree-Lifestyle.webp`,
} as const;

export type HeroBannerId =
  | 'SJ-HERO-001'
  | 'SJ-HERO-002'
  | 'SJ-HERO-003'
  | 'SJ-HERO-004'
  | 'SJ-HERO-005'
  | 'SJ-HERO-006'
  | 'SJ-HERO-007'
  | 'SJ-HERO-008';

export type PromoBannerId = 'SUJOG-WS-001' | 'SUJOG-SHP-002';

export interface HeroBannerAsset {
  id: HeroBannerId;
  url: string;
  /** Verified from visual inspection of actual pixels (not filename alone). */
  variant: 'branded' | 'clean';
  width: 2048;
  height: 768;
  durationMs: number;
  productCategory: string;
  categoryId: string;
  ctaType: 'route' | 'whatsapp';
  /** Internal canonical route (localized automatically) when ctaType === 'route'. */
  ctaRoute?: string;
  enquiryType?: 'product_availability' | 'new_arrivals' | 'homepage';
  /** Optional subtle right-side text scrim tone for clean photography slides on tablet/desktop. */
  overlayTone?: 'warm-light' | 'terracotta-dark' | 'emerald-dark';
}

export const HOMEPAGE_HERO_BANNERS: readonly HeroBannerAsset[] = [
  {
    id: 'SJ-HERO-006',
    url: CLOUDINARY_MEDIA.hero006PureWoollenKanthaShawls,
    variant: 'branded',
    width: 2048,
    height: 768,
    durationMs: 6000,
    productCategory: 'winter_shawls',
    categoryId: 'new-arrivals',
    ctaType: 'whatsapp',
    enquiryType: 'product_availability',
  },
  {
    id: 'SJ-HERO-001',
    url: CLOUDINARY_MEDIA.hero001BrandedPlumGoldSaree,
    variant: 'branded',
    width: 2048,
    height: 768,
    durationMs: 5000,
    productCategory: 'sarees',
    categoryId: 'traditional-indian-sarees',
    ctaType: 'route',
    ctaRoute: '/traditional-indian-sarees',
  },
  {
    id: 'SJ-HERO-007',
    url: CLOUDINARY_MEDIA.hero007HandcraftedKolkataCoupleSets,
    variant: 'branded',
    width: 2048,
    height: 768,
    durationMs: 6000,
    productCategory: 'couple_sets',
    categoryId: 'new-arrivals',
    ctaType: 'whatsapp',
    enquiryType: 'new_arrivals',
  },
  {
    id: 'SJ-HERO-008',
    url: CLOUDINARY_MEDIA.hero008HandPaintedDhonekhaliTaant,
    variant: 'branded',
    width: 2048,
    height: 768,
    durationMs: 6000,
    productCategory: 'sarees',
    categoryId: 'traditional-indian-sarees',
    ctaType: 'whatsapp',
    enquiryType: 'product_availability',
  },
  {
    id: 'SJ-HERO-005',
    url: CLOUDINARY_MEDIA.hero005BrandedElegantKurti,
    variant: 'branded',
    width: 2048,
    height: 768,
    durationMs: 5000,
    productCategory: 'kurtis',
    categoryId: 'kurtis',
    ctaType: 'route',
    ctaRoute: '/kurtis',
  },
  {
    id: 'SJ-HERO-004',
    url: CLOUDINARY_MEDIA.hero004CleanAdJewellery,
    variant: 'clean',
    width: 2048,
    height: 768,
    durationMs: 5000,
    productCategory: 'jewellery',
    categoryId: 'american-diamond-jewellery',
    ctaType: 'route',
    ctaRoute: '/american-diamond-jewellery',
    overlayTone: 'emerald-dark',
  },
  {
    id: 'SJ-HERO-003',
    url: CLOUDINARY_MEDIA.hero003BrandedEverydaySaree,
    variant: 'clean',
    width: 2048,
    height: 768,
    durationMs: 5000,
    productCategory: 'sarees',
    categoryId: 'traditional-indian-sarees',
    ctaType: 'route',
    ctaRoute: '/traditional-indian-sarees',
    overlayTone: 'warm-light',
  },
  {
    id: 'SJ-HERO-002',
    url: CLOUDINARY_MEDIA.hero002CleanOxidisedJewellery,
    variant: 'clean',
    width: 2048,
    height: 768,
    durationMs: 5000,
    productCategory: 'jewellery',
    categoryId: 'oxidized-jewellery',
    ctaType: 'route',
    ctaRoute: '/oxidized-jewellery',
    overlayTone: 'terracotta-dark',
  },
] as const;

/**
 * Generates a 1200×630 JPEG OpenGraph / Twitter preview padded with the
 * official SUJOG dark emerald background (#0F2C27) so square photographs
 * retain their full composition without cropping.
 */
export function buildCloudinaryOgImageUrl(sourceUrl: string): string {
  const marker = '/image/upload/';
  if (!sourceUrl.includes('res.cloudinary.com/') || !sourceUrl.includes(marker)) {
    return sourceUrl;
  }
  const [prefix, rest] = sourceUrl.split(marker);
  if (!prefix || !rest) return sourceUrl;
  return `${prefix}${marker}c_pad,w_1200,h_630,b_rgb:0F2C27,f_jpg,q_auto/${rest}`;
}

export const CLOUDINARY_OG_IMAGES = {
  boutique: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.btq013ShowroomCounter),
  sarees: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.sar001PlumGold),
  bengaliSarees: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.sar019JamdaniRedGreen),
  weddingSarees: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.sar020BaluchariGreenRed),
  festiveSarees: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.occ002FestiveCelebrations),
  kurtis: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.kur001002003Banner),
  cottonKurtis: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.kur004IndigoCotton),
  jewellery: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.adj001GoldLeafSet),
  goldPlatedJewellery: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.glj008CreamBeadFloralNecklaceSet),
  oxidizedJewellery: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.oxj000CollectionOverview),
  matchingGuide: buildCloudinaryOgImageUrl(CLOUDINARY_MEDIA.adj006RedNecklaceModel),
} as const;
