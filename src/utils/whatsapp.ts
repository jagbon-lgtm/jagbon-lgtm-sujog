import { siteConfig } from '../config';
import {
  AppLanguage,
  getLanguageFromPath,
  normalizeLanguageAwarePath,
} from '../i18n/routes';
import { SITE_URL } from '../seo/seoConfig';
import { ProductItem } from '../types';
import {
  ButtonPlacement,
  ConversionEnquiryType,
} from './conversionEvents';
import type { FestivalId } from '../data/festiveSarees';
import type { SareeColourId } from '../data/sareeJewelleryGuide';

export interface WhatsAppEnquiryContext {
  language?: AppLanguage;
  enquiryType?: ConversionEnquiryType;
  festivalId?: FestivalId;
  selectedColourId?: SareeColourId;
  productId?: string;
  productName?: string;
  productCode?: string;
  productType?: ProductItem['productType'];
  categoryId?: string;
  categoryName?: string;
  productUrl?: string;
  pagePath?: string;
  buttonPlacement?: ButtonPlacement;
  videoId?: string;
  videoTitle?: string;
  videoTopic?: string;
  watchUrl?: string;
  customMessage?: string;
}

const YOUTUBE_VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

export function isValidYouTubeVideoId(videoId?: string): boolean {
  return typeof videoId === 'string' && YOUTUBE_VIDEO_ID_REGEX.test(videoId.trim());
}

export function buildYouTubeWatchUrl(videoId: string): string {
  const cleanId = videoId.trim();
  if (!isValidYouTubeVideoId(cleanId)) {
    return siteConfig.socials.youtube;
  }
  return `https://www.youtube.com/watch?v=${cleanId}`;
}

export interface CategoryWhatsAppTemplate {
  buttonLabel: string;
  message: string;
  enquiryType: ConversionEnquiryType;
}

function resolveLang(lang?: AppLanguage, pagePath?: string): AppLanguage {
  if (lang === 'hi' || lang === 'bn' || lang === 'en') return lang;
  if (pagePath) return getLanguageFromPath(pagePath);
  return 'en';
}

/**
 * Returns the canonical WhatsApp international digits without spaces or '+' sign.
 */
export function getWhatsAppPhoneDigits(): string {
  return siteConfig.whatsappRaw.replace(/\D/g, '');
}

/**
 * Strips leading numeric prefixes such as "1. " from display category titles.
 */
export function cleanCategoryName(categoryName: string): string {
  return categoryName.replace(/^\d+\.\s*/, '').trim();
}

/**
 * Generates a deterministic, URL-safe product anchor ID from a verified product title.
 * Prefixed with `product-` so it never collides with section/category IDs.
 */
export function getProductAnchorId(productTitle: string): string {
  const slug = productTitle
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `product-${slug}`;
}

/**
 * Generates the canonical stable product deep-link URL on the collections page.
 */
export function getProductAnchorUrl(
  productTitle: string,
  lang: AppLanguage = 'en'
): string {
  const prefix = lang === 'hi' ? '/hi' : lang === 'bn' ? '/bn' : '';
  return `${SITE_URL}${prefix}/collections#${getProductAnchorId(productTitle)}`;
}

const CATEGORY_TEMPLATES_BY_LANG: Record<
  AppLanguage,
  Record<string, CategoryWhatsAppTemplate>
> = {
  en: {
    'traditional-indian-sarees': {
      buttonLabel: 'Ask Available Sarees',
      message:
        'Hello Sutapa, I saw your saree collection on the SUJOG website. Could you please share some available designs and colours with prices?',
      enquiryType: 'category_enquiry',
    },
    traditional_indian_sarees: {
      buttonLabel: 'Ask Available Sarees',
      message:
        'Hello Sutapa, I saw your saree collection on the SUJOG website. Could you please share some available designs and colours with prices?',
      enquiryType: 'category_enquiry',
    },
    'bengali-sarees': {
      buttonLabel: 'Get Bengali Sarees on WhatsApp',
      message:
        'Hello Sutapa, I saw your Bengali sarees on the SUJOG website. Could you share the designs and colours available right now with prices?',
      enquiryType: 'product_availability',
    },
    'daily-wear-kurtis': {
      buttonLabel: 'Check Designs & Sizes',
      message:
        'Hello Sutapa, I saw your kurti collection on the SUJOG website. Could you please share available designs, sizes and prices?',
      enquiryType: 'category_enquiry',
    },
    'cotton-kurtis': {
      buttonLabel: 'Get Cotton Kurti Photos',
      message:
        'Hello Sutapa, I am looking for comfortable cotton kurtis from SUJOG. Could you please share available designs, sizes and prices?',
      enquiryType: 'product_availability',
    },
    'festive-wear': {
      buttonLabel: 'Ask Festive Wear',
      message:
        'Hello Sutapa, I am looking for something nice for an upcoming celebration. Could you please share a few festive outfits with prices?',
      enquiryType: 'category_enquiry',
    },
    'artificial-jewellery': {
      buttonLabel: 'Ask Fashion Jewellery',
      message:
        'Hello Sutapa, I explored the Fashion Jewellery collection (Trendy AD, Gold-Plated & Oxidized) on the SUJOG website. Could you please share photos of available designs and prices?',
      enquiryType: 'category_enquiry',
    },
    'matching-ornaments': {
      buttonLabel: 'Find Matching Pieces',
      message:
        'Hello Sutapa, I need help picking matching jewellery and accessories for an outfit. Could you share a few options?',
      enquiryType: 'styling',
    },
    'new-arrivals': {
      buttonLabel: 'Get Fresh Arrivals',
      message:
        'Hello Sutapa, could you please share photos and prices of what is new at SUJOG Boutique right now?',
      enquiryType: 'new_arrivals',
    },
  },
  hi: {
    'traditional-indian-sarees': {
      buttonLabel: 'WhatsApp पर तस्वीरें मंगवाएं',
      message:
        'नमस्ते सुतपा जी, मैंने आपकी वेबसाइट पर साड़ियों का कलेक्शन देखा। क्या आप अभी उपलब्ध डिज़ाइन और रंगों की तस्वीरें व कीमतें भेज सकती हैं?',
      enquiryType: 'category_enquiry',
    },
    traditional_indian_sarees: {
      buttonLabel: 'WhatsApp पर तस्वीरें मंगवाएं',
      message:
        'नमस्ते सुतपा जी, मैंने आपकी वेबसाइट पर साड़ियों का कलेक्शन देखा। क्या आप अभी उपलब्ध डिज़ाइन और रंगों की तस्वीरें व कीमतें भेज सकती हैं?',
      enquiryType: 'category_enquiry',
    },
    'bengali-sarees': {
      buttonLabel: 'बंगाली साड़ियाँ देखें',
      message:
        'नमस्ते सुतपा जी, मैंने सुयोग वेबसाइट पर बंगाली साड़ियाँ देखीं। अभी कौन-से रंग और डिज़ाइन मिल जाएंगे, कृपया तस्वीरें और कीमतें बता दें।',
      enquiryType: 'product_availability',
    },
    'daily-wear-kurtis': {
      buttonLabel: 'डिज़ाइन और साइज़ पूछें',
      message:
        'नमस्ते सुतपा जी, मैंने सुयोग वेबसाइट पर कुर्तियों का कलेक्शन देखा। कृपया उपलब्ध डिज़ाइन, साइज़ और कीमतें भेज दें।',
      enquiryType: 'category_enquiry',
    },
    'cotton-kurtis': {
      buttonLabel: 'सूती कुर्तियाँ देखें',
      message:
        'नमस्ते सुतपा जी, मुझे आरामदायक सूती कुर्तियाँ लेनी हैं। अभी कौन-से डिज़ाइन और साइज़ मिल जाएंगे, कृपया तस्वीरें और कीमतें भेज दें।',
      enquiryType: 'product_availability',
    },
    'festive-wear': {
      buttonLabel: 'त्योहार कलेक्शन देखें',
      message:
        'नमस्ते सुतपा जी, आने वाले फ़ंक्शन के लिए मुझे साड़ी या फ़ेस्टिव सूट देखना है। कृपया कुछ डिज़ाइन और कीमतें भेज दें।',
      enquiryType: 'category_enquiry',
    },
    'artificial-jewellery': {
      buttonLabel: 'फ़ैशन ज्वेलरी पूछें',
      message:
        'नमस्ते सुतपा जी, मैंने वेबसाइट पर आपका फ़ैशन ज्वेलरी कलेक्शन (ट्रेंडी एडी, गोल्ड-प्लेटेड और ऑक्सिडाइज़्ड) देखा। कृपया अभी उपलब्ध डिज़ाइन की तस्वीरें और कीमतें भेज दें।',
      enquiryType: 'category_enquiry',
    },
    'matching-ornaments': {
      buttonLabel: 'मैचिंग ज्वेलरी पूछें',
      message:
        'नमस्ते सुतपा जी, मुझे अपनी साड़ी या कुर्ती के साथ मैचिंग ज्वेलरी चुननी है। क्या आप कुछ विकल्प दिखा सकती हैं?',
      enquiryType: 'styling',
    },
    'new-arrivals': {
      buttonLabel: 'नए डिज़ाइन देखें',
      message:
        'नमस्ते सुतपा जी, सुयोग बुटीक में अभी जो नए डिज़ाइन आए हैं, उनकी तस्वीरें और कीमतें भेज दें।',
      enquiryType: 'new_arrivals',
    },
  },
  bn: {
    'traditional-indian-sarees': {
      buttonLabel: 'WhatsApp-এ ছবি চেয়ে নিন',
      message:
        'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে শাড়ির কালেকশন দেখলাম। বর্তমানে কী কী ডিজাইন ও রঙ আছে, ছবি এবং দাম পাঠাবেন?',
      enquiryType: 'category_enquiry',
    },
    traditional_indian_sarees: {
      buttonLabel: 'WhatsApp-এ ছবি চেয়ে নিন',
      message:
        'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে শাড়ির কালেকশন দেখলাম। বর্তমানে কী কী ডিজাইন ও রঙ আছে, ছবি এবং দাম পাঠাবেন?',
      enquiryType: 'category_enquiry',
    },
    'bengali-sarees': {
      buttonLabel: 'বাংলার শাড়ি দেখুন',
      message:
        'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে বাংলার শাড়ির কালেকশন দেখলাম। এখন কী কী ডিজাইন ও রঙ আছে, ছবি আর দাম একটু পাঠাবেন?',
      enquiryType: 'product_availability',
    },
    'daily-wear-kurtis': {
      buttonLabel: 'ডিজাইন ও সাইজ জানুন',
      message:
        'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে কুর্তির কালেকশন দেখলাম। এখন কী কী ডিজাইন ও সাইজ পাওয়া যাচ্ছে, ছবি আর দাম পাঠাবেন?',
      enquiryType: 'category_enquiry',
    },
    'cotton-kurtis': {
      buttonLabel: 'সুতির কুর্তি দেখুন',
      message:
        'নমস্কার সুতপাদি, আমি রোজ পরার জন্য আরামদায়ক সুতির কুর্তি খুঁজছি। এখন কী কী ডিজাইন ও সাইজ আছে, ছবি এবং দাম পাঠাবেন?',
      enquiryType: 'product_availability',
    },
    'festive-wear': {
      buttonLabel: 'উৎসবের সম্ভার দেখুন',
      message:
        'নমস্কার সুতপাদি, সামনে একটা অনুষ্ঠানের জন্য শাড়ি বা উৎসবের পোশাক খুঁজছি। এখন কী কী ভালো ডিজাইন আছে, ছবি আর দাম পাঠাবেন?',
      enquiryType: 'category_enquiry',
    },
    'artificial-jewellery': {
      buttonLabel: 'ফ্যাশন জুয়েলারি জানুন',
      message:
        'নমস্কার সুতপাদি, ওয়েবসাইটে আপনাদের ফ্যাশন জুয়েলারি কালেকশন (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) দেখলাম। এখন কী কী ডিজাইন আছে, ছবি আর দাম পাঠাবেন?',
      enquiryType: 'category_enquiry',
    },
    'matching-ornaments': {
      buttonLabel: 'ম্যাচিং গয়না বাছুন',
      message:
        'নমস্কার সুতপাদি, আমার শাড়ি বা কুর্তির সাথে মানানসই গয়না খুঁজছি। কিছু ম্যাচিং ডিজাইন দেখাবেন?',
      enquiryType: 'styling',
    },
    'new-arrivals': {
      buttonLabel: 'নতুন ডিজাইন দেখুন',
      message:
        'নমস্কার সুতপাদি, সুযোগ বুটিকে এখন নতুন কী কী শাড়ি, কুর্তি আর গয়না এসেছে, ছবি আর দাম পাঠাবেন?',
      enquiryType: 'new_arrivals',
    },
  },
};

