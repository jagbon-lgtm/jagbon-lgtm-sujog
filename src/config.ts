import { AppConfig } from './types';
import founderImg from './assets/images/sutapa-sanyal.png';
import logoImg from './assets/images/sujog-logo1.png';
import sareesImg from './assets/images/bengali_sarees_1784882983711.jpg';
import kurtisImg from './assets/images/everyday_kurtis_1784882997165.jpg';
import festiveImg from './assets/images/festive_clothing_1784883014507.jpg';
import jewelleryImg from './assets/images/jewellery_acc_1784883031343.jpg';
import storefrontImg from './assets/images/boutique_storefront_1784883058765.jpg';

/**
 * EDITABLE CONFIGURATION FILE FOR SUJOG BOUTIQUE WEBSITE
 * -----------------------------------------------------
 * Update any value in this file to modify store information, contact details,
 * Google Form embed link, opening hours, social profiles, or collection items.
 */
export const siteConfig: AppConfig = {
  brandName: "SUJOG",
  
  // Official SUJOG Logo
  logoUrl: logoImg,
  storefrontImageUrl: storefrontImg,

  // Bengali Tagline and English Tagline
  bengaliTagline: "এই সুযোগ ছাড়বেন না!",
  englishTagline: "An opportunity to discover something beautiful.",

  // Physical Store Address
  address: {
    street: "H3/92, Ground Floor",
    landmark: "Near Kali Mandir, Bengali Colony",
    locality: "Mahavir Enclave Part-1",
    cityPin: "New Delhi – 110045",
    fullText: "H3/92, Ground Floor, Bengali Colony, Near Kali Mandir, Mahavir Enclave Part-1, New Delhi – 110045"
  },

  // Google Maps Directions Link & Embed Link
  googleMapsDirectionsUrl: "https://maps.app.goo.gl/7x4CPv2CWgraP3tZ6",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.26284617415!2d77.0728!3d28.5919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b32d2038753%3A0xc33177892b1b6814!2sMahavir%20Enclave%20Part%201%2C%20New%20Delhi%2C%20Delhi%20110045!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",

  // Store Hours & Contact Details
  openingHours: "Tuesday to Sunday: 11:00 AM – 1:00 PM & 4:00 PM – 9:00 PM (Monday Closed)",
  phone: "(+91) 858.886.4841",
  phoneRaw: "+918588864841",
  whatsapp: "(+91) 858.886.4841",
  whatsappRaw: "918588864841",
  email: "info@sujog.in",
  formRecipientEmail: "jagbon@gmail.com",

  /**
   * GOOGLE_FORM_EMBED_URL
   * Replace this placeholder with your exact Google Form Embed URL when available.
   * Example: "https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform?embedded=true"
   */
  googleFormEmbedUrl: "GOOGLE_FORM_EMBED_URL",

  // Social Media Links
  socials: {
    instagram: "https://www.instagram.com/sujog_boutique/",
    facebook: "https://www.facebook.com/profile.php?id=61592055046217"
  },

  // Founder Information (Exact text as per requirements)
  founder: {
    name: "Sutapa Sanyal",
    photoUrl: founderImg,
    bioParagraphs: [
      "Sujog was founded by Sutapa Sanyal with a vision to create a warm and dependable shopping destination for women and families in the local community.",
      "Through Sujog, she aims to bring thoughtfully selected Bengali sarees, comfortable kurtis and matching accessories closer to customers while offering the personal attention that is often missing from large stores and online marketplaces.",
      "Her approach is simple: understand what each customer is looking for, help them explore suitable choices and make every visit to Sujog comfortable and enjoyable."
    ]
  },

  // Homepage "What We Offer" 4 Category Cards
  homepageCategories: [
    {
      title: "Bengali Sarees",
      description: "Explore traditional, contemporary, festive and daily-wear sarees selected for different occasions, preferences and budgets.",
      imageUrl: sareesImg,
      categoryRoute: "/collections#bengali-sarees"
    },
    {
      title: "Everyday Kurtis",
      description: "Comfortable and stylish North Indian kurtis suitable for work, casual outings and everyday wear.",
      imageUrl: kurtisImg,
      categoryRoute: "/collections#daily-wear-kurtis"
    },
    {
      title: "Festive Collections",
      description: "Special sarees, kurtis and coordinated styles for Durga Puja, weddings, celebrations and festive occasions.",
      imageUrl: festiveImg,
      categoryRoute: "/collections#festive-wear"
    },
    {
      title: "Jewellery and Accessories",
      description: "Artificial jewellery, matching ornaments and accessories selected to complement your sarees and kurtis.",
      imageUrl: jewelleryImg,
      categoryRoute: "/collections#artificial-jewellery"
    }
  ],

  // Full Collections Page Breakdown (6 Categories)
  collections: [
    {
      id: "bengali-sarees",
      title: "1. Bengali Sarees",
      description: "Discover a rich handpicked assortment of traditional Tant, intricate Jamdani, Baluchari weaves, soft Dhakai cottons, and elegant festive silks sourced with love.",
      items: [
        {
          id: "saree-1",
          title: "Authentic Tant Saree",
          tagline: "Lightweight Cotton Handloom",
          description: "Classic crisp Bengali cotton saree woven with fine border detailing for daily elegance.",
          imageUrl: sareesImg,
          badge: "Bengali Traditional"
        },
        {
          id: "saree-2",
          title: "Dhakai Jamdani Saree",
          tagline: "Fine Floral Motif Weave",
          description: "Intricate floral Jamdani work on sheer light fabric, ideal for morning rituals and family gatherings.",
          imageUrl: festiveImg,
          badge: "Handcrafted Motif"
        },
        {
          id: "saree-3",
          title: "Festive Silk Saree",
          tagline: "Lustrous Texture & Zari Border",
          description: "Vibrant festive silk saree with refined borders crafted for Pujas and special occasions.",
          imageUrl: sareesImg,
          badge: "Festive Classic"
        },
        {
          id: "saree-4",
          title: "Daily Comfort Cotton Saree",
          tagline: "Breathable All-Day Comfort",
          description: "Soft, breathable cotton saree in gentle pastel tones for effortless everyday grace.",
          imageUrl: kurtisImg,
          badge: "Everyday Wear"
        }
      ]
    },
    {
      id: "daily-wear-kurtis",
      title: "2. Daily-Wear Kurtis",
      description: "Thoughtfully cut North Indian kurtis designed for maximum breathability, easy maintenance, and stylish everyday wear at work or home.",
      items: [
        {
          id: "kurti-1",
          title: "Pure Cotton Straight Kurti",
          tagline: "Work & Casual Comfort",
          description: "Minimalist straight-fit cotton kurti with neat neck embroidery and side slits.",
          imageUrl: kurtisImg,
          badge: "Bestseller"
        },
        {
          id: "kurti-2",
          title: "Printed A-Line Kurti",
          tagline: "Easy Graceful Flare",
          description: "Flattering A-line silhouette featuring subtle floral prints and soft fabric.",
          imageUrl: kurtisImg,
          badge: "Casual Chic"
        },
        {
          id: "kurti-3",
          title: "Anarkali Daily Suit",
          tagline: "Flowing Comfort",
          description: "Lightweight Anarkali cut kurti offering relaxed elegance for home and neighborhood outings.",
          imageUrl: festiveImg,
          badge: "Comfort Fit"
        },
        {
          id: "kurti-4",
          title: "Embroidered Cotton Tunic",
          tagline: "Subtle Threadwork Details",
          description: "Elegant short and long cotton tunic kurtis paired easily with leggings or palazzos.",
          imageUrl: kurtisImg,
          badge: "Versatile"
        }
      ]
    },
    {
      id: "festive-wear",
      title: "3. Festive and Occasion Wear",
      description: "Celebrate Durga Puja, Diwali, weddings, and family get-togethers in traditional attire designed to make every festival memorable.",
      items: [
        {
          id: "festive-1",
          title: "Durga Puja Special Garad Saree",
          tagline: "Red & White Ceremonial Classic",
          description: "Iconic red-bordered Garad silk saree traditional to Bengali Puja rituals and celebrations.",
          imageUrl: festiveImg,
          badge: "Puja Collection"
        },
        {
          id: "festive-2",
          title: "Embellished Kurti & Dupatta Set",
          tagline: "Coordinated Festive Ensemble",
          description: "Richly detailed kurti set with matching woven dupatta for family functions.",
          imageUrl: festiveImg,
          badge: "Festive Set"
        },
        {
          id: "festive-3",
          title: "Handloom Tussar Silk Saree",
          tagline: "Natural Texture & Royal Gold",
          description: "Sophisticated Tussar saree featuring gold thread borders for reception and festive evenings.",
          imageUrl: sareesImg,
          badge: "Silk Heritage"
        },
        {
          id: "festive-4",
          title: "Celebration Anarkali Suit",
          tagline: "Festive Silhouette",
          description: "Gracefully draped festive Anarkali with subtle zari accents for celebratory moments.",
          imageUrl: festiveImg,
          badge: "Occasion Special"
        }
      ]
    },
    {
      id: "artificial-jewellery",
      title: "4. Artificial Jewellery",
      description: "Enhance your traditional and modern ethnic attire with handpicked antique gold jhumkas, chokers, necklaces, and temple-style jewellery.",
      items: [
        {
          id: "jewel-1",
          title: "Antique Gold Jhumka Earrings",
          tagline: "Traditional Temple Design",
          description: "Lightweight antique-finish jhumkas featuring delicate pearl drop accents.",
          imageUrl: jewelleryImg,
          badge: "Traditional"
        },
        {
          id: "jewel-2",
          title: "Kundans & Pearl Choker Set",
          tagline: "Matching Earrings Included",
          description: "Elegant neckpiece designed to complement festive sarees and heavy kurtis.",
          imageUrl: jewelleryImg,
          badge: "Statement Set"
        },
        {
          id: "jewel-3",
          title: "Matte Gold Temple Necklace",
          tagline: "Classic Craftsmanship",
          description: "Timeless motif necklace that pairs effortlessly with Bengali sarees.",
          imageUrl: jewelleryImg,
          badge: "Classic Gold Finish"
        },
        {
          id: "jewel-4",
          title: "Traditional Bangle Set",
          tagline: "Meenakari & Gold Accents",
          description: "Set of matching bangles in rich colors crafted to coordinate with ethnic outfits.",
          imageUrl: jewelleryImg,
          badge: "Matching Accent"
        }
      ]
    },
    {
      id: "matching-ornaments",
      title: "5. Matching Ornaments and Accessories",
      description: "Complete your ensemble with matching dupattas, bindi collections, handbag accessories, and ornament coordination.",
      items: [
        {
          id: "ornament-1",
          title: "Bengali Shakha Pola & Bindi Sets",
          tagline: "Traditional & Ceremonial",
          description: "Authentic matching red and white coral/shell ornament sets and velvet bindi packs.",
          imageUrl: jewelleryImg,
          badge: "Traditional Specialty"
        },
        {
          id: "ornament-2",
          title: "Handwoven Cotton Dupatta Collection",
          tagline: "Rich Contrasting Shades",
          description: "Soft handloom dupattas with tassel details to mix and match with plain kurtis.",
          imageUrl: kurtisImg,
          badge: "Mix & Match"
        },
        {
          id: "ornament-3",
          title: "Potli & Clutches for Festivals",
          tagline: "Embroidered Fabric Bags",
          description: "Charming traditional clutch bags for carrying essentials at festive occasions.",
          imageUrl: jewelleryImg,
          badge: "Handbag Accessory"
        },
        {
          id: "ornament-4",
          title: "Saree Pins & Hair Accessories",
          tagline: "Ornamental Brooches",
          description: "Delicate saree draping pins and floral hair accessories for festive hairstyling.",
          imageUrl: jewelleryImg,
          badge: "Essentials"
        }
      ]
    },
    {
      id: "new-arrivals",
      title: "6. New Arrivals",
      description: "Be the first to explore the freshest seasonal additions, newly curated saree weaves, and latest kurti patterns arriving at SUJOG.",
      items: [
        {
          id: "new-1",
          title: "Contemporary Linen Saree",
          tagline: "Modern Pastel Weave",
          description: "Soft breathable linen saree in subtle pastel hues for effortless summer elegance.",
          imageUrl: sareesImg,
          badge: "Fresh Arrival"
        },
        {
          id: "new-2",
          title: "Floral Printed Chanderi Kurti",
          tagline: "Lightweight Sheen",
          description: "Delicate Chanderi fabric kurti with soft metallic thread accent borders.",
          imageUrl: kurtisImg,
          badge: "New Season"
        },
        {
          id: "new-3",
          title: "Hand-painted Jamdani Saree",
          tagline: "Artisanal Bengali Edition",
          description: "Exclusive artisan-crafted Jamdani featuring hand-painted floral borders.",
          imageUrl: festiveImg,
          badge: "Limited Edition"
        },
        {
          id: "new-4",
          title: "Oxidized Silver Jewellery Set",
          tagline: "Modern Ethnic Fusion",
          description: "Chic oxidized silver choker and stud set ideal for daily and casual wear.",
          imageUrl: jewelleryImg,
          badge: "Trendy Ethnic"
        }
      ]
    }
  ]
};
