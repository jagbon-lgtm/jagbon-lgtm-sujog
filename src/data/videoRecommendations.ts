import { CategoryLandingId } from './categoryLandingPages';
import { YouTubeFeedResponse, YouTubeFeedVideo } from './youtubeVideos';

export type VideoRecommendationTopic =
  | CategoryLandingId
  | 'wedding-guest-sarees'
  | 'festive-sarees'
  | 'saree-jewellery-matching-guide';

interface CategoryMatchRule {
  includePatterns: RegExp[];
  excludePatterns?: RegExp[];
}

const UNICODE_BOUNDARY_PREFIX = '(?<![\\p{L}\\p{N}_])';
const UNICODE_BOUNDARY_SUFFIX = '(?![\\p{L}\\p{N}_])';

function phrasePattern(phrase: string): RegExp {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  return new RegExp(
    `${UNICODE_BOUNDARY_PREFIX}${escaped}${UNICODE_BOUNDARY_SUFFIX}`,
    'iu'
  );
}

const AD_JEWELLERY_EXPLICIT_PATTERNS = [
  phrasePattern('american diamond'),
  phrasePattern('ad jewellery'),
  phrasePattern('ad jewelry'),
  phrasePattern('ad necklace'),
  phrasePattern('ad choker'),
  phrasePattern('ad earring'),
  phrasePattern('ad earrings'),
  phrasePattern('ad bangle'),
  phrasePattern('ad bracelet'),
  phrasePattern('ad pendant'),
  phrasePattern('ad set'),
  phrasePattern('cubic zirconia'),
  phrasePattern('diamond finish jewellery'),
  phrasePattern('एडी ज्वेलरी'),
  phrasePattern('अमेरिकन डायमंड'),
  phrasePattern('অ্যামেরিকান ডায়মন্ড'),
];

const GOLD_JEWELLERY_EXCLUSION_PATTERNS = [
  phrasePattern('gold jewellery'),
  phrasePattern('gold jewelry'),
  phrasePattern('gold plated'),
  phrasePattern('gold set'),
  phrasePattern('gold necklace'),
  phrasePattern('gold bangle'),
  phrasePattern('temple gold'),
  phrasePattern('22k gold'),
  phrasePattern('sonar goyna'),
  phrasePattern('সোনার গয়না'),
  phrasePattern('सोने के गहने'),
];