export function getCategoryWhatsAppTemplate(
  categoryId: string,
  categoryTitle?: string,
  language: AppLanguage = 'en'
): CategoryWhatsAppTemplate {
  const map = CATEGORY_TEMPLATES_BY_LANG[language] || CATEGORY_TEMPLATES_BY_LANG.en;
  const preset = map[categoryId];
  if (preset) return preset;

  const cleanName = cleanCategoryName(categoryTitle || 'SUJOG Boutique');
  if (language === 'hi') {
    return {
      buttonLabel: `${cleanName} देखें`,
      message: `नमस्ते सुतपा जी, मुझे आपका ${cleanName} कलेक्शन देखना है। कृपया उपलब्ध डिज़ाइन और कीमतें भेज दें।`,
      enquiryType: 'category_enquiry',
    };
  }
  if (language === 'bn') {
    return {
      buttonLabel: `${cleanName} দেখুন`,
      message: `নমস্কার সুতপাদি, আপনাদের ${cleanName} কালেকশন দেখতে চাই। এখন কী কী ডিজাইন আছে, ছবি আর দাম পাঠাবেন?`,
      enquiryType: 'category_enquiry',
    };
  }
  return {
    buttonLabel: `Ask ${cleanName}`,
    message: `Hello Sutapa, I am interested in your ${cleanName} collection. Could you please share available designs and prices?`,
    enquiryType: 'category_enquiry',
  };
}

function inferProductKind(
  product: Pick<ProductItem, 'title' | 'productType'>,
  categoryId?: string
): 'saree' | 'kurti' | 'jewellery' {
  if (product.productType === 'saree') return 'saree';
  if (product.productType === 'kurti') return 'kurti';
  if (product.productType === 'jewellery' || product.productType === 'ornament') {
    return 'jewellery';
  }

  const lowerTitle = product.title.toLowerCase();
  if (
    categoryId === 'artificial-jewellery' ||
    categoryId === 'matching-ornaments' ||
    lowerTitle.includes('jhumka') ||
    lowerTitle.includes('choker') ||
    lowerTitle.includes('necklace') ||
    lowerTitle.includes('bangle') ||
    lowerTitle.includes('jewellery') ||
    lowerTitle.includes('shakha') ||
    lowerTitle.includes('potli') ||
    lowerTitle.includes('pin') ||
    lowerTitle.includes('accessories') ||
    lowerTitle.includes('dupatta')
  ) {
    return 'jewellery';
  }
  if (
    lowerTitle.includes('kurti') ||
    lowerTitle.includes('suit') ||
    lowerTitle.includes('tunic')
  ) {
    return 'kurti';
  }
  if (lowerTitle.includes('saree')) return 'saree';

  return 'saree';
}

export function buildNewArrivalEnquiryMessage(params: {
  productName: string;
  productCode: string;
  isCoupleSet?: boolean;
  language?: AppLanguage;
}): string {
  const lang = resolveLang(params.language);
  const { productName, productCode, isCoupleSet } = params;

  if (lang === 'hi') {
    const sizeNote = isCoupleSet
      ? ' कृपया पंजाबी साइज़ (40 या 42) और कस्टम साइज़िंग के बारे में भी जानकारी दें।'
      : '';
    return `नमस्ते SUJOG, मुझे ${productName} (${productCode}) में रुचि है। कृपया इसकी उपलब्धता, कीमत और अन्य जानकारी साझा करें।${sizeNote}`;
  }

  if (lang === 'bn') {
    const sizeNote = isCoupleSet
      ? ' অনুগ্রহ করে পাঞ্জাবির সাইজ (40 বা 42) এবং কাস্টম সাইজিং সম্পর্কেও জানাবেন।'
      : '';
    return `নমস্কার SUJOG, আমি ${productName} (${productCode})-এ আগ্রহী। অনুগ্রহ করে এটির উপলব্ধতা, দাম এবং আরও তথ্য জানাবেন।${sizeNote}`;
  }

  const sizeNote = isCoupleSet
    ? ' Please also share details for Panjabi sizes 40 and 42 or custom sizing.'
    : '';
  return `Hello SUJOG, I am interested in ${productName} (${productCode}). Please share its availability, price and further details.${sizeNote}`;
}

export function buildProductEnquiryMessage(
  product: ProductItem,
  categoryId?: string,
  language: AppLanguage = 'en',
  displayTitle?: string
): string {
  if (
    product.productCode &&
    /^SJ-(SHW|CPL|TNT)-\d{3}$/.test(product.productCode)
  ) {
    return buildNewArrivalEnquiryMessage({
      productName: displayTitle || product.title,
      productCode: product.productCode,
      isCoupleSet: product.productType === 'couple_set' || product.productCode.startsWith('SJ-CPL-'),
      language,
    });
  }

  const kind = inferProductKind(product, categoryId);

  // Dedicated Phase 11G.5 format for Matching Accessories & The Bangle Collection
  if (
    categoryId === 'matching-ornaments' &&
    product.productCode &&
    product.imageUrl
  ) {
    const shownTitle = displayTitle || product.title;
    const isBangleItem =
      product.productCode === 'SJ-ACC-005' ||
      product.productCode === 'SJ-ACC-006' ||
      product.productCode === 'SJ-ACC-007';

    if (language === 'hi') {
      const askLine = isBangleItem
        ? 'क्या आप कृपया उपलब्ध साइज़, डिज़ाइन, वास्तविक तस्वीरें और कीमतें साझा कर सकती हैं?'
        : product.productCode === 'SJ-ACC-001'
          ? 'क्या आप कृपया उपलब्ध साइज़, बिंदी पैक, वास्तविक तस्वीरें और कीमतें साझा कर सकती हैं?'
          : product.productCode === 'SJ-ACC-002'
            ? 'क्या आप कृपया उपलब्ध रंग, वास्तविक तस्वीरें और कीमतें साझा कर सकती हैं?'
            : product.productCode === 'SJ-ACC-003'
              ? 'क्या आप कृपया उपलब्ध डिज़ाइन, रंग, वास्तविक तस्वीरें और कीमतें साझा कर सकती हैं?'
              : 'क्या आप कृपया उपलब्ध स्टाइल, सेट, वास्तविक तस्वीरें और कीमतें साझा कर सकती हैं?';
      return `नमस्ते SUJOG Boutique,\n\nमुझे ${shownTitle} (${product.productCode}) में रुचि है।\n\n${askLine}\n\n${product.imageUrl}`;
    }

    if (language === 'bn') {
      const askLine = isBangleItem
        ? 'অনুগ্রহ করে উপলব্ধ সাইজ, ডিজাইন, আসল ছবি ও দাম জানাতে পারবেন?'
        : product.productCode === 'SJ-ACC-001'
          ? 'অনুগ্রহ করে উপলব্ধ সাইজ, টিপের সেট, আসল ছবি ও দাম জানাতে পারবেন?'
          : product.productCode === 'SJ-ACC-002'
            ? 'অনুগ্রহ করে উপলব্ধ রঙ, আসল ছবি ও দাম জানাতে পারবেন?'
            : product.productCode === 'SJ-ACC-003'
              ? 'অনুগ্রহ করে উপলব্ধ ডিজাইন, রঙ, আসল ছবি ও দাম জানাতে পারবেন?'
              : 'অনুগ্রহ করে উপলব্ধ স্টাইল, সেট, আসল ছবি ও দাম জানাতে পারবেন?';
      return `নমস্কার SUJOG Boutique,\n\nআমি ${shownTitle} (${product.productCode})-এ আগ্রহী।\n\n${askLine}\n\n${product.imageUrl}`;
    }

    const askLine = isBangleItem
      ? 'Could you please share available sizes, designs, actual photographs and prices?'
      : product.productCode === 'SJ-ACC-001'
        ? 'Could you please share available sizes, bindi pairings, actual photographs and prices?'
        : product.productCode === 'SJ-ACC-002'
          ? 'Could you please share available colours, actual photographs and prices?'
          : product.productCode === 'SJ-ACC-003'
            ? 'Could you please share available designs, colours, actual photographs and prices?'
            : 'Could you please share available styles, sets, actual photographs and prices?';
    const article = isBangleItem ? 'the ' : '';
    return `Hello SUJOG Boutique,\n\nI am interested in ${article}${shownTitle} (${product.productCode}).\n\n${askLine}\n\n${product.imageUrl}`;
  }

  const codeSuffix = product.productCode ? ` (Code: ${product.productCode})` : '';
  const productUrl = getProductAnchorUrl(product.title, language);
  const shownTitle = displayTitle || product.title;

  let body: string;
  if (language === 'hi') {
    if (kind === 'kurti') {
      body = `नमस्ते सुतपा जी, मुझे आपकी वेबसाइट पर "${shownTitle}"${codeSuffix} पसंद आई। क्या इसमें उपलब्ध साइज़, रंग, कीमत और एक छोटा वीडियो भेज सकती हैं?`;
    } else if (kind === 'jewellery') {
      body = `नमस्ते सुतपा जी, मुझे आपकी वेबसाइट पर "${shownTitle}"${codeSuffix} पसंद आई। क्या इस तरह के उपलब्ध डिज़ाइन और कीमत भेज सकती हैं?`;
    } else {
      body = `नमस्ते सुतपा जी, मुझे आपकी वेबसाइट पर "${shownTitle}"${codeSuffix} पसंद आई। क्या इसके उपलब्ध रंग, कीमत और एक छोटा वीडियो भेज सकती हैं?`;
    }
  } else if (language === 'bn') {
    if (kind === 'kurti') {
      body = `নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে "${shownTitle}"${codeSuffix} খুব ভালো লাগল। এটা এখন কোন সাইজ ও রঙে আছে, দাম কত—ছবি বা ছোট ভিডিও পাঠাবেন?`;
    } else if (kind === 'jewellery') {
      body = `নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে "${shownTitle}"${codeSuffix} আমার পছন্দ হয়েছে। এই ধরনের কী কী ডিজাইন এখন আছে ও দাম কত পাঠাবেন?`;
    } else {
      body = `নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে "${shownTitle}"${codeSuffix} খুব ভালো লাগল। এটা এখন কোন রঙে আছে, দাম কত—একটু ছবি বা ছোট ভিডিও পাঠাবেন?`;
    }
  } else if (kind === 'kurti') {
    body = `Hello Sutapa, I liked the ${shownTitle}${codeSuffix} on your website. Could you please share available sizes, colours, price and a short video?`;
  } else if (kind === 'jewellery') {
    body = `Hello Sutapa, I liked the ${shownTitle}${codeSuffix} on your website. Could you please share similar available pieces, prices and a short video?`;
  } else {
    body = `Hello Sutapa, I liked the ${shownTitle}${codeSuffix} on your website. Could you please share available colours, price and a short video?`;
  }

  return `${body}\n${productUrl}`;
}

function normalizeVideoTitleForMessage(rawTitle?: string): string {
  if (!rawTitle) return '';
  const singleLine = rawTitle.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (singleLine.length <= 140) return singleLine;
  return `${singleLine.slice(0, 137).trimEnd()}…`;
}

function resolveSafeWatchUrl(params?: {
  watchUrl?: string;
  videoId?: string;
}): string {
  if (params?.videoId && isValidYouTubeVideoId(params.videoId)) {
    return buildYouTubeWatchUrl(params.videoId);
  }
  if (params?.watchUrl) {
    try {
      const parsed = new URL(params.watchUrl);
      if (
        parsed.protocol === 'https:' &&
        (parsed.hostname === 'www.youtube.com' ||
          parsed.hostname === 'youtube.com' ||
          parsed.hostname === 'youtu.be')
      ) {
        return parsed.toString();
      }
    } catch {
      // Fallback below
    }
  }
  return siteConfig.socials.youtube;
}

