import { AppConfig } from './types';
import logoImg from './assets/images/sujog-logo1.webp';
import { CLOUDINARY_MEDIA } from './data/cloudinaryMedia';

/**
 * EDITABLE CONFIGURATION FILE FOR SUJOG BOUTIQUE WEBSITE
 * -----------------------------------------------------
 * Update any value in this file to modify store information, contact details,
 * Google Form embed link, opening hours, social profiles, or collection items.
 */
export const siteConfig: AppConfig = {
  brandName: "SUJOG",
  officialName: "SUJOG Boutique",
  websiteUrl: "https://sujog.in",

  // Official SUJOG Logo
  logoUrl: logoImg,

  // Bengali Tagline and English Tagline
  bengaliTagline: "এই সুযোগ ছাড়বেন না!",
  englishTagline: "An opportunity to discover something beautiful.",

  // Physical Store Address (Central Source of Truth)
  address: {
    street: "H3/92, Ground Floor",
    colony: "Bengali Colony",
    landmark: "Near Kali Mandir",
    locality: "Mahavir Enclave Part-1",
    city: "New Delhi",
    cityPin: "New Delhi – 110045",
    postalCode: "110045",
    country: "India",
    multilineLines: [
      "H3/92, Ground Floor",
      "Bengali Colony",
      "Near Kali Mandir",
      "Mahavir Enclave Part-1",
      "New Delhi – 110045",
    ],
    fullText:
      "H3/92, Ground Floor, Bengali Colony, Near Kali Mandir, Mahavir Enclave Part-1, New Delhi – 110045",
  },

  // Verified Google Maps Place ID & Business Profile URLs (Phase 9B)
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Sujog+Boutique+Mahavir+Enclave+New+Delhi&destination_place_id=ChIJXwwPAF4bDTkR9jkUiIU1zJw",
  googleMapsEmbedUrl: undefined,
  googlePlaceId: "ChIJXwwPAF4bDTkR9jkUiIU1zJw",
  googleBusinessProfileUrl:
    "https://www.google.com/maps/search/?api=1&query=Sujog+Boutique+New+Delhi&query_place_id=ChIJXwwPAF4bDTkR9jkUiIU1zJw",
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJXwwPAF4bDTkR9jkUiIU1zJw",
  // Verified read-reviews URL if a separate direct Google reviews view URL is confirmed; never substitute writereview
  googleReviewsReadUrl: undefined,
  googleMapsCoordinates: undefined,

  // Store Hours & Contact Details (Central Source of Truth)
  openingHours:
    "Tuesday to Sunday: 11:00 AM – 1:00 PM & 4:00 PM – 9:00 PM (Monday Closed)",
  hours: {
    days: "Tuesday to Sunday",
    morning: "11:00 AM – 1:00 PM",
    evening: "4:00 PM – 9:00 PM",
    sessionsCompact: "11:00 AM – 1:00 PM · 4:00 PM – 9:00 PM",
    sessionsAnd: "11:00 AM – 1:00 PM & 4:00 PM – 9:00 PM",
    closedNote: "Monday Closed",
    summary:
      "Tuesday to Sunday: 11:00 AM – 1:00 PM & 4:00 PM – 9:00 PM (Monday Closed)",
  },
  phone: "+91 85888 64841",
  phoneRaw: "+918588864841",
  whatsapp: "+91 85888 64841",
  whatsappRaw: "918588864841",
  email: "info@sujog.in",

  /**
   * GOOGLE_FORM_EMBED_URL
   * Replace this placeholder with your exact Google Form Embed URL when available.
   * Example: "https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform?embedded=true"
   */
  googleFormEmbedUrl: "GOOGLE_FORM_EMBED_URL",

  // Social Media Links
  socials: {
    youtube: "https://www.youtube.com/@SujogBoutique",
    instagram: "https://www.instagram.com/sujog_boutique/",
    facebook: "https://www.facebook.com/people/Sujog/61592055046217/",
    whatsappChannel: "https://whatsapp.com/channel/0029VbEX9Pf3QxRzSCath52O",
  },

  // Founder Information (SJ-SUT-001 portrait lives exclusively in boutiqueAssets.ts for /our-inspiration)
  founder: {
    name: "Sutapa Sanyal",
    bioParagraphs: [
      "Sujog was founded by Sutapa Sanyal with a vision to create a warm and dependable shopping destination for women and families in the local community.",
      "Through Sujog, she aims to bring thoughtfully selected Bengali sarees, comfortable kurtis and matching accessories closer to customers while offering the personal attention that is often missing from large stores and online marketplaces.",
      "Her approach is simple: understand what each customer is looking for, help them explore suitable choices and make every visit to Sujog comfortable and enjoyable.",
    ],
  },

  /**
   * Default verified Trendy AD Jewellery photograph (SJ-ADJ-001).
   */
  adJewelleryImageUrl: CLOUDINARY_MEDIA.adj001GoldLeafSet,
  adJewelleryImageAlt:
    "Gold-Tone Leaf Necklace Set (SJ-ADJ-001) — Trendy AD fashion jewellery curated at SUJOG Boutique in New Delhi",

  /**
   * Prepared optional photography slots for future verified boutique photos.
   * All URLs remain undefined until authentic photography of the Mahavir Enclave boutique is supplied.
   */
  boutiquePhotos: {
    exterior: {
      url: undefined,
      label: "Boutique Exterior",
      alt: "Exterior view of SUJOG Boutique at H3/92 Ground Floor, Bengali Colony, Mahavir Enclave Part-1, New Delhi",
    },
    entrance: {
      url: undefined,
      label: "Boutique Entrance",
      alt: "Welcoming ground-floor entrance to SUJOG Boutique near Kali Mandir, Mahavir Enclave Part-1",
    },
    interior: {
      url: undefined,
      label: "Boutique Interior",
      alt: "Inside SUJOG Boutique — relaxed neighbourhood shopping space in Mahavir Enclave, New Delhi",
    },
    sareeDisplay: {
      url: undefined,
      label: "Saree Display",
      alt: "Curated traditional Indian sarees and Bengali handloom weaves on display at SUJOG Boutique",
    },
    kurtiCollection: {
      url: undefined,
      label: "Kurti Collection",
      alt: "Comfortable women's cotton and printed kurtis arranged inside SUJOG Boutique, New Delhi",
    },
    adJewelleryDisplay: {
      url: undefined,
      label: "AD Jewellery Display",
      alt: "Trendy American Diamond fashion jewellery showcase at SUJOG Boutique, Mahavir Enclave",
    },
  },

  // Homepage "What We Offer" 4 Category Cards
  homepageCategories: [
    {
      title: "Traditional Indian Sarees",
      description: "Explore timeless traditional Indian weaves, Bengali Tant and Jamdani, festive silks and daily-wear sarees selected for every occasion.",
      imageUrl: CLOUDINARY_MEDIA.sar019JamdaniRedGreen,
      categoryRoute: "/traditional-indian-sarees"
    },
    {
      title: "Everyday Kurtis",
      description: "Comfortable and stylish women's kurtis suitable for work, casual outings and everyday wear.",
      imageUrl: CLOUDINARY_MEDIA.kur001002003Banner,
      categoryRoute: "/kurtis"
    },
    {
      title: "Festive Collections",
      description: "Special sarees, kurtis and coordinated styles for Durga Puja, Diwali, weddings, celebrations and festive occasions.",
      imageUrl: CLOUDINARY_MEDIA.occ002FestiveCelebrations,
      categoryRoute: "/collections#festive-wear"
    },
    {
      title: "Fashion Jewellery & Accessories",
      description: "Trendy AD, Gold-Plated and Oxidized fashion jewellery, matching ornaments and accessories selected to complement your sarees and kurtis.",
      imageUrl: CLOUDINARY_MEDIA.adj001GoldLeafSet,
      categoryRoute: "/american-diamond-jewellery"
    }
  ],

  // Full Collections Page Breakdown (6 Categories)
  collections: [
    {
      id: "traditional-indian-sarees",
      title: "1. Traditional Indian Sarees",
      description: "Discover a rich handpicked assortment of traditional Indian sarees — including Bengali Jamdani, Baluchari and handloom styles, breathable daily cottons, and festive drapes curated for women across traditions.",
      items: [
        {
          id: "saree-1",
          productCode: "SJ-SAR-009",
          productType: "saree",
          title: "Red Handloom Squares Saree",
          tagline: "Red Handloom Weave",
          description: "Classic red handloom-style saree featuring crisp square motifs for traditional daytime and festive wear.",
          imageUrl: CLOUDINARY_MEDIA.sar009RedHandloomSquares,
          imageAlt: "Red Handloom Squares Saree (SJ-SAR-009) curated at SUJOG Boutique, New Delhi",
          badge: "Handloom Style"
        },
        {
          id: "saree-2",
          productCode: "SJ-SAR-013",
          productType: "saree",
          title: "Jamdani Cream Magenta Saree",
          tagline: "Soft Cream & Magenta",
          description: "Graceful cream Jamdani-style saree accented with vibrant magenta detailing for morning rituals and family gatherings.",
          imageUrl: CLOUDINARY_MEDIA.sar013JamdaniCreamMagenta,
          imageAlt: "Jamdani Cream Magenta Saree (SJ-SAR-013) curated at SUJOG Boutique, New Delhi",
          badge: "Jamdani Style"
        },
        {
          id: "saree-3",
          productCode: "SJ-SAR-010",
          productType: "saree",
          title: "Red Silk Silver Border Saree",
          tagline: "Rich Red & Silver Border",
          description: "Refined red silk-style saree framed with a luminous silver border for pujas, receptions and festive evenings.",
          imageUrl: CLOUDINARY_MEDIA.sar010RedSilkSilverBorder,
          imageAlt: "Red Silk Silver Border Saree (SJ-SAR-010) curated at SUJOG Boutique, New Delhi",
          badge: "Festive Classic"
        },
        {
          id: "saree-4",
          productCode: "SJ-SAR-003",
          productType: "saree",
          title: "KTR Cotton Floral Saree",
          tagline: "Breathable Cotton Floral",
          description: "Soft cotton drape patterned with delicate floral motifs for comfortable everyday grace.",
          imageUrl: CLOUDINARY_MEDIA.sar003KtrCottonFloral,
          imageAlt: "KTR Cotton Floral Saree (SJ-SAR-003) curated at SUJOG Boutique, New Delhi",
          badge: "Everyday Wear"
        }
      ]
    },
    {
      id: "daily-wear-kurtis",
      title: "2. Daily-Wear Kurtis",
      description: "Thoughtfully cut women's kurtis and coordinated sets designed for breathability, easy comfort and polished everyday wear at work or home.",
      items: [
        {
          id: "kurti-1",
          productCode: "SJ-KUR-004",
          productType: "kurti",
          title: "Pure Cotton Indigo Print Kurti Pant Set",
          tagline: "2-Piece Pure Cotton Set",
          description: "Deep indigo printed pure cotton kurti paired with matching pants for workdays and casual comfort.",
          imageUrl: CLOUDINARY_MEDIA.kur004IndigoCotton,
          imageAlt: "Pure Cotton Indigo Print Kurti Pant Set (SJ-KUR-004) at SUJOG Boutique, New Delhi",
          badge: "Office & Daily"
        },
        {
          id: "kurti-2",
          productCode: "SJ-KUR-007",
          productType: "kurti",
          title: "Pure Cotton Block Print White Mustard Kurti",
          tagline: "Floral Block Print",
          description: "Airy white and mustard floral block-print pure cotton kurti suited for warm-weather outings.",
          imageUrl: CLOUDINARY_MEDIA.kur007BlockPrintMustard,
          imageAlt: "Pure Cotton Block Print White Mustard Floral Kurti (SJ-KUR-007) at SUJOG Boutique, New Delhi",
          badge: "Casual Chic"
        },
        {
          id: "kurti-3",
          productCode: "SJ-KUR-005",
          productType: "kurti",
          title: "Floral Embroidered 3-Piece Set — Cream Pink",
          tagline: "Embroidered 3-Piece Set",
          description: "Soft cream and pink floral embroidered 3-piece set with coordinated dupatta for relaxed elegance.",
          imageUrl: CLOUDINARY_MEDIA.kur005CreamPink3Pc,
          imageAlt: "Floral Embroidered 3-Piece Set Cream Pink (SJ-KUR-005) at SUJOG Boutique, New Delhi",
          badge: "3-Piece Comfort"
        },
        {
          id: "kurti-4",
          productCode: "SJ-KUR-009",
          productType: "kurti",
          title: "Pure Cotton Aubergine Floral V-Neck Set",
          tagline: "2-Piece V-Neck Cotton",
          description: "Rich aubergine pure cotton kurti pant set with floral print detailing and a comfortable V-neckline.",
          imageUrl: CLOUDINARY_MEDIA.kur009AubergineCotton,
          imageAlt: "Pure Cotton Aubergine Floral V-Neck Kurti Pant Set (SJ-KUR-009) at SUJOG Boutique, New Delhi",
          badge: "Versatile"
        }
      ]
    },
    {
      id: "festive-wear",
      title: "3. Festive and Occasion Wear",
      description: "Celebrate Durga Puja, Diwali, weddings and family get-togethers in curated sarees, festive 3-piece sets and occasion edits.",
      items: [
        {
          id: "festive-1",
          productCode: "SJ-OCC-010",
          productType: "saree",
          title: "Durga Puja Festive Saree Look",
          tagline: "Ceremonial Puja Styling",
          description: "Traditional festive saree styling curated for Durga Puja mornings, family rituals and joyful celebrations.",
          imageUrl: CLOUDINARY_MEDIA.occ010DurgaPuja,
          imageAlt: "Durga Puja Festive Saree Styling (SJ-OCC-010) at SUJOG Boutique, New Delhi",
          badge: "Puja Collection"
        },
        {
          id: "festive-2",
          productCode: "SJ-KUR-001",
          productType: "kurti",
          title: "Jamdani Floral 3-Piece Set — Peach",
          tagline: "Coordinated 3-Piece Set",
          description: "Soft peach Jamdani-style floral 3-piece set with coordinated dupatta for daytime festive gatherings.",
          imageUrl: CLOUDINARY_MEDIA.kur001PeachModel,
          imageAlt: "Jamdani Floral 3-Piece Set Peach (SJ-KUR-001) at SUJOG Boutique, New Delhi",
          badge: "Festive Set"
        },
        {
          id: "festive-3",
          productCode: "SJ-SAR-007",
          productType: "saree",
          title: "Tasar Beige Saree",
          tagline: "Refined Neutral Sheen",
          description: "Elegant beige Tasar-style saree offering understated lustre for daytime receptions and festive visits.",
          imageUrl: CLOUDINARY_MEDIA.sar007TasarBeige,
          imageAlt: "Tasar Beige Saree (SJ-SAR-007) at SUJOG Boutique, New Delhi",
          badge: "Classic Drape"
        },
        {
          id: "festive-4",
          productCode: "SJ-OCC-002",
          productType: "saree",
          title: "Diwali & Festive Celebration Look",
          tagline: "Celebration Edit",
          description: "Curated festive outfit inspiration styled for Diwali evenings, family hosting and milestone occasions.",
          imageUrl: CLOUDINARY_MEDIA.occ002FestiveCelebrations,
          imageAlt: "Diwali and Festive Celebration Look (SJ-OCC-002) at SUJOG Boutique, New Delhi",
          badge: "Occasion Special"
        }
      ]
    },
    {
      id: "artificial-jewellery",
      title: "4. Trendy AD Jewellery & Fashion Accessories",
      description: "Discover our collection of trendy American Diamond fashion jewellery, designed to complement sarees, kurtis and festive outfits.",
      items: [
        {
          id: "jewel-1",
          productCode: "SJ-ADJ-001",
          productType: "jewellery",
          title: "Gold-Tone Leaf Necklace Set",
          tagline: "Fashion Necklace Set",
          description: "Delicate gold-tone leaf motif AD fashion necklace set paired with matching earrings for festive sarees and kurtis.",
          imageUrl: CLOUDINARY_MEDIA.adj001GoldLeafSet,
          imageAlt: "Gold-Tone Leaf Necklace Set (SJ-ADJ-001) at SUJOG Boutique, New Delhi",
          badge: "Trendy AD"
        },
        {
          id: "jewel-2",
          productCode: "SJ-ADJ-002",
          productType: "jewellery",
          title: "Pink Drop Earrings",
          tagline: "Lightweight Statement",
          description: "Sparkling pink-stone fashion drop earrings that brighten kurtis, festive suits and evening drapes.",
          imageUrl: CLOUDINARY_MEDIA.adj002PinkDropEarrings,
          imageAlt: "Pink Drop Earrings (SJ-ADJ-002) at SUJOG Boutique, New Delhi",
          badge: "Drop Earrings"
        },
        {
          id: "jewel-3",
          productCode: "SJ-ADJ-003",
          productType: "jewellery",
          title: "Red AD Necklace Set",
          tagline: "Matching Earrings Included",
          description: "Sparkling red-accent American Diamond fashion necklace set styled for weddings, pujas and celebrations.",
          imageUrl: CLOUDINARY_MEDIA.adj003RedNecklaceSet,
          imageAlt: "Red AD Necklace Set (SJ-ADJ-003) at SUJOG Boutique, New Delhi",
          badge: "Statement Set"
        },
        {
          id: "jewel-4",
          productCode: "SJ-ADJ-004",
          productType: "jewellery",
          title: "Green AD Necklace Set",
          tagline: "Emerald-Tone Accent",
          description: "Luminous green-accent AD fashion necklace set designed to coordinate cleanly with ivory, gold and festive sarees.",
          imageUrl: CLOUDINARY_MEDIA.adj004GreenNecklaceSet,
          imageAlt: "Green AD Necklace Set (SJ-ADJ-004) at SUJOG Boutique, New Delhi",
          badge: "Party Ready"
        }
      ]
    },
    {
      id: "matching-ornaments",
      title: "5. Matching Ornaments and Accessories",
      description: "Complete your look with Bengali Shakha Pola & bindis, cotton dupattas, festive potli bags & clutches, saree pins & hair accessories, and The Bangle Collection.",
      items: [
        {
          id: "ornament-1",
          productCode: "SJ-ACC-001",
          productType: "ornament",
          title: "Bengali Shakha Pola & Bindis",
          tagline: "Traditional & Ceremonial",
          description: "Classic white and red bangle pairs showcased alongside assorted red bindis for pujas and traditional gatherings.",
          imageUrl: CLOUDINARY_MEDIA.acc001ShakhaPolaBindis,
          imageAlt: "Bengali Shakha Pola & Bindis (SJ-ACC-001) — white and red bangle pairs with assorted red bindis curated at SUJOG Boutique, New Delhi",
          badge: "Traditional"
        },
        {
          id: "ornament-2",
          productCode: "SJ-ACC-002",
          productType: "ornament",
          title: "Cotton Dupattas",
          tagline: "Mix & Match Shades",
          description: "Lightweight textured dupattas in dusty blue, warm mustard and soft rose with bordered tasseled edges for everyday pairing.",
          imageUrl: CLOUDINARY_MEDIA.acc002CottonDupattas,
          imageAlt: "Cotton Dupattas (SJ-ACC-002) — blue, mustard and rose dupattas with bordered tasseled edges curated at SUJOG Boutique, New Delhi",
          badge: "Mix & Match"
        },
        {
          id: "ornament-3",
          productCode: "SJ-ACC-003",
          productType: "ornament",
          title: "Festive Potli Bags & Clutches",
          tagline: "Celebration Essentials",
          description: "Emerald floral potli bag with tassel drawstrings paired with an ivory and gold-toned floral box clutch for weddings and evening events.",
          imageUrl: CLOUDINARY_MEDIA.acc003FestivePotliClutch,
          imageAlt: "Festive Potli Bags & Clutches (SJ-ACC-003) — emerald floral potli bag and gold-toned clutch curated at SUJOG Boutique, New Delhi",
          badge: "Festive Edit"
        },
        {
          id: "ornament-4",
          productCode: "SJ-ACC-004",
          productType: "ornament",
          title: "Saree Pins & Hair Accessories",
          tagline: "Finishing Touches",
          description: "Gold-tone floral saree brooch pins, decorative hair comb and hairpins with pearl-style and ruby-tone accents.",
          imageUrl: CLOUDINARY_MEDIA.acc004SareePinsHairAccessories,
          imageAlt: "Saree Pins & Hair Accessories (SJ-ACC-004) — gold-tone floral saree pins, decorative hair comb and hairpins curated at SUJOG Boutique, New Delhi",
          badge: "Essentials"
        },
        {
          id: "ornament-5",
          productCode: "SJ-ACC-005",
          productType: "ornament",
          title: "Designer Shakha Pola",
          tagline: "The Bangle Collection",
          description: "Deep red and cream-white bangle pairs accented with raised gold-tone diamond motifs and subtle leaf details.",
          imageUrl: CLOUDINARY_MEDIA.acc005ShakhaPolaDiamondMotif,
          imageAlt: "Designer Shakha Pola (SJ-ACC-005) — red and white bangle pairs with gold-tone diamond motifs at SUJOG Boutique, New Delhi",
          badge: "Bangle Edit"
        },
        {
          id: "ornament-6",
          productCode: "SJ-ACC-006",
          productType: "ornament",
          title: "Gold-Tone Floral Bangles",
          tagline: "The Bangle Collection",
          description: "Coordinated trio of brushed gold-tone bangles featuring two floral-patterned bands flanking a wider center band with fine dark borders.",
          imageUrl: CLOUDINARY_MEDIA.acc006GoldToneFloralBangles,
          imageAlt: "Gold-Tone Floral Bangles (SJ-ACC-006) — trio of matte gold-tone floral bangles at SUJOG Boutique, New Delhi",
          badge: "Bangle Edit"
        },
        {
          id: "ornament-7",
          productCode: "SJ-ACC-007",
          productType: "ornament",
          title: "Red & Gold Scroll Bangles",
          tagline: "The Bangle Collection",
          description: "Statement stack of deep maroon and crimson bangles accented with raised gold-tone scroll motifs, diagonal stripes and diamond details.",
          imageUrl: CLOUDINARY_MEDIA.acc007RedGoldScrollBangles,
          imageAlt: "Red & Gold Scroll Bangles (SJ-ACC-007) — maroon and crimson bangle stack with gold-tone scroll motifs at SUJOG Boutique, New Delhi",
          badge: "Bangle Edit"
        }
      ]
    },
    {
      id: "new-arrivals",
      title: "6. New Arrivals",
      description: "Explore handcrafted Shantiniketan woollen Kantha shawls, Kolkata heritage couple sets, hand-painted Dhonekhali Taant sarees, plus freshly featured saree weaves, cotton kurti pant sets and fashion jewellery edits at SUJOG Boutique.",
      items: [
        {
          id: "SJ-SHW-001",
          productCode: "SJ-SHW-001",
          productType: "shawl",
          title: "Red & Black Shantiniketan Woollen Kantha Shawl",
          tagline: "Pure Woollen Kantha & Patchwork Shawls",
          description: "A pure woollen shawl featuring handcrafted Kantha stitching and patchwork artwork from Shantiniketan in a red and black colour combination.",
          imageUrl: CLOUDINARY_MEDIA.shw001Model,
          imageAlt: "Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique",
          badge: "New Arrival",
          aspect: "portrait",
          width: 1122,
          height: 1402,
          additionalImages: [
            {
              imageUrl: CLOUDINARY_MEDIA.shw001FlatLay,
              viewType: "flatLay",
              alt: "Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) flat-lay view showing full handcrafted Kantha and patchwork layout",
              width: 1122,
              height: 1402
            }
          ]
        },
        {
          id: "SJ-SHW-002",
          productCode: "SJ-SHW-002",
          productType: "shawl",
          title: "Mustard & Black Shantiniketan Woollen Kantha Shawl",
          tagline: "Pure Woollen Kantha & Patchwork Shawls",
          description: "A pure woollen shawl featuring handcrafted Kantha stitching and patchwork artwork from Shantiniketan in a mustard and black colour combination.",
          imageUrl: CLOUDINARY_MEDIA.shw002Model,
          imageAlt: "Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique",
          badge: "New Arrival",
          aspect: "portrait",
          width: 1122,
          height: 1402,
          additionalImages: [
            {
              imageUrl: CLOUDINARY_MEDIA.shw002Drape,
              viewType: "drape",
              alt: "Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) draped view highlighting mustard and black Kantha patchwork borders",
              width: 1122,
              height: 1402
            }
          ]
        },
        {
          id: "SJ-CPL-001",
          productCode: "SJ-CPL-001",
          productType: "couple_set",
          title: "Mustard & Black Handcrafted Chariot Couple Set",
          tagline: "Handcrafted Kolkata Couple Sets",
          description: "A coordinated traditional saree and men's Panjabi featuring handcrafted Kolkata-inspired chariot artwork from Shantiniketan.",
          sizingNote: "Panjabi sizes: 40 and 42. Custom sizing available on enquiry.",
          imageUrl: CLOUDINARY_MEDIA.cpl001Model,
          imageAlt: "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) showing coordinated saree and men's Bengali Panjabi with Shantiniketan artwork at SUJOG Boutique",
          badge: "New Arrival",
          aspect: "portrait",
          width: 1122,
          height: 1402,
          additionalImages: [
            {
              imageUrl: CLOUDINARY_MEDIA.cpl001FlatLay,
              viewType: "flatLay",
              alt: "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) flat-lay showing the full coordinated saree and men's Panjabi set",
              width: 1122,
              height: 1402
            },
            {
              imageUrl: CLOUDINARY_MEDIA.cpl001Detail,
              viewType: "detail",
              alt: "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) close-up craftsmanship detail of handcrafted Kolkata-inspired chariot artwork",
              width: 1122,
              height: 1402
            }
          ]
        },
        {
          id: "SJ-CPL-002",
          productCode: "SJ-CPL-002",
          productType: "couple_set",
          title: "Handcrafted Kolkata Heritage Couple Set",
          tagline: "Handcrafted Kolkata Couple Sets",
          description: "A coordinated traditional saree and men's Panjabi featuring Kolkata-inspired handcrafted artwork from Shantiniketan.",
          sizingNote: "Panjabi sizes: 40 and 42. Custom sizing available on enquiry.",
          imageUrl: CLOUDINARY_MEDIA.cpl002Model,
          imageAlt: "Handcrafted Kolkata Heritage Couple Set (SJ-CPL-002) showing coordinated saree and men's Bengali Panjabi with Shantiniketan heritage artwork at SUJOG Boutique",
          badge: "New Arrival",
          aspect: "portrait",
          width: 1122,
          height: 1402
        },
        {
          id: "SJ-TNT-001",
          productCode: "SJ-TNT-001",
          productType: "saree",
          title: "Red & Ivory Hand-Painted Dhonekhali Taant Saree",
          tagline: "Hand-Painted Dhonekhali Taant Sarees",
          description: "A traditional Dhonekhali Taant saree featuring handcrafted fabric painting from Shantiniketan, with red paisley motifs and an ivory colour palette.",
          imageUrl: CLOUDINARY_MEDIA.tnt001Model,
          imageAlt: "Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) modelled with Shantiniketan hand-painted red paisley motifs at SUJOG Boutique",
          badge: "New Arrival",
          aspect: "portrait",
          width: 1122,
          height: 1402,
          additionalImages: [
            {
              imageUrl: CLOUDINARY_MEDIA.tnt001FlatLay,
              viewType: "flatLay",
              alt: "Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) flat-lay view showing full ivory body, red border and paisley pallu artwork",
              width: 1122,
              height: 1402
            },
            {
              imageUrl: CLOUDINARY_MEDIA.tnt001Detail,
              viewType: "detail",
              alt: "Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) craftsmanship close-up of hand-painted red paisley motifs from Shantiniketan",
              width: 1122,
              height: 1402
            },
            {
              imageUrl: CLOUDINARY_MEDIA.tnt001Lifestyle,
              viewType: "lifestyle",
              alt: "Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) lifestyle drape view showing elegant traditional styling",
              width: 1122,
              height: 1402
            }
          ]
        },
        {
          id: "new-1",
          productCode: "SJ-SAR-023",
          productType: "saree",
          title: "Banarasi Linen Mint Navy Saree",
          tagline: "Mint & Navy Drape",
          description: "Fresh mint-toned Banarasi linen-style saree contrasted with a rich navy border for modern elegance.",
          imageUrl: CLOUDINARY_MEDIA.sar023BanarasiLinenMintNavy,
          imageAlt: "Banarasi Linen Mint Navy Saree (SJ-SAR-023) at SUJOG Boutique, New Delhi",
          badge: "Fresh Arrival"
        },
        {
          id: "new-2",
          productCode: "SJ-KUR-010",
          productType: "kurti",
          title: "Pure Cotton Crimson Batik-Style Set",
          tagline: "2-Piece Cotton Set",
          description: "Vibrant crimson pure cotton kurti pant set featuring batik-style patterning for easy everyday wear.",
          imageUrl: CLOUDINARY_MEDIA.kur010CrimsonBatik,
          imageAlt: "Pure Cotton Crimson Batik-Style Kurti Pant Set (SJ-KUR-010) at SUJOG Boutique, New Delhi",
          badge: "New Season"
        },
        {
          id: "new-3",
          productCode: "SJ-SAR-018",
          productType: "saree",
          title: "Jamdani Ivory Teal Saree",
          tagline: "Ivory & Teal Palette",
          description: "Refined ivory Jamdani-style saree highlighted with calm teal accents for daytime functions.",
          imageUrl: CLOUDINARY_MEDIA.sar018JamdaniIvoryTeal,
          imageAlt: "Jamdani Ivory Teal Saree (SJ-SAR-018) at SUJOG Boutique, New Delhi",
          badge: "Featured Edit"
        },
        {
          id: "new-4",
          productCode: "SJ-ADJ-005",
          productType: "jewellery",
          title: "Green AD Necklace Set — Styled Look",
          tagline: "Model View",
          description: "See how our sparkling emerald-tone AD fashion necklace set drapes gracefully with festive attire.",
          imageUrl: CLOUDINARY_MEDIA.adj005GreenNecklaceModel,
          imageAlt: "Green AD Necklace Set Model View (SJ-ADJ-005) at SUJOG Boutique, New Delhi",
          badge: "Trendy Ethnic"
        }
      ]
    }
  ]
};