const CATEGORY_MATCH_RULES: Record<VideoRecommendationTopic, CategoryMatchRule> = {
  'traditional-indian-sarees': {
    includePatterns: [
      phrasePattern('saree'),
      phrasePattern('sarees'),
      phrasePattern('sari'),
      phrasePattern('साड़ी'),
      phrasePattern('সাড়ি'),
      phrasePattern('শাড়ি'),
      phrasePattern('bengali saree'),
      phrasePattern('dhakai jamdani'),
      phrasePattern('jamdani'),
      phrasePattern('जामदानी'),
      phrasePattern('জামদানি'),
      phrasePattern('tant saree'),
      phrasePattern('tant weave'),
      phrasePattern('taant saree'),
      phrasePattern('তাঁতের শাড়ি'),
      phrasePattern('তাঁত'),
      phrasePattern('tussar silk'),
      phrasePattern('tussar saree'),
      phrasePattern('banarasi'),
      phrasePattern('kanjeevaram'),
      phrasePattern('silk saree'),
      phrasePattern('linen saree'),
      phrasePattern('muslin saree'),
      phrasePattern('handloom saree'),
      phrasePattern('pallu drape'),
      phrasePattern('saree draping'),
      phrasePattern('saree styling'),
    ],
  },
  'bengali-sarees': {
    includePatterns: [
      phrasePattern('bengali saree'),
      phrasePattern('bengali sarees'),
      phrasePattern('bangla saree'),
      phrasePattern('tant'),
      phrasePattern('taant'),
      phrasePattern('তাঁত'),
      phrasePattern('তাঁতের শাড়ি'),
      phrasePattern('jamdani'),
      phrasePattern('dhakai'),
      phrasePattern('ঢাকাই'),
      phrasePattern('জামদানি'),
      phrasePattern('garad'),
      phrasePattern('baluchari'),
      phrasePattern('korial'),
      phrasePattern('puja saree'),
      phrasePattern('durga puja'),
      phrasePattern('poila boishakh'),
      phrasePattern('lal paar'),
      phrasePattern('শাড়ি'),
      phrasePattern('aathpoure'),
    ],
  },
  kurtis: {
    includePatterns: [
      phrasePattern('kurti'),
      phrasePattern('kurtis'),
      phrasePattern('kurta set'),
      phrasePattern('kurti set'),
      phrasePattern('cotton kurti'),
      phrasePattern('kalamkari kurti'),
      phrasePattern('printed kurti'),
      phrasePattern('कुर्ती'),
      phrasePattern('कुरती'),
      phrasePattern('कूर्ती'),
      phrasePattern('কুর্তি'),
      phrasePattern('women tunic'),
    ],
  },
  'cotton-kurtis': {
    // Require cotton + garment cue OR unambiguous cotton-kurti craft cues;
    // never match bare "cotton" alone (e.g. "cotton saree" must NOT match cotton-kurtis).
    includePatterns: [
      phrasePattern('cotton kurti'),
      phrasePattern('cotton kurtis'),
      phrasePattern('pure cotton kurti'),
      phrasePattern('summer cotton kurti'),
      phrasePattern('mulmul kurti'),
      phrasePattern('malmal kurti'),
      phrasePattern('kalamkari kurti'),
      phrasePattern('handblock kurti'),
      phrasePattern('block print kurti'),
      phrasePattern('office wear kurti'),
      phrasePattern('सूती कुर्ती'),
      phrasePattern('कॉटन कुर्ती'),
      phrasePattern('সুতির কুর্তি'),
    ],
  },
  'american-diamond-jewellery': {
    includePatterns: AD_JEWELLERY_EXPLICIT_PATTERNS,
    excludePatterns: GOLD_JEWELLERY_EXCLUSION_PATTERNS,
  },
  'gold-plated-jewellery': {
    includePatterns: [
      phrasePattern('gold plated'),
      phrasePattern('gold-plated'),
      phrasePattern('gold plated jewellery'),
      phrasePattern('gold-plated jewellery'),
      phrasePattern('gold tone jewellery'),
      phrasePattern('gold-tone jewellery'),
      phrasePattern('gold finish jewellery'),
      phrasePattern('गोल्ड प्लेटेड'),
      phrasePattern('গোল্ড প্লেটেড'),
    ],
  },
  'oxidized-jewellery': {
    includePatterns: [
      phrasePattern('oxidized'),
      phrasePattern('oxidised'),
      phrasePattern('oxidized jewellery'),
      phrasePattern('oxidised jewellery'),
      phrasePattern('oxidized necklace'),
      phrasePattern('oxidised necklace'),
      phrasePattern('ऑक्सिडाइज्ड'),
      phrasePattern('অক্সিডাইজড'),
    ],
  },
  'wedding-guest-sarees': {
    includePatterns: [
      phrasePattern('wedding'),
      phrasePattern('wedding saree'),
      phrasePattern('wedding sarees'),
      phrasePattern('wedding guest'),
      phrasePattern('reception saree'),
      phrasePattern('haldi'),
      phrasePattern('mehendi'),
      phrasePattern('mehndi'),
      phrasePattern('sangeet'),
      phrasePattern('saree styling'),
      phrasePattern('saree draping'),
      phrasePattern('pallu drape'),
      phrasePattern('festive saree'),
      phrasePattern('silk saree'),
      phrasePattern('tussar'),
      phrasePattern('jamdani'),
      phrasePattern('banarasi'),
      ...AD_JEWELLERY_EXPLICIT_PATTERNS,
      phrasePattern('शादी'),
      phrasePattern('वेडिंग साड़ी'),
      phrasePattern('हल्दी'),
      phrasePattern('मेहंदी'),
      phrasePattern('संगीत'),
      phrasePattern('रिसेप्शन'),
      phrasePattern('दुल्हन की सहेली'),
      phrasePattern('বিয়ে'),
      phrasePattern('বিয়েবাড়ি'),
      phrasePattern('বিয়ের শাড়ি'),
      phrasePattern('গায়ে হলুদ'),
      phrasePattern('মেহেন্দি'),
      phrasePattern('সংগীত'),
      phrasePattern('রিসেপশন'),
      phrasePattern('বৌভাত'),
    ],
    excludePatterns: GOLD_JEWELLERY_EXCLUSION_PATTERNS,
  },
  'festive-sarees': {
    includePatterns: [
      phrasePattern('festive'),
      phrasePattern('festival'),
      phrasePattern('festive saree'),
      phrasePattern('festive sarees'),
      phrasePattern('festive kurti'),
      phrasePattern('festive kurtis'),
      phrasePattern('puja saree'),
      phrasePattern('diwali'),
      phrasePattern('deepawali'),
      phrasePattern('karwa chauth'),
      phrasePattern('karva chauth'),
      phrasePattern('durga puja'),
      phrasePattern('ashtami'),
      phrasePattern('sindoor khela'),
      phrasePattern('navratri'),
      phrasePattern('raksha bandhan'),
      phrasePattern('rakhi'),
      phrasePattern('teej'),
      phrasePattern('hariyali teej'),
      phrasePattern('hartalika teej'),
      phrasePattern('saraswati puja'),
      phrasePattern('basant panchami'),
      phrasePattern('poila boishakh'),
      phrasePattern('noboborsho'),
      phrasePattern('kali puja'),
      phrasePattern('kojagori lakshmi puja'),
      phrasePattern('basanta utsav'),
      phrasePattern('lohri'),
      phrasePattern('garad'),
      phrasePattern('jamdani'),
      phrasePattern('tant saree'),
      phrasePattern('त्योहार'),
      phrasePattern('फ़ेस्टिव'),
      phrasePattern('दिवाली'),
      phrasePattern('करवा चौथ'),
      phrasePattern('दुर्गा पूजा'),
      phrasePattern('नवरात्रि'),
      phrasePattern('रक्षाबंधन'),
      phrasePattern('तीज'),
      phrasePattern('सरस्वती पूजा'),
      phrasePattern('पोइला बोइशाख'),
      phrasePattern('काली पूजा'),
      phrasePattern('कोजागरी लक्ष्मी पूजा'),
      phrasePattern('बसंत उत्सव'),
      phrasePattern('लोहड़ी'),
      phrasePattern('উৎসব'),
      phrasePattern('দুর্গাপূজা'),
      phrasePattern('দুর্গাপুজো'),
      phrasePattern('দিওয়ালি'),
      phrasePattern('কালীপূজা'),
      phrasePattern('নবরাত্রি'),
      phrasePattern('সরস্বতী পূজা'),
      phrasePattern('পয়লা বৈশাখ'),
      phrasePattern('পহেলা বৈশাখ'),
      phrasePattern('নববর্ষ'),
      phrasePattern('কোজাগরী লক্ষ্মীপূজা'),
      phrasePattern('বসন্ত উৎসব'),
    ],
    excludePatterns: [
      ...GOLD_JEWELLERY_EXCLUSION_PATTERNS,
      phrasePattern('wedding guest'),
      phrasePattern('bridal'),
      phrasePattern('haldi'),
      phrasePattern('mehendi'),
      phrasePattern('mehndi'),
      phrasePattern('sangeet'),
      phrasePattern('reception'),
      phrasePattern('शादी में मेहमान'),
      phrasePattern('हल्दी'),
      phrasePattern('मेहंदी'),
      phrasePattern('गाয়ে হলুদ'),
      phrasePattern('রিসেপশন'),
    ],
  },
  'saree-jewellery-matching-guide': {
    includePatterns: [
      ...AD_JEWELLERY_EXPLICIT_PATTERNS,
      phrasePattern('jewellery matching'),
      phrasePattern('jewelry matching'),
      phrasePattern('matching jewellery'),
      phrasePattern('matching jewelry'),
      phrasePattern('saree styling'),
      phrasePattern('saree draping'),
      phrasePattern('style with sutapa'),
      phrasePattern('jewellery'),
      phrasePattern('jewelry'),
      phrasePattern('choker'),
      phrasePattern('necklace'),
      phrasePattern('jhumka'),
      phrasePattern('jhumkas'),
      phrasePattern('earrings'),
      phrasePattern('bangles'),
      phrasePattern('accessories'),
      phrasePattern('blouse'),
      phrasePattern('neckline'),
      phrasePattern('ज्वेलरी'),
      phrasePattern('स्टाइलिंग'),
      phrasePattern('ड्रेपिंग'),
      phrasePattern('गहने'),
      phrasePattern('झुमका'),
      phrasePattern('नेकलेस'),
      phrasePattern('गয়না'),
      phrasePattern('জুয়েলারি'),
      phrasePattern('স্টাইলিং'),
      phrasePattern('ড্রেপিং'),
      phrasePattern('নেকলেস'),
      phrasePattern('ঝুমকা'),
    ],
    excludePatterns: GOLD_JEWELLERY_EXCLUSION_PATTERNS,
  },
};