export function buildUniqueCollectionEnquiryMessage(params?: {
  videoId?: string;
  videoTitle?: string;
  watchUrl?: string;
  language?: AppLanguage;
}): string {
  const lang = resolveLang(params?.language);
  const safeTitle = normalizeVideoTitleForMessage(params?.videoTitle);
  const safeWatchUrl = resolveSafeWatchUrl({
    watchUrl: params?.watchUrl,
    videoId: params?.videoId,
  });

  if (lang === 'hi') {
    if (safeTitle) {
      return `नमस्ते सुतपा जी, मैंने सुयोग वेबसाइट पर आपका वीडियो "${safeTitle}" देखा।\n\nक्या यह डिज़ाइन अभी उपलब्ध है? कृपया इसकी कीमत और रंग बताएं, या मिलते-जुलते डिज़ाइन दिखा दें।\n\n${safeWatchUrl}`;
    }
    return `नमस्ते सुतपा जी, मैंने आपकी वेबसाइट पर SUJOG Unique Collection का वीडियो देखा।\n\nक्या यह डिज़ाइन अभी मिल जाएगा? कृपया कीमत और उपलब्ध रंग बताएं, या मिलते-जुलते डिज़ाइन भेज दें।\n\n${safeWatchUrl}`;
  }

  if (lang === 'bn') {
    if (safeTitle) {
      return `নমস্কার সুতপাদি, সুযোগের ওয়েবসাইটে আপনার "${safeTitle}" ভিডিওটা দেখলাম।\n\nএই ডিজাইনটা কি এখন আছে? দাম ও কী কী রঙ আছে জানাবেন, আর না থাকলে কাছাকাছি ডিজাইন পাঠাবেন?\n\n${safeWatchUrl}`;
    }
    return `নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে SUJOG Unique Collection-এর ভিডিও দেখলাম।\n\nএই ডিজাইনটা কি এখন পাওয়া যাবে? দাম ও রঙ জানাবেন বা কাছাকাছি ডিজাইন দেখাবেন?\n\n${safeWatchUrl}`;
  }

  if (safeTitle) {
    return `Hello Sutapa, I watched your video "${safeTitle}" on the SUJOG website.\n\nIs this design available right now? Could you share the price and available colours, or similar pieces if it is sold out?\n\n${safeWatchUrl}`;
  }
  return `Hello Sutapa, I watched a video from SUJOG Unique Collection on your website.\n\nIs this design available right now? Could you share the price and colours, or similar pieces?\n\n${safeWatchUrl}`;
}

export function buildStyleWithSutapaEnquiryMessage(params?: {
  videoId?: string;
  videoTitle?: string;
  watchUrl?: string;
  language?: AppLanguage;
}): string {
  const lang = resolveLang(params?.language);
  const safeTitle = normalizeVideoTitleForMessage(params?.videoTitle);
  const safeWatchUrl = resolveSafeWatchUrl({
    watchUrl: params?.watchUrl,
    videoId: params?.videoId,
  });

  if (lang === 'hi') {
    if (safeTitle) {
      return `नमस्ते सुतपा जी, मैंने आपका वीडियो "${safeTitle}" देखा। मुझे अपनी पसंद के हिसाब से आपसे स्टाइलिंग सलाह लेनी थी।\n\n${safeWatchUrl}`;
    }
    return `नमस्ते सुतपा जी, मैंने आपका Style with Sutapa वीडियो देखा। मुझे आपसे स्टाइलिंग सलाह चाहिए।\n\n${safeWatchUrl}`;
  }

  if (lang === 'bn') {
    if (safeTitle) {
      return `নমস্কার সুতপাদি, আপনার "${safeTitle}" ভিডিওটা দেখলাম। আমার জন্য একটু সাজের পরামর্শ দেবেন?\n\n${safeWatchUrl}`;
    }
    return `নমস্কার সুতপাদি, আপনার Style with Sutapa ভিডিওটা দেখলাম। আপনার কাছ থেকে একটু সাজের পরামর্শ নিতে চাই।\n\n${safeWatchUrl}`;
  }

  if (safeTitle) {
    return `Hello Sutapa, I watched your video "${safeTitle}" and would love your styling advice and recommendations.\n\n${safeWatchUrl}`;
  }
  return `Hello Sutapa, I watched your Style with Sutapa video and would love your styling advice.\n\n${safeWatchUrl}`;
}

export function buildYouTubeVideoEnquiryMessage(params?: {
  videoId?: string;
  videoTitle?: string;
  videoTopic?: string;
  watchUrl?: string;
  playlistType?: 'style_with_sutapa' | 'unique_collection';
  language?: AppLanguage;
}): string {
  if (params?.playlistType === 'unique_collection') {
    return buildUniqueCollectionEnquiryMessage({
      videoId: params.videoId,
      videoTitle: params.videoTitle || params.videoTopic,
      watchUrl: params.watchUrl,
      language: params.language,
    });
  }
  return buildStyleWithSutapaEnquiryMessage({
    videoId: params?.videoId,
    videoTitle: params?.videoTitle || params?.videoTopic,
    watchUrl: params?.watchUrl,
    language: params?.language,
  });
}

export function buildBudgetEnquiryMessage(params: {
  categoryLabel: string;
  budgetLabel: string;
  language?: AppLanguage;
}): string {
  const lang = resolveLang(params.language);
  if (lang === 'hi') {
    return `नमस्ते सुतपा जी, मुझे ${params.budgetLabel} के बजट में ${params.categoryLabel} देखनी है। कृपया कुछ अच्छे डिज़ाइन और कीमतें भेज दें।`;
  }
  if (lang === 'bn') {
    return `নমস্কার সুতপাদি, আমি ${params.budgetLabel} বাজেটের মধ্যে ${params.categoryLabel} খুঁজছি। কী কী ডিজাইন আছে ছবি আর দাম পাঠাবেন?`;
  }
  return `Hello Sutapa, I am looking for ${params.categoryLabel.toLowerCase()} within ${params.budgetLabel.replace(/^Under\s+/i, '')}. Could you share a few available options with prices?`;
}

export function buildOccasionEnquiryMessage(params: {
  occasionName: string;
  garmentHint?: string;
  language?: AppLanguage;
}): string {
  const lang = resolveLang(params.language);
  if (lang === 'hi') {
    const garment = params.garmentHint || 'एक अच्छा आउटफिट';
    return `नमस्ते सुतपा जी, मुझे ${params.occasionName} के लिए ${garment} देखना है। क्या आप कुछ सही रंग और डिज़ाइन सुझा सकती हैं?`;
  }
  if (lang === 'bn') {
    const garment = params.garmentHint || 'একটি পোশাক';
    return `নমস্কার সুতপাদি, আমি ${params.occasionName}-এর জন্য ${garment} খুঁজছি। মানানসই কিছু রঙ ও ডিজাইন দেখাবেন?`;
  }
  const garment = params.garmentHint || 'an outfit';
  return `Hello Sutapa, I am looking for ${garment} for ${params.occasionName}. Could you please suggest a few suitable colours and designs?`;
}