/**
 * Returns the verified Google Maps Directions URL using the configured Place ID.
 */
export function getResolvedGoogleMapsDirectionsUrl(): string {
  const configuredDirections = siteConfig.googleMapsDirectionsUrl?.trim();
  const placeId = siteConfig.googlePlaceId?.trim();

  if (
    configuredDirections &&
    configuredDirections.startsWith('https://') &&
    configuredDirections.includes('destination_place_id=')
  ) {
    return configuredDirections;
  }

  if (placeId) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${siteConfig.officialName}, ${siteConfig.address.fullText}`
    )}&destination_place_id=${encodeURIComponent(placeId)}`;
  }

  return configuredDirections;
}

/**
 * Returns the verified Google Maps business listing URL when configured with HTTPS.
 */
export function getResolvedGoogleBusinessProfileUrl(): string | null {
  const raw = siteConfig.googleBusinessProfileUrl?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Returns the verified Google Customer Review URL when configured with HTTPS.
 */
export function getResolvedGoogleReviewUrl(): string | null {
  const raw = siteConfig.googleReviewUrl?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Returns a verified URL for reading existing Google customer reviews if separately configured.
 * Strictly rejects write-review URLs so visitors looking to read reviews are never routed to a review composer.
 */
export function getResolvedGoogleReviewsReadUrl(): string | null {
  const raw = siteConfig.googleReviewsReadUrl?.trim();
  if (!raw || raw.toLowerCase().includes('writereview')) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Returns true only when an exact verified Google Maps iframe embed URL is present
 * alongside a verified Google Place ID (preventing ambiguous general-locality embeds).
 */
export function hasVerifiedGoogleMapsEmbed(): boolean {
  const embed = siteConfig.googleMapsEmbedUrl?.trim();
  const placeId = siteConfig.googlePlaceId?.trim();
  return Boolean(embed && embed.startsWith('https://www.google.com/maps/embed') && placeId);
}

/**
 * Formats the central boutique address cleanly for one-tap clipboard copy.
 */
export function getFormattedCopyAddress(): string {
  return `${siteConfig.officialName}\n${siteConfig.address.multilineLines.join('\n')}, ${siteConfig.address.country}`;
}