export function doesVideoMatchCategory(
  video: Pick<YouTubeFeedVideo, 'title' | 'description'>,
  categoryId: VideoRecommendationTopic
): boolean {
  const rule = CATEGORY_MATCH_RULES[categoryId];
  if (!rule) return false;

  const haystack = `${video.title} ${video.description || ''}`.trim();
  if (!haystack) return false;

  const hasExplicitInclude = rule.includePatterns.some((pattern) =>
    pattern.test(haystack)
  );
  if (!hasExplicitInclude) return false;

  // Guard AD Jewellery specifically against gold jewellery crossovers unless explicitly AD jewellery
  if (categoryId === 'american-diamond-jewellery' && rule.excludePatterns) {
    const mentionsGoldOnly = rule.excludePatterns.some((p) => p.test(haystack));
    const hasExplicitAdBrand =
      phrasePattern('american diamond').test(haystack) ||
      phrasePattern('ad jewellery').test(haystack) ||
      phrasePattern('ad jewelry').test(haystack);
    if (mentionsGoldOnly && !hasExplicitAdBrand) {
      return false;
    }
  }

  // On Wedding Guest Sarees, exclude gold-only jewellery videos unless paired with saree/AD styling cues
  if (categoryId === 'wedding-guest-sarees' && rule.excludePatterns) {
    const mentionsGoldOnly = rule.excludePatterns.some((p) => p.test(haystack));
    const hasExplicitAdBrand = AD_JEWELLERY_EXPLICIT_PATTERNS.some((p) =>
      p.test(haystack)
    );
    const hasSareeStylingCue =
      phrasePattern('saree').test(haystack) ||
      phrasePattern('sarees').test(haystack) ||
      phrasePattern('साड़ी').test(haystack) ||
      phrasePattern('শাড়ি').test(haystack);
    if (mentionsGoldOnly && !hasExplicitAdBrand && !hasSareeStylingCue) {
      return false;
    }
  }

  // On Festive Sarees, exclude wedding-only or gold-only items unless they explicitly name a festival
  if (categoryId === 'festive-sarees' && rule.excludePatterns) {
    const hasExcludedWeddingOrGold = rule.excludePatterns.some((p) => p.test(haystack));
    const hasNamedFestivalCue = [
      'diwali',
      'deepawali',
      'karwa chauth',
      'karva chauth',
      'durga puja',
      'ashtami',
      'navratri',
      'raksha bandhan',
      'teej',
      'saraswati puja',
      'poila boishakh',
      'noboborsho',
      'kali puja',
      'kojagori lakshmi puja',
      'basanta utsav',
      'lohri',
      'festive',
      'festival',
      'दिवाली',
      'करवा चौथ',
      'दुर्गा पूजा',
      'নবরাত্রি',
      'দুর্গাপুজো',
      'দুর্গাপূজা',
      'সরস্বতী পূজা',
      'পয়লা বৈশাখ',
      'কালীপূজা',
      'কোজাগরী লক্ষ্মীপূজা',
      'বসন্ত উৎসব',
    ].some((kw) => phrasePattern(kw).test(haystack));

    if (hasExcludedWeddingOrGold && !hasNamedFestivalCue) {
      return false;
    }
  }

  // On Saree & Jewellery Matching Guide, exclude gold-only jewellery videos unless paired with AD or saree styling cues
  if (categoryId === 'saree-jewellery-matching-guide' && rule.excludePatterns) {
    const mentionsGoldOnly = rule.excludePatterns.some((p) => p.test(haystack));
    const hasExplicitAdBrand = AD_JEWELLERY_EXPLICIT_PATTERNS.some((p) =>
      p.test(haystack)
    );
    const hasStylingOrSareeCue =
      phrasePattern('saree').test(haystack) ||
      phrasePattern('sarees').test(haystack) ||
      phrasePattern('styling').test(haystack) ||
      phrasePattern('style with sutapa').test(haystack) ||
      phrasePattern('matching').test(haystack) ||
      phrasePattern('साड़ी').test(haystack) ||
      phrasePattern('शাড়ি').test(haystack);
    if (mentionsGoldOnly && !hasExplicitAdBrand && !hasStylingOrSareeCue) {
      return false;
    }
  }

  return true;
}

/**
 * Selects up to 3 confident, non-duplicated video recommendations for a category or styling guide page.
 * Defaults to collectionVideos first, or styleVideos first when prioritizePlaylist is 'style_with_sutapa'.
 */
export function selectCategoryRecommendedVideos(
  feed: Pick<YouTubeFeedResponse, 'collectionVideos' | 'styleVideos'>,
  categoryId: VideoRecommendationTopic,
  limit = 3,
  prioritizePlaylist: 'collection' | 'style_with_sutapa' = 'collection'
): YouTubeFeedVideo[] {
  const orderedPool =
    prioritizePlaylist === 'style_with_sutapa'
      ? [...feed.styleVideos, ...feed.collectionVideos]
      : [...feed.collectionVideos, ...feed.styleVideos];
  const seenIds = new Set<string>();
  const matches: YouTubeFeedVideo[] = [];

  for (const video of orderedPool) {
    if (seenIds.has(video.videoId)) continue;
    if (!doesVideoMatchCategory(video, categoryId)) continue;
    seenIds.add(video.videoId);
    matches.push(video);
    if (matches.length >= limit) break;
  }

  return matches;
}