export function buildGalleryDesignEnquiryMessage(params: {
  routePath: string;
  photoId: string;
  language?: AppLanguage;
  productName?: string;
  referenceCode?: string;
  imageUrl?: string;
  productType?: 'saree' | 'kurti' | 'jewellery';
  isConcept?: boolean;
  useAdTemplate?: boolean;
}): string {
  const normalizedPath = normalizeLanguageAwarePath(params.routePath);
  const lang = resolveLang(params.language, normalizedPath);
  const cleanPhotoId = params.photoId.replace(/^#/, '');

  if (params.productName && params.referenceCode && params.isConcept) {
    if (lang === 'hi') {
      return `नमस्ते SUJOG, मुझे यह काल्पनिक डिज़ाइन, रेफ़रेंस ${params.referenceCode} पसंद आया। क्या आपके पास मिलती-जुलती ज्वेलरी उपलब्ध है? कृपया असली उत्पाद फ़ोटो और कीमतें साझा करें।`;
    }
    if (lang === 'bn') {
      return `নমস্কার SUJOG, আমার এই ধারণাগত ডিজাইনটি, রেফারেন্স ${params.referenceCode} পছন্দ হয়েছে। আপনার কাছে কি এই ধরনের গয়না উপলব্ধ আছে? অনুগ্রহ করে আসল পণ্যের ছবি ও দাম জানাবেন।`;
    }
    return `Hello SUJOG, I like this illustrative design, Reference ${params.referenceCode}. Do you have similar jewellery available? Please share actual product photographs and prices.`;
  }

  if (
    params.productName &&
    params.referenceCode &&
    params.imageUrl &&
    params.useAdTemplate
  ) {
    if (lang === 'hi') {
      return `नमस्ते SUJOG, मुझे ${params.productName}, रेफ़रेंस ${params.referenceCode} में रुचि है। कृपया वर्तमान उपलब्धता, असली उत्पाद फ़ोटो, उपलब्ध रंग और कीमतें साझा करें?\n\n${params.imageUrl}`;
    }
    if (lang === 'bn') {
      return `নমস্কার SUJOG, আমি ${params.productName}, রেফারেন্স ${params.referenceCode}-এ আগ্রহী। অনুগ্রহ করে বর্তমান উপলব্ধতা, আসল পণ্যের ছবি, উপলব্ধ রঙ ও দাম জানাতে পারবেন?\n\n${params.imageUrl}`;
    }
    return `Hello SUJOG, I am interested in ${params.productName}, Reference ${params.referenceCode}. Could you please share current availability, actual product photographs, available colours and prices?\n\n${params.imageUrl}`;
  }

  if (params.productName && params.referenceCode && params.imageUrl) {
    if (params.productType === 'kurti') {
      if (lang === 'hi') {
        return `नमस्ते सुयोग बुटीक,\nमुझे ${params.productName} (${params.referenceCode}) पसंद आया।\n\nक्या आप इसमें उपलब्ध साइज़, कीमत, रंग और मिलते-जुलते डिज़ाइन बता सकती हैं?\n\n${params.imageUrl}`;
      }
      if (lang === 'bn') {
        return `নমস্কার সুযোগ বুটিক,\nআমার ${params.productName} (${params.referenceCode}) খুব ভালো লেগেছে।\n\nএটার উপলব্ধ সাইজ, দাম, রঙ এবং কাছাকাছি ডিজাইন একটু জানাবেন?\n\n${params.imageUrl}`;
      }
      return `Hello SUJOG Boutique,\nI am interested in the ${params.productName} (${params.referenceCode}).\n\nCould you please share the available sizes, price, colours and similar designs?\n\n${params.imageUrl}`;
    }
    if (params.productType === 'jewellery') {
      if (lang === 'hi') {
        return `नमस्ते सुयोग,\nमुझे ${params.productName} (${params.referenceCode}) पसंद आया।\n\nक्या आप इसकी उपलब्धता, असली उत्पाद फ़ोटो और कीमत साझा कर सकती हैं?\n\n${params.imageUrl}`;
      }
      if (lang === 'bn') {
        return `নমস্কার সুযোগ,\nআমার ${params.productName} (${params.referenceCode}) খুব ভালো লেগেছে।\n\nএটার উপলব্ধতা, আসল পণ্যের ছবি এবং দাম একটু জানাবেন?\n\n${params.imageUrl}`;
      }
      return `Hello SUJOG, I am interested in the ${params.productName} (${params.referenceCode}). Could you please share its availability, actual product photographs and price?\n\n${params.imageUrl}`;
    }
    if (lang === 'hi') {
      return `नमस्ते सुयोग बुटीक,\nमुझे ${params.productName} (${params.referenceCode}) पसंद आई।\nक्या आप इसकी उपलब्धता, कीमत और मिलते-जुलते डिज़ाइन बता सकती हैं?\n\n${params.imageUrl}`;
    }
    if (lang === 'bn') {
      return `নমস্কার সুযোগ বুটিক,\nআমার ${params.productName} (${params.referenceCode}) খুব ভালো লেগেছে।\nএটার উপলব্ধতা, দাম এবং কাছাকাছি ডিজাইন একটু জানাবেন?\n\n${params.imageUrl}`;
    }
    return `Hello SUJOG Boutique,\nI am interested in the ${params.productName} (${params.referenceCode}).\nCould you please share its availability, price and similar designs?\n\n${params.imageUrl}`;
  }

  const directUrl = `${SITE_URL}${normalizedPath}#${cleanPhotoId}`;

  if (lang === 'hi') {
    return `नमस्ते सुतपा जी, मुझे आपकी वेबसाइट पर यह डिज़ाइन पसंद आया। क्या यह अभी उपलब्ध है?\n\nअगर यह उपलब्ध न हो, तो कृपया इसी तरह के दूसरे डिज़ाइन कीमत के साथ भेज दें।\n\n${directUrl}`;
  }
  if (lang === 'bn') {
    return `নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে এই ডিজাইনটা খুব ভালো লাগল। এটা কি এখন আছে?\n\nনা থাকলে দামসহ এইরকম কাছাকাছি কিছু ডিজাইন পাঠাবেন?\n\n${directUrl}`;
  }
  return `Hello Sutapa, I liked this design on your website. Is it available right now?\n\nIf not, could you share a few similar options with prices?\n\n${directUrl}`;
}

export function buildAppointmentRequestMessage(
  categoryName?: string,
  language: AppLanguage = 'en'
): string {
  if (language === 'hi') {
    if (categoryName && categoryName.trim()) {
      return `नमस्ते सुतपा जी, मैं ${categoryName.trim()} देखने के लिए सुयोग बुटीक आना चाहती हूँ।\n\nकृपया आने का सही दिन और समय बता दें?`;
    }
    return 'नमस्ते सुतपा जी, मैं सुयोग बुटीक आना चाहती हूँ। कृपया आने का सही दिन और समय बता दें?';
  }
  if (language === 'bn') {
    if (categoryName && categoryName.trim()) {
      return `নমস্কার সুতপাদি, আপনাদের ${categoryName.trim()} দেখতে সুযোগ বুটিকে আসতে চাই।\n\nকবে বা কোন সময়ে এলে সুবিধা হবে একটু জানাবেন?`;
    }
    return 'নমস্কার সুতপাদি, আমি সুযোগ বুটিকে আসতে চাই। কবে বা কোন সময়ে এলে সুবিধা হবে একটু জানাবেন?';
  }
  if (categoryName && categoryName.trim()) {
    return `Hello Sutapa, I would like to visit SUJOG Boutique to see your ${categoryName.trim()}.\n\nCould you let me know a good day and time to drop by?`;
  }
  return 'Hello Sutapa, I am planning to visit SUJOG Boutique. Could you let me know a good time to drop by?';
}

export const WHATSAPP_MESSAGES = {
  floatingDesktop:
    'Hello Sutapa, I saw the SUJOG Boutique website. Could you please share some available designs with prices?',
  mobileActionBar:
    'Hello Sutapa, I checked the SUJOG Boutique website and would love to see available sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) with prices.',
  hero:
    'Hello Sutapa, I saw your saree, kurti and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) collection on the SUJOG website. Could you please share some available designs with prices?',
  traditionalIndianSarees:
    'Hello Sutapa, I saw your saree collection on the SUJOG website. Could you please share some available designs and colours with prices?',
  bengaliSarees:
    'Hello Sutapa, I saw your Bengali sarees on the SUJOG website. Could you share the designs and colours available right now with prices?',
  dhakaiJamdaniSarees:
    'Hello Sutapa, I would like to see your Dhakai Jamdani sarees. Could you share current designs, prices and a close-up video?',
  tussarSilkSarees:
    'Hello Sutapa, I liked your Tussar silk sarees. Could you share available colours, prices and a short video of the border and pallu?',
  banarasiLinenSarees:
    'Hello Sutapa, I would like to see your Banarasi Linen sarees. Could you share available colours and prices?',
  kurtis:
    'Hello Sutapa, I saw your kurti collection on the SUJOG website. Could you please share available designs, sizes and prices?',
  cottonKurtis:
    'Hello Sutapa, I am looking for comfortable cotton kurtis from SUJOG. Could you please share available designs, sizes and prices?',
  kalamkariKurtis:
    'Hello Sutapa, I saw your Kalamkari kurtis. Could you please share available designs, sizes and prices?',
  latestArrivals:
    'Hello Sutapa, could you please share photos and prices of what is new at SUJOG Boutique right now?',
  deliveryEnquiry:
    'Hello Sutapa, I would like to enquire about delivery for my order. I understand that free shipping is available on orders of ₹1,000 and above within Delhi-NCR and ₹5,000 and above across the rest of India, after applicable discounts. Please help me confirm shipping charges and estimated delivery for my pincode.\n\nMy pincode:',
  delhiNcrShopping:
    'Hello Sutapa, I am browsing from Delhi-NCR and would like to enquire about available sarees, kurtis or fashion jewellery (Trendy AD, Gold-Plated & Oxidized), prices and delivery to my area.\n\nMy area / pincode:',
  internationalDeliveryEnquiry:
    'Hello Sutapa, I would like to enquire about international delivery availability and charges. Could you please share options for my destination?\n\nDestination country:\nPostal code:\nPreferred product references:',
  founderConsultation:
    'Hello Sutapa, I read your story and inspiration behind SUJOG Boutique and would love your personal guidance in choosing sarees, kurtis or matching fashion jewellery.',
  latestDesigns:
    'Hello Sutapa, could you share photos and prices of your latest sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized)?',
  shoppingAssistance:
    'Hello Sutapa, I explored the SUJOG website and would love to see available sarees, kurtis or fashion jewellery with photos and prices.',
  whatsappUpdatesRequest:
    'Hello Sutapa, I would like to receive occasional WhatsApp updates when new sarees, kurtis or fashion jewellery (Trendy AD, Gold-Plated & Oxidized) arrive at SUJOG Boutique.',
  budgetAssistance:
    'Hello Sutapa, I am looking for options within my budget (you can add your preferred budget, colour or occasion). Could you please suggest a few designs?',
  appointmentDefault:
    'Hello Sutapa, I am planning to visit SUJOG Boutique. Could you let me know a good time to drop by?',
  directionsAssistance:
    'Hello Sutapa, I would like to visit SUJOG Boutique in Mahavir Enclave. Could you share the exact location and landmarks?',
  preVisitCollection:
    'Hello Sutapa, I plan to visit the boutique soon. Could you share a few recent designs and prices beforehand?',
  adJewellery:
    'Hello Sutapa, I liked your Trendy AD Jewellery collection on the SUJOG website. Could you please share photos of available sets and prices?',
  goldPlatedJewellery:
    'Hello Sutapa, I am interested in your Gold-Plated Jewellery collection. Could you please share availability, actual product photographs and prices?',
  oxidizedJewellery:
    'Hello Sutapa, I am interested in your Oxidized Jewellery collection. Could you please share availability, actual product photographs and prices?',
  styleWithSutapa:
    'Hello Sutapa, I watched Style with Sutapa on your website and would love your styling advice for an upcoming occasion.',
  uniqueCollectionFallback:
    'Hello Sutapa, I saw your showcase videos on SUJOG Unique Collection. Could you share similar available sarees, kurtis or jewellery with prices?',
  stylingAssistance:
    'Hello Sutapa, could you help me pick an outfit and matching jewellery for an upcoming occasion (feel free to mention colour or budget)?',
  homepageFinalCta:
    'Hello Sutapa, could you share photos, prices and colour options from SUJOG Boutique?',
  contactPage:
    'Hello Sutapa, I have an enquiry about your collection and store timings at SUJOG Boutique.',
  contactFallback:
    'Hello Sutapa, I was trying to send an enquiry from the SUJOG website and wanted to ask about your collection.',
  visitStore:
    'Hello Sutapa, I would like to visit SUJOG Boutique in Mahavir Enclave. Could you share your visiting hours, exact location, landmarks and a few currently available designs to explore before I visit?',
  footerGeneral:
    'Hello Sutapa, I saw SUJOG Boutique online and wanted to check some available designs and prices.',
  notFound:
    'Hello Sutapa, I need help finding a collection on the SUJOG Boutique website.',
  weddingGuestSarees:
    'Hello Sutapa, I am looking for a wedding guest saree at SUJOG Boutique. Could you share some available festive designs, colours and price options?',
  haldiOutfit:
    'Hello Sutapa, I am looking for saree or ethnic wear ideas for a Haldi ceremony. Could you share bright yellow and comfortable daytime options with prices?',
  mehendiOutfit:
    'Hello Sutapa, I need outfit and saree ideas for a Mehendi celebration. Could you share lightweight green, floral or comfortable festive options with prices?',
  sangeetOutfit:
    'Hello Sutapa, I am dressing for a Sangeet evening and would love easy-to-carry festive saree or ethnic outfit suggestions with matching fashion jewellery.',
  weddingCeremony:
    'Hello Sutapa, I need a classic traditional or silk saree as a guest for a wedding ceremony. Could you share current designs, borders and prices?',
  receptionSarees:
    'Hello Sutapa, I am looking for an evening reception saree with graceful fall and sparkle. Could you share available options and prices?',
  weddingJewellery:
    'Hello Sutapa, I would love your help matching Trendy American Diamond fashion jewellery with my wedding guest saree or ethnic outfit.',
  weddingBudgetAssistance:
    'Hello Sutapa, I have a budget in mind for a wedding guest saree or festive outfit. Could you suggest a few good designs around my preferred range?',
  festiveGeneral:
    'Hello Sutapa, I am exploring the Festive Sarees & Outfits page on SUJOG. Could you please share available festive sarees, kurtis and matching fashion jewellery (Trendy AD, Gold-Plated & Oxidized) with prices?',
  festiveJewellery:
    'Hello Sutapa, I would love to match Trendy American Diamond fashion jewellery with my festive saree or kurti. Could you share a few sparkling sets and earrings with prices?',
  festiveBudgetAssistance:
    'Hello Sutapa, I am shopping for an upcoming festival within my preferred budget. Could you suggest a few festive sarees, kurtis or fashion jewellery options with prices?',
  festiveUpdatesRequest:
    'Hello Sutapa, please share occasional WhatsApp updates when fresh sarees, kurtis or fashion jewellery (Trendy AD, Gold-Plated & Oxidized) arrive at SUJOG Boutique before upcoming festivals.',
  outfitMatching:
    "Hi Sutapa, I saw SUJOG's styling guide and have an outfit I need matching jewellery for. Can I share a photo of my outfit here?",
  sareeJewelleryMatching:
    "Hello Sutapa, I am reading SUJOG's Saree & Jewellery Matching Guide and would love your advice on matching fashion jewellery (Trendy AD, Gold-Plated or Oxidized) with my saree.",
  kurtiJewelleryMatching:
    "Hello Sutapa, I would like help picking lightweight earrings, jhumkas or fashion jewellery to match my daily, office or festive kurti.",
  necklineStyling:
    'Hello Sutapa, could you suggest whether earrings or a necklace set would balance my blouse neckline and saree border best?',
  jewelleryBudgetAssistance:
    'Hello Sutapa, I am looking for matching Trendy AD fashion jewellery within a preferred budget (around ₹1,000, ₹1,500 or higher). Could you share a few sets?',
} as const;

export const WHATSAPP_MESSAGES_HI: Record<keyof typeof WHATSAPP_MESSAGES, string> = {
  floatingDesktop:
    'नमस्ते सुतपा जी, मैंने सुयोग बुटीक की वेबसाइट देखी। क्या आप अभी उपलब्ध डिज़ाइन की तस्वीरें और कीमतें भेज सकती हैं?',
  mobileActionBar:
    'नमस्ते सुतपा जी, मैंने सुयोग बुटीक की वेबसाइट देखी। मुझे अभी उपलब्ध साड़ियाँ, कुर्तियाँ और फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) देखनी हैं।',
  hero:
    'नमस्ते सुतपा जी, मैंने आपकी वेबसाइट पर साड़ियों, कुर्तियों और फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) का कलेक्शन देखा। क्या आप उपलब्ध डिज़ाइन की तस्वीरें और कीमतें भेज सकती हैं?',
  traditionalIndianSarees:
    'नमस्ते सुतपा जी, मैंने आपकी वेबसाइट पर साड़ियों का कलेक्शन देखा। क्या आप अभी उपलब्ध डिज़ाइन और रंगों की तस्वीरें व कीमतें भेज सकती हैं?',
  bengaliSarees:
    'नमस्ते सुतपा जी, मैंने सुयोग वेबसाइट पर बंगाली साड़ियाँ देखीं। अभी कौन-से रंग और डिज़ाइन मिल जाएंगे, कृपया तस्वीरें और कीमतें बता दें।',
  dhakaiJamdaniSarees:
    'नमस्ते सुतपा जी, मुझे आपकी ढाकाई जामदानी साड़ियाँ देखनी हैं। अभी उपलब्ध डिज़ाइन, कीमतें और एक छोटा वीडियो भेज दें।',
  tussarSilkSarees:
    'नमस्ते सुतपा जी, मुझे आपकी टसर सिल्क साड़ियाँ पसंद आईं। कृपया उपलब्ध रंग, कीमतें और बॉर्डर व पल्लू का छोटा वीडियो भेज दें।',
  banarasiLinenSarees:
    'नमस्ते सुतपा जी, मुझे बनारसी लिनेन साड़ियाँ देखनी हैं। अभी कौन-से रंग उपलब्ध हैं और कीमत क्या है, कृपया बता दें।',
  kurtis:
    'नमस्ते सुतपा जी, मैंने सुयोग वेबसाइट पर कुर्तियों का कलेक्शन देखा। कृपया उपलब्ध डिज़ाइन, साइज़ और कीमतें भेज दें।',
  cottonKurtis:
    'नमस्ते सुतपा जी, मुझे आरामदायक सूती कुर्तियाँ लेनी हैं। अभी कौन-से डिज़ाइन और साइज़ मिल जाएंगे, कृपया तस्वीरें और कीमतें भेज दें।',
  kalamkariKurtis:
    'नमस्ते सुतपा जी, मुझे कलमकारी कुर्तियाँ देखनी हैं। कृपया उपलब्ध डिज़ाइन, साइज़ और कीमतें बता दें।',
  latestArrivals:
    'नमस्ते सुतपा जी, सुयोग बुटीक में अभी जो नए डिज़ाइन आए हैं, उनकी तस्वीरें और कीमतें भेज दें।',
  deliveryEnquiry:
    'नमस्ते सुतपा जी, मैं अपने ऑर्डर की डिलीवरी के बारे में जानकारी लेना चाहती हूँ। मुझे पता है कि लागू छूट के बाद दिल्ली-एनसीआर में ₹1,000 और उससे अधिक तथा शेष भारत में ₹5,000 और उससे अधिक के ऑर्डर पर मुफ़्त शिपिंग उपलब्ध है। कृपया मेरे पिनकोड के लिए शिपिंग शुल्क और अनुमानित डिलीवरी समय की पुष्टि करने में सहायता करें।\n\nमेरा पिनकोड:',
  delhiNcrShopping:
    'नमस्ते सुतपा जी, मैं दिल्ली-एनसीआर से संपर्क कर रही हूँ और उपलब्ध साड़ियों, कुर्तियों या फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड), कीमतों और अपने क्षेत्र में डिलीवरी के बारे में जानना चाहती हूँ।\n\nमेरा क्षेत्र / पिनकोड:',
  internationalDeliveryEnquiry:
    'नमस्ते सुतपा जी, मैं अंतरराष्ट्रीय डिलीवरी की उपलब्धता और शुल्क के बारे में जानकारी लेना चाहती हूँ। कृपया मेरे देश के लिए विकल्प साझा करें।\n\nदेश:\nपोस्टल कोड:\nपसंदीदा प्रोडक्ट रेफ़रेंस:',
  founderConsultation:
    'नमस्ते सुतपा जी, मैंने सुयोग (SUJOG) बुटीक की आपकी कहानी और प्रेरणा पढ़ी। साड़ी, कुर्ती या मैचिंग फ़ैशन ज्वेलरी चुनने में मुझे आपकी व्यक्तिगत सलाह चाहिए।',
  latestDesigns:
    'नमस्ते सुतपा जी, कृपया अपनी नई साड़ियों, कुर्तियों और फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) की तस्वीरें और कीमतें भेज दें।',
  shoppingAssistance:
    'नमस्ते सुतपा जी, मैंने सुयोग बुटीक की वेबसाइट देखी। कृपया उपलब्ध साड़ियों, कुर्तियों या फ़ैशन ज्वेलरी की तस्वीरें और कीमतें भेज दें।',
  whatsappUpdatesRequest:
    'नमस्ते सुतपा जी, जब सुयोग बुटीक में नई साड़ियाँ, कुर्तियाँ या फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) आएँ, तो कृपया मुझे कभी-कभी WhatsApp पर नई तस्वीरें भेज दिया करें।',
  budgetAssistance:
    'नमस्ते सुतपा जी, मुझे अपने बजट में कुछ अच्छे डिज़ाइन देखने हैं (चाहें तो अपना बजट, रंग या अवसर लिख दें)। कृपया सही विकल्प सुझा दें।',
  appointmentDefault:
    'नमस्ते सुतपा जी, मैं सुयोग बुटीक आना चाहती हूँ। कृपया आने का सही दिन और समय बता दें?',
  directionsAssistance:
    'नमस्ते सुतपा जी, मैं महावीर एन्क्लेव में सुयोग बुटीक आना चाहती हूँ। कृपया सटीक पता और आस-पास का रास्ता बता दें।',
  preVisitCollection:
    'नमस्ते सुतपा जी, मैं बुटीक आने से पहले कुछ नए डिज़ाइन देखना चाहती हूँ। कृपया अभी उपलब्ध डिज़ाइन और कीमतें भेज दें।',
  adJewellery:
    'नमस्ते सुतपा जी, मैंने वेबसाइट पर आपकी ट्रेंडी एडी ज्वेलरी देखी। अभी उपलब्ध सेट की तस्वीरें और कीमतें भेज दें।',
  goldPlatedJewellery:
    'नमस्ते सुतपा जी, मुझे आपका गोल्ड-प्लेटेड ज्वेलरी कलेक्शन पसंद आया। कृपया इसकी उपलब्धता, असली उत्पाद फ़ोटो और कीमतें साझा करें।',
  oxidizedJewellery:
    'नमस्ते सुतपा जी, मुझे आपका ऑक्सिडाइज्ड ज्वेलरी कलेक्शन पसंद आया। कृपया इसकी उपलब्धता, असली उत्पाद फ़ोटो और कीमतें साझा करें।',
  styleWithSutapa:
    'नमस्ते सुतपा जी, मैंने वेबसाइट पर Style with Sutapa देखा। मुझे आपसे स्टाइलिंग सलाह चाहिए।',
  uniqueCollectionFallback:
    'नमस्ते सुतपा जी, मैंने वेबसाइट पर SUJOG Unique Collection के वीडियो देखे। अभी उपलब्ध मिलती-जुलती साड़ियाँ, कुर्तियाँ और ज्वेलरी कीमत के साथ दिखा दें।',
  stylingAssistance:
    'नमस्ते सुतपा जी, मुझे आने वाले फ़ंक्शन के लिए आउटफ़िट और मैचिंग ज्वेलरी चुनने में आपकी सलाह चाहिए (चाहें तो पसंद का रंग या बजट लिख दें)।',
  homepageFinalCta:
    'नमस्ते सुतपा जी, सुयोग बुटीक से उपलब्ध डिज़ाइन की तस्वीरें, रंग और कीमतें भेज दें।',
  contactPage:
    'नमस्ते सुतपा जी, मुझे आपके कलेक्शन और बुटीक के समय के बारे में पूछना था।',
  contactFallback:
    'नमस्ते सुतपा जी, मैं वेबसाइट से आपसे संपर्क कर रही थी। कृपया मेरी सहायता करें।',
  visitStore:
    'नमस्ते सुतपा जी, मैं महावीर एन्क्लेव में सुयोग बुटीक आना चाहती हूँ। कृपया खुलने का समय, सटीक पता, आस-पास के लैंडमार्क और आने से पहले उपलब्ध कुछ डिज़ाइन साझा करें।',
  footerGeneral:
    'नमस्ते सुतपा जी, मैंने ऑनलाइन सुयोग बुटीक देखा। मुझे अभी उपलब्ध डिज़ाइन और कीमतों के बारे में जानना था।',
  notFound:
    'नमस्ते सुतपा जी, मुझे सुयोग बुटीक की वेबसाइट पर एक कलेक्शन ढूँढने में मदद चाहिए।',
  weddingGuestSarees:
    'नमस्ते सुतपा जी, मैं शादी में पहनने के लिए साड़ी देख रही हूँ। क्या आप अभी उपलब्ध डिज़ाइन, रंग और कीमतों की जानकारी भेज सकती हैं?',
  haldiOutfit:
    'नमस्ते सुतपा जी, मुझे हल्दी फ़ंक्शन के लिए पीले या हल्के आरामदायक रंगों की साड़ी या आउटफ़िट देखना है। कृपया कुछ अच्छे विकल्प और कीमतें भेज दें।',
  mehendiOutfit:
    'नमस्ते सुतपा जी, मुझे मेहंदी फ़ंक्शन के लिए हरे, फ्लोरल या हल्के फ़ेस्टिव साड़ी और कुर्ती के विकल्प देखने हैं। कृपया तस्वीरें और कीमतें साझा करें।',
  sangeetOutfit:
    'नमस्ते सुतपा जी, संगीत की शाम के लिए मुझे आरामदायक और आकर्षक साड़ी या आउटफ़िट व मैचिंग फ़ैशन ज्वेलरी के सुझाव चाहिए। कृपया विकल्प भेज दें।',
  weddingCeremony:
    'नमस्ते सुतपा जी, शादी के मुख्य फ़ंक्शन में मेहमान के तौर पर पहनने के लिए मुझे पारंपरिक या सिल्क साड़ी देखनी है। कृपया उपलब्ध डिज़ाइन व कीमतें भेज दें।',
  receptionSarees:
    'नमस्ते सुतपा जी, मुझे रिसेप्शन की शाम के लिए एक सजी-धजी और सुंदर साड़ी देखनी है। अभी क्या-क्या विकल्प और कीमतें हैं, कृपया बताएं।',
  weddingJewellery:
    'नमस्ते सुतपा जी, मुझे शादी के फ़ंक्शन की अपनी साड़ी के साथ मैचिंग ट्रेंडी अमेरिकन डायमंड ज्वेलरी चुननी है। कृपया कुछ सेट की तस्वीरें और कीमतें भेज दें।',
  weddingBudgetAssistance:
    'नमस्ते सुतपा जी, मेरे पास शादी में मेहमान के तौर पर साड़ी या आउटफ़िट लेने का एक तय बजट है। क्या आप मेरे बजट के हिसाब से कुछ अच्छे विकल्प दिखा सकती हैं?',
  festiveGeneral:
    'नमस्ते सुतपा जी, मैं सुयोग (SUJOG) वेबसाइट पर त्योहारों के लिए साड़ियाँ और आउटफ़िट देख रही हूँ। अभी उपलब्ध फ़ेस्टिव साड़ियाँ, कुर्तियाँ और मैचिंग फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) की तस्वीरें व कीमतें भेज दें।',
  festiveJewellery:
    'नमस्ते सुतपा जी, मुझे अपने त्योहार की साड़ी या कुर्ती के साथ मैचिंग ट्रेंडी अमेरिकन डायमंड ज्वेलरी चुननी है। कृपया कुछ सेट व झुमकों की तस्वीरें और कीमतें भेज दें।',
  festiveBudgetAssistance:
    'नमस्ते सुतपा जी, मुझे आने वाले त्योहार के लिए अपने बजट के अनुसार कुछ अच्छे विकल्प देखने हैं। कृपया मेरे बजट में उपलब्ध साड़ियाँ, कुर्तियाँ या फ़ैशन ज्वेलरी दिखा दें।',
  festiveUpdatesRequest:
    'नमस्ते सुतपा जी, आने वाले त्योहारों से पहले जब सुयोग बुटीक में नई साड़ियाँ, कुर्तियाँ या फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड व ऑक्सिडाइज़्ड) आएँ, तो कृपया मुझे कभी-कभी WhatsApp पर जानकारी भेज दिया करें।',
  outfitMatching:
    'नमस्ते सुतपा जी, मैंने सुयोग की स्टाइलिंग गाइड देखी। मेरे पास एक साड़ी/आउटफ़िट है, उसके लिए मैचिंग ज्वेलरी चुननी है — क्या मैं यहाँ आउटफ़िट की फ़ोटो भेज सकती हूँ?',
  sareeJewelleryMatching:
    'नमस्ते सुतपा जी, मैंने सुयोग की साड़ी व ज्वेलरी मैचिंग गाइड देखी। अपनी साड़ी के अनुसार मैचिंग फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड या ऑक्सिडाइज़्ड) चुनने में आपकी सलाह चाहिए।',
  kurtiJewelleryMatching:
    'नमस्ते सुतपा जी, मुझे अपनी डेली, ऑफिस या फ़ेस्टिव कुर्ती के साथ जँचने वाले हल्के इयररिंग्स, झुमके या फ़ैशन ज्वेलरी के विकल्प देखने हैं।',
  necklineStyling:
    'नमस्ते सुतपा जी, मेरे ब्लाउज़ नेकलाइन और साड़ी बॉर्डर के साथ केवल इयररिंग्स बेहतर लगेंगे या नेकलेस सेट — कृपया सलाह दें?',
  jewelleryBudgetAssistance:
    'नमस्ते सुतपा जी, मुझे अपने बजट के अनुसार मैचिंग ट्रेंडी एडी फ़ैशन ज्वेलरी देखनी है। कृपया उपलब्ध सेट और कीमतें भेज दें।',
};

export const WHATSAPP_MESSAGES_BN: Record<keyof typeof WHATSAPP_MESSAGES, string> = {
  floatingDesktop:
    'নমস্কার সুতপাদি, আপনাদের সুযোগ বুটিকের ওয়েবসাইট দেখলাম। এখন কী কী ডিজাইন আছে, ছবি আর দাম পাঠাবেন?',
  mobileActionBar:
    'নমস্কার সুতপাদি, সুযোগ বুটিকের ওয়েবসাইট দেখলাম। এখন কী কী শাড়ি, কুর্তি আর ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) আছে, ছবি ও দাম জানাবেন?',
  hero:
    'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে শাড়ি, কুর্তি আর ফ্যাশন জুয়েলারির (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) কালেকশন দেখলাম। বর্তমানে কী কী ডিজাইন আছে, ছবি এবং দাম পাঠাবেন?',
  traditionalIndianSarees:
    'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে শাড়ির কালেকশন দেখলাম। বর্তমানে কী কী ডিজাইন ও রঙ আছে, ছবি এবং দাম পাঠাবেন?',
  bengaliSarees:
    'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে বাংলার শাড়ির কালেকশন দেখলাম। এখন কী কী ডিজাইন ও রঙ আছে, ছবি আর দাম একটু পাঠাবেন?',
  dhakaiJamdaniSarees:
    'নমস্কার সুতপাদি, আপনাদের ঢাকাই জামদানি শাড়ি দেখতে চাই। এখন কী কী ডিজাইন আছে, দাম আর একটা ছোট ভিডিও পাঠাবেন?',
  tussarSilkSarees:
    'নমস্কার সুতপাদি, আপনাদের তসর সিল্ক শাড়ি ভালো লাগল। এখন কী কী রঙ আছে, দাম কত আর পাড়ের একটা ছোট ভিডিও পাঠাবেন?',
  banarasiLinenSarees:
    'নমস্কার সুতপাদি, আপনাদের বেনারসি লিনেন শাড়ি দেখতে চাই। এখন কী কী রঙ আছে আর দাম কত জানাবেন?',
  kurtis:
    'নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে কুর্তির কালেকশন দেখলাম। এখন কী কী ডিজাইন ও সাইজ পাওয়া যাচ্ছে, ছবি আর দাম পাঠাবেন?',
  cottonKurtis:
    'নমস্কার সুতপাদি, আমি রোজ পরার জন্য আরামদায়ক সুতির কুর্তি খুঁজছি। এখন কী কী ডিজাইন ও সাইজ আছে, ছবি এবং দাম পাঠাবেন?',
  kalamkariKurtis:
    'নমস্কার সুতপাদি, আপনাদের কলমকারি কুর্তিগুলো দেখলাম। এখন কী কী ডিজাইন ও সাইজ আছে, ছবি আর দাম জানাবেন?',
  latestArrivals:
    'নমস্কার সুতপাদি, সুযোগ বুটিকে এখন নতুন কী কী শাড়ি, কুর্তি আর গয়না এসেছে, ছবি আর দাম পাঠাবেন?',
  deliveryEnquiry:
    'নমস্কার সুতপাদি, আমি আমার অর্ডারের ডেলিভারি সম্পর্কে জানতে চাই। আমি জানি যে প্রযোজ্য ছাড়ের পর দিল্লি-এনসিআরে ₹1,000 বা তার বেশি এবং ভারতের বাকি অংশে ₹5,000 বা তার বেশি অর্ডারে বিনামূল্যে শিপিং পাওয়া যায়। দয়া করে আমার পিনকোডের জন্য শিপিং চার্জ ও আনুমানিক ডেলিভারির সময় নিশ্চিত করতে সাহায্য করুন।\n\nআমার পিনকোড:',
  delhiNcrShopping:
    'নমস্কার সুতপাদি, আমি দিল্লি-এনসিআর থেকে যোগাযোগ করছি। উপলব্ধ শাড়ি, কুর্তি বা ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড), দাম ও আমার এলাকায় ডেলিভারি সম্পর্কে জানতে চাই।\n\nআমার এলাকা / পিনকোড:',
  internationalDeliveryEnquiry:
    'নমস্কার সুতপাদি, আমি আন্তর্জাতিক ডেলিভারির সুবিধা ও চার্জ সম্পর্কে জানতে চাই। দয়া করে আমার ঠিকানার জন্য বিকল্পগুলো জানাবেন।\n\nদেশ:\nপোস্টাল কোড:\nপছন্দের প্রোডাক্ট রেফারেন্স:',
  founderConsultation:
    'নমস্কার সুতপাদি, সুযোগ (SUJOG) বুটিকের পেছনে আপনার গল্প ও অনুপ্রেরণা পড়লাম। শাড়ি, কুর্তি বা ম্যাচিং ফ্যাশন জুয়েলারি বেছে নেওয়ার জন্য আপনার ব্যক্তিগত পরামর্শ চাই।',
  latestDesigns:
    'নমস্কার সুতপাদি, আপনাদের নতুন শাড়ি, কুর্তি আর ফ্যাশন জুয়েলারির (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) ছবি এবং দাম একটু পাঠাবেন?',
  shoppingAssistance:
    'নমস্কার সুতপাদি, আমি সুযোগ বুটিক থেকে শাড়ি, কুর্তি বা ফ্যাশন জুয়েলারি দেখতে চাই। এখন কী কী নতুন ডিজাইন আছে, ছবি আর দাম পাঠাবেন?',
  whatsappUpdatesRequest:
    'নমস্কার সুতপাদি, সুযোগ বুটিকে নতুন শাড়ি, কুর্তি বা ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) এলে মাঝেমধ্যে আমাকে WhatsApp-এ নতুন ছবি পাঠিয়ে জানাবেন?',
  budgetAssistance:
    'নমস্কার সুতপাদি, আমি আমার বাজেটের মধ্যে মানানসই কিছু ডিজাইন খুঁজছি (চাইলে আপনার বাজেট, পছন্দের রঙ বা অনুষ্ঠানের কথা লিখতে পারেন)। একটু অপশন দেখাবেন?',
  appointmentDefault:
    'নমস্কার সুতপাদি, আমি সুযোগ বুটিকে আসতে চাই। কবে বা কোন সময়ে এলে সুবিধা হবে একটু জানাবেন?',
  directionsAssistance:
    'নমস্কার সুতপাদি, আমি মহাবীর এনক্লেভে সুযোগ বুটিকে আসতে চাই। ঠিকানা ও আসার দিকটা একটু বলে দেবেন?',
  preVisitCollection:
    'নমস্কার সুতপাদি, বুটিকে আসার আগে আপনাদের কিছু নতুন ডিজাইন আর দাম দেখতে চাই। একটু ছবি পাঠাবেন?',
  adJewellery:
    'নমস্কার সুতপাদি, ওয়েবসাইটে আপনাদের ট্রেন্ডি এডি জুয়েলারি দেখলাম। এখন কী কী সেট আছে, ছবি আর দাম পাঠাবেন?',
  goldPlatedJewellery:
    'নমস্কার সুতপাদি, আপনাদের গোল্ড-প্লেটেড জুয়েলারি কালেকশন আমার খুব ভালো লেগেছে। দয়া করে উপলব্ধতা, আসল পণ্যের ছবি ও দাম জানাবেন?',
  oxidizedJewellery:
    'নমস্কার সুতপাদি, আপনাদের অক্সিডাইজড জুয়েলারি কালেকশন আমার খুব ভালো লেগেছে। দয়া করে উপলব্ধতা, আসল পণ্যের ছবি ও দাম জানাবেন?',
  styleWithSutapa:
    'নমস্কার সুতপাদি, ওয়েবসাইটে Style with Sutapa দেখলাম। একটা অনুষ্ঠানের জন্য আপনার কাছ থেকে সাজের পরামর্শ নিতে চাই।',
  uniqueCollectionFallback:
    'নমস্কার সুতপাদি, ওয়েবসাইটে SUJOG Unique Collection-এর ভিডিও দেখলাম। এখন এইরকম কী কী শাড়ি, কুর্তি আর গয়না আছে দামসহ দেখাবেন?',
  stylingAssistance:
    'নমস্কার সুতপাদি, সামনে একটা অনুষ্ঠানের জন্য পোশাক আর ম্যাচিং গয়না বেছে নিতে আপনার সাহায্য চাই (চাইলে পছন্দের রঙ বা বাজেট লিখতে পারেন)।',
  homepageFinalCta:
    'নমস্কার সুতপাদি, সুযোগ বুটিক থেকে এখনকার কিছু ডিজাইনের ছবি, রঙ আর দাম পাঠাবেন?',
  contactPage:
    'নমস্কার সুতপাদি, সুযোগ বুটিকের কালেকশন আর দোকান খোলার সময় নিয়ে একটু কথা বলার ছিল।',
  contactFallback:
    'নমস্কার সুতপাদি, ওয়েবসাইট থেকে যোগাযোগ করছিলাম। আপনার কালেকশন নিয়ে একটু জানতে চাই।',
  visitStore:
    'নমস্কার সুতপাদি, আমি মহাবীর এনক্লেভে সুযোগ বুটিকে আসতে চাই। দোকান খোলার সময়, সঠিক ঠিকানা, কাছাকাছি ল্যান্ডমার্ক আর আসার আগে দেখার মতো কিছু বর্তমান ডিজাইন একটু জানাবেন?',
  footerGeneral:
    'নমস্কার সুতপাদি, অনলাইনে সুযোগ বুটিকের ওয়েবসাইট দেখলাম। এখন কী কী ডিজাইন আছে আর দাম কেমন একটু জানাবেন?',
  notFound:
    'নমস্কার সুতপাদি, সুযোগ বুটিকের ওয়েবসাইটে একটা কালেকশন খুঁজে পেতে সাহায্য চাই।',
  weddingGuestSarees:
    'নমস্কার সুতপাদি, আমি বিয়েবাড়িতে পরার জন্য শাড়ি খুঁজছি। এখন কী কী উৎসবের ডিজাইন, রঙ ও দামের অপশন আছে একটু পাঠাবেন?',
  haldiOutfit:
    'নমস্কার সুতপাদি, গায়ে হলুদের অনুষ্ঠানের জন্য উজ্জ্বল হলুদ বা হালকা আরামদায়ক শাড়ি কিংবা পোশাকের ডিজাইন দেখতে চাই। ছবি ও দাম পাঠাবেন?',
  mehendiOutfit:
    'নমস্কার সুতপাদি, মেহেন্দি অনুষ্ঠানের জন্য সবুজ, ফ্লোরাল বা হালকা উৎসবের শাড়ি ও কুর্তির অপশন খুঁজছি। ছবি ও দাম একটু পাঠাবেন?',
  sangeetOutfit:
    'নমস্কার সুতপাদি, সংগীত সন্ধ্যার জন্য সহজে পরা যায় এমন সুন্দর শাড়ি বা পোশাক আর ম্যাচিং ফ্যাশন জুয়েলারির সাজেশন চাই। কিছু অপশন পাঠাবেন?',
  weddingCeremony:
    'নমস্কার সুতপাদি, বিয়ের মূল অনুষ্ঠানে পরার জন্য ক্লাসিক ঐতিহ্যবাহী বা সিল্ক শাড়ি দেখতে চাই। এখন কী কী ডিজাইন ও দাম আছে জানাবেন?',
  receptionSarees:
    'নমস্কার সুতপাদি, রিসেপশন বা বৌভাতের সন্ধ্যার জন্য গর্জিয়াস ফল-এর একটি শাড়ি খুঁজছি। এখন কী কী অপশন ও দাম আছে একটু দেখাবেন?',
  weddingJewellery:
    'নমস্কার সুতপাদি, আমার বিয়েবাড়ির শাড়ির সাথে মানানসই ট্রেন্ডি আমেরিকান ডায়মন্ড জুয়েলারি ম্যাচ করতে চাই। কিছু সেটের ছবি ও দাম পাঠাবেন?',
  weddingBudgetAssistance:
    'নমস্কার সুতপাদি, বিয়েবাড়ির শাড়ি বা উৎসবের পোশাক নেওয়ার জন্য আমার একটি নির্ধারিত বাজেট আছে। সেই বাজেটের মধ্যে কিছু ভালো অপশন দেখাবেন?',
  festiveGeneral:
    'নমস্কার সুতপাদি, আমি সুযোগ (SUJOG) ওয়েবসাইটে উৎসবের শাড়ি ও পোশাক দেখছি। এখন কী কী উৎসবের শাড়ি, কুর্তি আর ম্যাচিং ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) আছে, ছবি ও দাম পাঠাবেন?',
  festiveJewellery:
    'নমস্কার সুতপাদি, আমার উৎসবের শাড়ি বা কুর্তির সাথে মানানসই ট্রেন্ডি আমেরিকান ডায়মন্ড জুয়েলারি ম্যাচ করতে চাই। কিছু সেট ও কানের দুলের ছবি ও দাম পাঠাবেন?',
  festiveBudgetAssistance:
    'নমস্কার সুতপাদি, সামনে উৎসবের জন্য আমার বাজেটের মধ্যে মানানসই শাড়ি, কুর্তি বা ফ্যাশন জুয়েলারি খুঁজছি। দামের সাথে কিছু ভালো অপশন দেখাবেন?',
  festiveUpdatesRequest:
    'নমস্কার সুতপাদি, সামনে উৎসবের আগে সুযোগ বুটিকে নতুন শাড়ি, কুর্তি বা ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড ও অক্সিডাইজড) এলে মাঝেমধ্যে আমাকে WhatsApp-এ নতুন ছবি পাঠিয়ে জানাবেন?',
  outfitMatching:
    'নমস্কার সুতপাদি, সুযোগের স্টাইলিং গাইড দেখলাম। আমার নিজের একটি শাড়ি/পোশাকের সাথে ম্যাচিং গয়না চাই — আমি কি এখানে পোশাকটির ছবি পাঠাতে পারি?',
  sareeJewelleryMatching:
    'নমস্কার সুতপাদি, সুযোগের শাড়ি ও গয়না ম্যাচিং গাইড দেখলাম। আমার শাড়ির সাথে মানানসই ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড বা অক্সিডাইজড) বেছে নিতে আপনার সাহায্য চাই।',
  kurtiJewelleryMatching:
    'নমস্কার সুতপাদি, আমার রোজকার, অফিস বা উৎসবের কুর্তির সাথে মানানসই হালকা দুল, ঝুমকা বা ফ্যাশন জুয়েলারির কিছু অপশন দেখতে চাই।',
  necklineStyling:
    'নমস্কার সুতপাদি, আমার ব্লাউজের গলার কাটিং ও শাড়ির পাড়ের সাথে শুধু কানের দুল ভালো মানাবে নাকি নেকলেস সেট — একটু পরামর্শ দেবেন?',
  jewelleryBudgetAssistance:
    'নমস্কার সুতপাদি, আমি আমার পছন্দের বাজেটের মধ্যে ম্যাচিং ট্রেন্ডি এডি ফ্যাশন জুয়েলারি খুঁজছি। এখন কী কী সেট আছে ছবি আর দাম পাঠাবেন?',
};

export const FESTIVAL_WHATSAPP_MESSAGES: Record<
  FestivalId,
  Record<AppLanguage, string>
> = {
  diwali: {
    en: 'Hello Sutapa, I am looking for sarees, festive kurtis and matching fashion jewellery (Trendy AD, Gold-Plated or Oxidized) for Diwali celebrations. Could you please share available designs and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे दिवाली के लिए साड़ियाँ, फ़ेस्टिव कुर्तियाँ और मैचिंग फ़ैशन ज्वेलरी (ट्रेंडी एडी, गोल्ड-प्लेटेड या ऑक्सिडाइज़्ड) देखनी है। कृपया अभी उपलब्ध डिज़ाइन और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, দিওয়ালি ও উৎসবের সন্ধ্যার জন্য শাড়ি, কুর্তি আর ম্যাচিং ফ্যাশন জুয়েলারি (ট্রেন্ডি এডি, গোল্ড-প্লেটেড বা অক্সিডাইজড) দেখতে চাই। এখন কী কী ডিজাইন আছে ছবি আর দাম পাঠাবেন?',
  },
  'karwa-chauth': {
    en: 'Hello Sutapa, I am looking for a special traditional or silk saree in festive red, maroon or gold tones for Karwa Chauth. Could you share available designs and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे करवा चौथ के लिए लाल, मरून या सुनहरे बॉर्डर वाली खास साड़ी देखनी है। कृपया अभी उपलब्ध डिज़ाइन और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, করবা চৌথের জন্য লাল, মেরুন বা সোনালি পাড়ের ঐতিহ্যবাহী শাড়ি দেখতে চাই। এখন কী কী ডিজাইন আছে ছবি ও দাম পাঠাবেন?',
  },
  'durga-puja': {
    en: 'Hello Sutapa, I am shopping for Durga Puja (Saptami to Dashami) — especially Bengali Tant, Jamdani, Puja silk sarees and matching jewellery. Could you share current designs and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे दुर्गा पूजा के लिए बंगाली ताँत, जामदानी या पूजा सिल्क साड़ियाँ और मैचिंग ज्वेलरी देखनी हैं। कृपया अभी उपलब्ध डिज़ाइन व कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, দুর্গাপুজোর (সপ্তমী থেকে দশমী) জন্য বাংলার তাঁত, জামদানি, পূজোর সিল্ক শাড়ি ও ম্যাচিং গয়না দেখতে চাই। এখন কী কী আছে ছবি ও দাম পাঠাবেন?',
  },
  navratri: {
    en: 'Hello Sutapa, I need comfortable, vibrant festive sarees, kurtis and matching fashion jewellery for Navratri celebrations and pujas. Could you share available colours and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे नवरात्रि पूजा और उत्सव के लिए हल्की, सुंदर साड़ियाँ, कुर्तियाँ और फ़ैशन ज्वेलरी देखनी हैं। कृपया अभी उपलब्ध रंग और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, নবরাত্রির পূজো ও অনুষ্ঠানের জন্য হালকা, উজ্জ্বল রঙের শাড়ি, কুর্তি ও ফ্যাশন জুয়েলারি দেখতে চাই। এখন কী কী রঙ ও দাম আছে পাঠাবেন?',
  },
  'raksha-bandhan': {
    en: 'Hello Sutapa, I am exploring comfortable kurtis and lightweight sarees at SUJOG for Raksha Bandhan gatherings and gifting. Could you share current styles and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे रक्षाबंधन के लिए आरामदायक कुर्तियाँ और हल्की साड़ियाँ देखनी हैं। कृपया अभी उपलब्ध डिज़ाइन, साइज़ और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, রাখিবন্ধনের পারিবারিক মিলন ও উপহারের জন্য আরামদায়ক কুর্তি এবং হালকা শাড়ি দেখতে চাই। এখন কী কী ডিজাইন ও দাম আছে পাঠাবেন?',
  },
  teej: {
    en: 'Hello Sutapa, I am looking for bright festive green or cheerful traditional sarees and kurtis for Teej celebrations. Could you share available designs and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे तीज के लिए हरे और खिले हुए रंगों की सुंदर साड़ियाँ या कुर्तियाँ देखनी हैं। कृपया अभी उपलब्ध डिज़ाइन और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, তিজ উৎসবের জন্য সবুজ বা উজ্জ্বল রঙের সুন্দর শাড়ি ও কুর্তি দেখতে চাই। এখন কী কী ডিজাইন ও দাম আছে একটু পাঠাবেন?',
  },
  'saraswati-puja': {
    en: 'Hello Sutapa, I am looking for yellow Basanti Tant, cotton or Jamdani-style sarees and light kurtis for Saraswati Puja. Could you share current options and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे सरस्वती पूजा के लिए पीले रंग की ताँत, कॉटन साड़ी या हल्की कुर्ती देखनी है। कृपया अभी उपलब्ध डिज़ाइन और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, সরস্বতী পুজোর জন্য বাসন্তী হলুদ তাঁত, সুতির শাড়ি বা হালকা কুর্তি দেখতে চাই। এখন কী কী ডিজাইন ও দাম আছে ছবি পাঠাবেন?',
  },
  'poila-boishakh': {
    en: 'Hello Sutapa, I would love to see crisp Bengali Tant, Jamdani and traditional summer sarees for Poila Boishakh (Noboborsho). Could you share available colours and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे पोइला बोइशाख (बंगाली नववर्ष) के लिए आरामदायक ताँत, जामदानी या कॉटन साड़ियाँ देखनी हैं। कृपया उपलब्ध डिज़ाइन और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, পহেলা বৈশাখের (নববর্ষ) জন্য বাংলার তাঁত, জামদানি ও আরামদায়ক সুতির শাড়ি দেখতে চাই। এখন কী কী রঙ ও দাম আছে ছবি পাঠাবেন?',
  },
  lohri: {
    en: 'Hello Sutapa, I am looking for vibrant festive sarees or celebratory kurtis and ethnic outfits for Lohri get-togethers. Could you share current options and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे लोहड़ी के जश्न के लिए खिले हुए रंगों की फ़ेस्टिव साड़ी या कुर्ती देखनी है। कृपया अभी उपलब्ध डिज़ाइन और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, লোহড়ি উৎসবের আনন্দ-আসরের জন্য উজ্জ্বল রঙের শাড়ি বা উৎসবের কুর্তি দেখতে চাই। এখন কী কী ডিজাইন ও দাম আছে একটু পাঠাবেন?',
  },
  'kali-puja': {
    en: 'Hello Sutapa, I am shopping for Kali Puja (Shyama Puja) sarees and matching fashion jewellery (Trendy AD, Gold-Plated or Oxidized). Could you please share available designs and colours on WhatsApp?',
    hi: 'नमस्ते सुतपा जी, मुझे काली पूजा (श्यामा पूजा) के लिए सुंदर साड़ियाँ और मैचिंग फ़ैशन ज्वेलरी देखनी हैं। कृपया अभी उपलब्ध डिज़ाइन और रंग भेज दें।',
    bn: 'নমস্কার সুতপাদি, কালীপূজা (শ্যামাপূজা)-র জন্য সুন্দর শাড়ি ও ম্যাচিং ফ্যাশন জুয়েলারি দেখতে চাই। এখন কী কী ডিজাইন ও রঙ আছে একটু পাঠাবেন?',
  },
  'kojagori-lakshmi-puja': {
    en: 'Hello Sutapa, I am looking for traditional sarees and graceful festive wear for Kojagori Lakshmi Puja. Could you please share available options and matching fashion jewellery?',
    hi: 'नमस्ते सुतपा जी, मुझे कोजागरी लक्ष्मी पूजा के लिए पारंपरिक साड़ियाँ और मैचिंग फ़ैशन ज्वेलरी देखनी हैं। कृपया अभी उपलब्ध डिज़ाइन और रंग भेज दें।',
    bn: 'নমস্কার সুতপাদি, কোজাগরী লক্ষ্মীপূজার জন্য ঐতিহ্যবাহী শাড়ি ও মানানসই ফ্যাশন জুয়েলারি দেখতে চাই। এখন কী কী ডিজাইন আছে ছবি পাঠাবেন?',
  },
  'basanta-utsav': {
    en: 'Hello Sutapa, I am exploring cheerful Basanta Utsav sarees, lightweight Bengali weaves and kurtis for spring celebrations. Could you please share available colours and designs?',
    hi: 'नमस्ते सुतपा जी, मुझे बसंत उत्सव के लिए खिलते रंगों की हल्की बंगाली साड़ियाँ, ताँत या कुर्तियाँ देखनी हैं। कृपया अभी उपलब्ध डिज़ाइन और रंग भेज दें।',
    bn: 'নমস্কার সুতপাদি, বসন্ত উৎসবের জন্য উজ্জ্বল রঙের হালকা বাংলার শাড়ি, তাঁত ও কুর্তি দেখতে চাই। এখন কী কী ডিজাইন ও রঙ আছে একটু পাঠাবেন?',
  },
};

export function buildFestivalWhatsAppMessage(
  festivalId: FestivalId,
  language: AppLanguage = 'en'
): string {
  const entry = FESTIVAL_WHATSAPP_MESSAGES[festivalId];
  return entry?.[language] || entry?.en || getLocalizedWhatsAppMessages(language).festiveGeneral;
}

export const COLOUR_MATCHING_WHATSAPP_MESSAGES: Record<
  SareeColourId,
  Record<AppLanguage, string>
> = {
  'red-maroon': {
    en: 'Hello Sutapa, I am wearing a Red / Maroon saree and looking for matching Trendy AD jewellery or festive earrings. Could you share available options and prices?',
    hi: 'नमस्ते सुतपा जी, मेरी लाल / मरून साड़ी के साथ मैचिंग ट्रेंडी एडी ज्वेलरी या फ़ेस्टिव इयररिंग्स चुननी हैं। कृपया उपलब्ध सेट व कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার লাল / মেরুন শাড়ির সাথে ম্যাচিং ট্রেন্ডি এডি জুয়েলারি বা উৎসবের দুল দেখতে চাই। এখন কী কী আছে ছবি ও দাম পাঠাবেন?',
  },
  green: {
    en: 'Hello Sutapa, I am styling a Green saree and need matching Trendy AD jewellery or contrast festive earrings. Could you suggest a few available pieces?',
    hi: 'नमस्ते सुतपा जी, मुझे अपनी हरी (Green) साड़ी के साथ मैचिंग ट्रेंडी एडी ज्वेलरी या सुंदर इयररिंग्स देखने हैं। कृपया कुछ उपलब्ध विकल्प भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার সবুজ শাড়ির সাথে ম্যাচিং ট্রেন্ডি এডি জুয়েলারি বা মানানসই দুল খুঁজছি। কিছু অপশনের ছবি ও দাম পাঠাবেন?',
  },
  'yellow-mustard': {
    en: 'Hello Sutapa, I have a Yellow / Mustard saree and would love jewellery suggestions for daytime or Haldi/Saraswati Puja celebrations. Could you share options?',
    hi: 'नमस्ते सुतपा जी, मेरी पीली / सरसों (Yellow / Mustard) साड़ी के साथ हल्दी, पूजा या दिन के फ़ंक्शन के लिए मैचिंग ज्वेलरी के विकल्प दिखा दें।',
    bn: 'নমস্কার সুতপাদি, আমার হলুদ / সরষে রঙের শাড়ির সাথে গায়ে হলুদ, পূজা বা দিনের অনুষ্ঠানের জন্য ম্যাচিং গয়নার কিছু অপশন পাঠাবেন?',
  },
  'blue-navy': {
    en: 'Hello Sutapa, I am planning to wear a Blue / Navy saree and looking for sparkling Trendy AD earrings or a crisp necklace set. Could you share available pieces?',
    hi: 'नमस्ते सुतपा जी, मेरी नीली / नेवी ब्लू साड़ी के साथ चमकदार ट्रेंडी एडी इयररिंग्स या नेकलेस सेट चुनने हैं। कृपया उपलब्ध डिज़ाइन भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার নীল / নেভি ব্লু শাড়ির সাথে ঝকঝকে ট্রেন্ডি এডি দুল বা নেকলেস সেট দেখতে চাই। এখন কী কী ডিজাইন আছে পাঠাবেন?',
  },
  pink: {
    en: 'Hello Sutapa, I am matching jewellery with my Pink saree (rose, magenta or blush tones). Could you share available Trendy AD sets or festive jhumkas with prices?',
    hi: 'नमस्ते सुतपा जी, मुझे अपनी गुलाबी / रानी पिंक साड़ी के साथ मैचिंग ट्रेंडी एडी सेट या झुमके देखने हैं। कृपया उपलब्ध विकल्प और कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার গোলাপি / রানি পিঙ্ক শাড়ির সাথে ম্যাচিং ট্রেন্ডি এডি সেট বা ঝুমকা দেখতে চাই। ছবি আর দাম একটু পাঠাবেন?',
  },
  black: {
    en: 'Hello Sutapa, I want to style a Black saree with sparkling Trendy AD jewellery or statement earrings. Could you share available sets and prices?',
    hi: 'नमस्ते सुतपा जी, मुझे अपनी काली (Black) साड़ी को चमकदार ट्रेंडी एडी ज्वेलरी या स्टेटमेंट इयररिंग्स के साथ सजाना है। कृपया उपलब्ध सेट व कीमतें भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার কালো শাড়ির সাথে ঝকঝকে ট্রেন্ডি এডি জুয়েলারি বা স্টেটমেন্ট দুল পরতে চাই। এখন কী কী সেট আছে ছবি ও দাম পাঠাবেন?',
  },
  'white-ivory': {
    en: 'Hello Sutapa, I have a White / Ivory saree and need matching festive or AD jewellery suggestions (happy to pair with red/traditional accents too). Can you share options?',
    hi: 'नमस्ते सुतपा जी, मेरी सफ़ेद / आइवरी साड़ी के साथ मैचिंग एडी ज्वेलरी या पारंपरिक एक्सेसरीज़ चुननी हैं। कृपया उपलब्ध विकल्प भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার সাদা / আইভরি শাড়ির সাথে মানানসই এডি জুয়েলারি বা উৎসবের গয়না দেখতে চাই। এখন কী কী অপশন আছে পাঠাবেন?',
  },
  purple: {
    en: 'Hello Sutapa, I am styling a Purple / Wine saree and looking for balanced sparkling Trendy AD earrings or necklace sets. Could you show me a few options?',
    hi: 'नमस्ते सुतपा जी, मेरी पर्पल / वाइन साड़ी के साथ मैचिंग चमकदार एडी इयररिंग्स या नेकलेस सेट देखने हैं। कृपया उपलब्ध डिज़ाइन भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার বেগুনি / ওয়াইন রঙের শাড়ির সাথে মানানসই ঝকঝকে এডি দুল বা নেকলেস সেট দেখতে চাই। কিছু অপশন পাঠাবেন?',
  },
  pastel: {
    en: 'Hello Sutapa, I have a Pastel saree (peach, mint, lavender or blush) and want delicate sparkling AD jewellery that does not overpower soft tones. Could you share options?',
    hi: 'नमस्ते सुतपा जी, मेरी हल्के पेस्टल रंग की साड़ी के साथ नाज़ुक और चमकदार एडी ज्वेलरी चुननी है जो रंग को निखारे। कृपया कुछ विकल्प भेज दें।',
    bn: 'নমস্কার সুতপাদি, আমার হালকা প্যাস্টেল রঙের শাড়ির সাথে সূক্ষ্ম ও ঝকঝকে এডি জুয়েলারি চাই যা রঙটাকে নরম রাখবে। কিছু অপশন পাঠাবেন?',
  },
  'multicoloured-prints': {
    en: 'Hello Sutapa, I have a Multicoloured / Printed saree and would love your help choosing versatile studs, drops or AD earrings that blend neatly without clutter.',
    hi: 'नमस्ते सुतपा जी, मेरी प्रिंटेड / बहुरंगी साड़ी के साथ संतुलित और सोबर मैचिंग इयररिंग्स या एडी स्टड्स चुनने हैं। कृपया कुछ विकल्प दिखा दें।',
    bn: 'নমস্কার সুতপাদি, আমার প্রিন্টেড / বহুরঙা শাড়ির সাথে ছিমছাম ও মানানসই স্টাড বা এডি দুল খুঁজছি। কী কী অপশন আছে একটু দেখাবেন?',
  },
};

export function buildColourMatchingWhatsAppMessage(
  colourId: SareeColourId,
  language: AppLanguage = 'en'
): string {
  const entry = COLOUR_MATCHING_WHATSAPP_MESSAGES[colourId];
  return (
    entry?.[language] ||
    entry?.en ||
    getLocalizedWhatsAppMessages(language).sareeJewelleryMatching
  );
}

export function getLocalizedWhatsAppMessages(
  language: AppLanguage = 'en'
): Record<keyof typeof WHATSAPP_MESSAGES, string> {
  if (language === 'hi') return WHATSAPP_MESSAGES_HI;
  if (language === 'bn') return WHATSAPP_MESSAGES_BN;
  return WHATSAPP_MESSAGES;
}

export function resolveWhatsAppMessage(context: WhatsAppEnquiryContext = {}): string {
  if (context.customMessage && context.customMessage.trim()) {
    return context.customMessage.trim();
  }

  const lang = resolveLang(context.language, context.pagePath);
  const messages = getLocalizedWhatsAppMessages(lang);

  switch (context.enquiryType) {
    case 'homepage':
    case 'latest_collection':
      return messages.hero;
    case 'latest_designs':
      return messages.latestDesigns;
    case 'shopping_assistance':
      return messages.shoppingAssistance;
    case 'whatsapp_updates_request':
      return messages.whatsappUpdatesRequest;
    case 'appointment_request':
      return buildAppointmentRequestMessage(context.categoryName, lang);
    case 'directions_assistance':
      return messages.directionsAssistance;
    case 'pre_visit_collection':
      return messages.preVisitCollection;
    case 'budget_assistance':
      return messages.budgetAssistance;
    case 'matching_jewellery':
    case 'styling':
    case 'occasion_enquiry':
      return messages.stylingAssistance;
    case 'budget_enquiry':
      return messages.floatingDesktop;
    case 'ad_jewellery':
      return messages.adJewellery;
    case 'wedding_guest_sarees':
      return messages.weddingGuestSarees;
    case 'haldi_outfit':
      return messages.haldiOutfit;
    case 'mehendi_outfit':
      return messages.mehendiOutfit;
    case 'sangeet_outfit':
      return messages.sangeetOutfit;
    case 'wedding_ceremony':
      return messages.weddingCeremony;
    case 'reception_sarees':
      return messages.receptionSarees;
    case 'wedding_jewellery':
      return messages.weddingJewellery;
    case 'wedding_budget_assistance':
      return messages.weddingBudgetAssistance;
    case 'festival_product_enquiry':
      return context.festivalId
        ? buildFestivalWhatsAppMessage(context.festivalId, lang)
        : messages.festiveGeneral;
    case 'festival_budget_assistance':
      return messages.festiveBudgetAssistance;
    case 'festival_jewellery_enquiry':
      return messages.festiveJewellery;
    case 'festival_updates_request':
      return messages.festiveUpdatesRequest;
    case 'outfit_matching':
      return messages.outfitMatching;
    case 'saree_jewellery_matching':
      return messages.sareeJewelleryMatching;
    case 'colour_matching':
      return context.selectedColourId
        ? buildColourMatchingWhatsAppMessage(context.selectedColourId, lang)
        : messages.sareeJewelleryMatching;
    case 'neckline_styling':
      return messages.necklineStyling;
    case 'kurti_jewellery_matching':
      return messages.kurtiJewelleryMatching;
    case 'jewellery_budget_assistance':
      return messages.jewelleryBudgetAssistance;
    case 'contact_fallback':
      return messages.contactFallback;
    case 'delivery_enquiry':
      return messages.deliveryEnquiry;
    case 'international_delivery_enquiry':
      return messages.internationalDeliveryEnquiry;
    case 'founder_consultation':
      return messages.founderConsultation;
    case 'youtube_product':
      return buildUniqueCollectionEnquiryMessage({
        videoId: context.videoId,
        videoTitle: context.videoTitle || context.videoTopic,
        watchUrl: context.watchUrl,
        language: lang,
      });
    case 'youtube_styling':
      return buildStyleWithSutapaEnquiryMessage({
        videoId: context.videoId,
        videoTitle: context.videoTitle || context.videoTopic,
        watchUrl: context.watchUrl,
        language: lang,
      });
    case 'youtube_similar_designs':
      return messages.uniqueCollectionFallback;
    case 'youtube_video':
      return buildYouTubeVideoEnquiryMessage({
        videoId: context.videoId,
        videoTitle: context.videoTitle,
        videoTopic: context.videoTopic,
        watchUrl: context.watchUrl,
        language: lang,
      });
    case 'similar_designs':
    case 'category_enquiry':
    case 'new_arrivals':
      if (context.categoryId) {
        return getCategoryWhatsAppTemplate(
          context.categoryId,
          context.categoryName,
          lang
        ).message;
      }
      return messages.latestArrivals;
    case 'product':
    case 'price':
    case 'product_availability':
    case 'product_video':
    case 'size_enquiry': {
      if (context.productName) {
        const productUrl =
          context.productUrl || getProductAnchorUrl(context.productName, lang);
        const codePart = context.productCode
          ? ` (Code: ${context.productCode})`
          : '';
        if (lang === 'hi') {
          return `नमस्ते सुतपा जी, मुझे आपकी वेबसाइट पर "${context.productName}"${codePart} पसंद आई। कृपया इसकी कीमत, उपलब्धता और एक छोटा वीडियो भेज दें।\n${productUrl}`;
        }
        if (lang === 'bn') {
          return `নমস্কার সুতপাদি, আপনাদের ওয়েবসাইটে "${context.productName}"${codePart} খুব ভালো লাগল। এর দাম, কী কী আছে আর একটা ছোট ভিডিও পাঠাবেন?\n${productUrl}`;
        }
        return `Hello Sutapa, I liked the ${context.productName}${codePart} on your website. Could you share its price, availability and a short video?\n${productUrl}`;
      }
      if (context.categoryId) {
        return getCategoryWhatsAppTemplate(
          context.categoryId,
          context.categoryName,
          lang
        ).message;
      }
      return messages.floatingDesktop;
    }
    case 'general':
    default:
      if (context.buttonPlacement === 'mobile_action_bar') {
        return messages.mobileActionBar;
      }
      if (context.buttonPlacement === 'contact_page') {
        return messages.contactPage;
      }
      if (context.buttonPlacement === 'homepage_final_cta') {
        return messages.homepageFinalCta;
      }
      return messages.floatingDesktop;
  }
}

/**
 * Generates an accessible click-to-chat wa.me URL with single URI encoding.
 */
export function buildWhatsAppUrl(
  input: string | WhatsAppEnquiryContext = {}
): string {
  const digits = getWhatsAppPhoneDigits();
  const rawMessage =
    typeof input === 'string'
      ? input
      : resolveWhatsAppMessage(input);

  // Encode raw UTF-8 text cleanly once (including Hindi & Bengali Unicode).
  const encodedText = encodeURIComponent(rawMessage).replace(/'/g, '%27');
  return `https://wa.me/${digits}?text=${encodedText}`;
}
