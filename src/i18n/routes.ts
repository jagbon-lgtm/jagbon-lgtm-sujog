export type AppLanguage = 'en' | 'hi' | 'bn';

export const SUPPORTED_LANGUAGES: readonly AppLanguage[] = ['en', 'hi', 'bn'] as const;

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: 'English',
  hi: 'हिन्दी',
  bn: 'বাংলা',
};

export const LANGUAGE_HREFLANG: Record<AppLanguage, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  bn: 'bn-IN',
};

export const LANGUAGE_OG_LOCALE: Record<AppLanguage, string> = {
  en: 'en_IN',
  hi: 'hi_IN',
  bn: 'bn_IN',
};

/**
 * All 19 canonical public routes translated across English (/), Hindi (/hi/*)
 * and Bengali (/bn/*) — 57 prerendered routes total.
 */
export const TRANSLATED_BASE_ROUTES = [
  '/',
  '/collections',
  '/traditional-indian-sarees',
  '/bengali-sarees',
  '/wedding-guest-sarees',
  '/festive-sarees',
  '/saree-jewellery-matching-guide',
  '/kurtis',
  '/cotton-kurtis',
  '/american-diamond-jewellery',
  '/gold-plated-jewellery',
  '/oxidized-jewellery',
  '/style-with-sutapa',
  '/unique-collection',
  '/our-inspiration',
  '/visit-us',
  '/delhi-ncr-shopping-delivery',
  '/contact-us',
  '/privacy-policy',
] as const;

export type TranslatedBaseRoute = (typeof TRANSLATED_BASE_ROUTES)[number];

export const ENGLISH_ONLY_ROUTES: readonly string[] = [] as const;

/**
 * Extracts active UI language cleanly from URL path without IP/browser redirects.
 */
export function getLanguageFromPath(pathname: string): AppLanguage {
  const clean = (pathname || '/').split('?')[0].split('#')[0];
  if (clean === '/hi' || clean.startsWith('/hi/')) return 'hi';
  if (clean === '/bn' || clean.startsWith('/bn/')) return 'bn';
  return 'en';
}

/**
 * Normalizes pathnames consistently:
 * - '/' stays '/'
 * - '/hi' or '/hi/' normalizes to '/hi/'
 * - '/bn' or '/bn/' normalizes to '/bn/'
 * - All other routes strip any trailing slash (e.g. '/hi/kurtis/' -> '/hi/kurtis')
 */
export function normalizeLanguageAwarePath(pathname: string): string {
  const pathOnly = (pathname || '/').split('?')[0].split('#')[0].trim();
  if (!pathOnly || pathOnly === '/') return '/';
  if (pathOnly === '/hi' || pathOnly === '/hi/') return '/hi/';
  if (pathOnly === '/bn' || pathOnly === '/bn/') return '/bn/';
  const stripped = pathOnly.endsWith('/') ? pathOnly.slice(0, -1) : pathOnly;
  return stripped || '/';
}

/**
 * Strips '/hi' or '/bn' prefix to reveal the base route path.
 */
export function stripLanguagePrefix(pathname: string): string {
  const normalized = normalizeLanguageAwarePath(pathname);
  if (normalized === '/hi/' || normalized === '/bn/') return '/';
  if (normalized.startsWith('/hi/')) return normalized.slice(3) || '/';
  if (normalized.startsWith('/bn/')) return normalized.slice(3) || '/';
  return normalized;
}

/**
 * Returns true if the base (unprefixed) route is one of the 6 commercial translated pages.
 */
export function isTranslatedBaseRoute(basePath: string): basePath is TranslatedBaseRoute {
  const stripped = stripLanguagePrefix(basePath);
  return (TRANSLATED_BASE_ROUTES as readonly string[]).includes(stripped);
}

/**
 * Maps a base route + target language to the canonical path, preserving any #fragment.
 */
export function resolveLocalizedLink(
  href: string,
  targetLanguage: AppLanguage
): { to: string; isEnglishOnlyDestination: boolean } {
  const [rawPath, hashPart] = href.split('#');
  const basePath = stripLanguagePrefix(rawPath || '/');
  const hashSuffix = hashPart ? `#${hashPart}` : '';

  if (targetLanguage === 'en') {
    return {
      to: `${basePath}${hashSuffix}`,
      isEnglishOnlyDestination: false,
    };
  }

  if (!isTranslatedBaseRoute(basePath)) {
    return {
      to: `${basePath}${hashSuffix}`,
      isEnglishOnlyDestination: true,
    };
  }

  const localizedPath =
    basePath === '/' ? `/${targetLanguage}/` : `/${targetLanguage}${basePath}`;

  return {
    to: `${localizedPath}${hashSuffix}`,
    isEnglishOnlyDestination: false,
  };
}

export interface LanguageSwitchTarget {
  lang: AppLanguage;
  label: string;
  to: string;
  isActive: boolean;
  fallsBackToHome: boolean;
}

/**
 * Computes exact switch links for English | हिन्दी | বাংলা on any route.
 * On the 6 English-only pages, Hindi/Bengali links point cleanly to /hi/ and /bn/.
 */
export function getLanguageSwitchTargets(
  currentPathname: string
): LanguageSwitchTarget[] {
  const activeLang = getLanguageFromPath(currentPathname);
  const basePath = stripLanguagePrefix(currentPathname);
  const hasTranslatedEquivalent = isTranslatedBaseRoute(basePath);

  return SUPPORTED_LANGUAGES.map((lang) => {
    if (lang === 'en') {
      return {
        lang,
        label: LANGUAGE_LABELS[lang],
        to: basePath,
        isActive: activeLang === 'en',
        fallsBackToHome: false,
      };
    }

    if (hasTranslatedEquivalent) {
      const target =
        basePath === '/' ? `/${lang}/` : `/${lang}${basePath}`;
      return {
        lang,
        label: LANGUAGE_LABELS[lang],
        to: target,
        isActive: activeLang === lang,
        fallsBackToHome: false,
      };
    }

    return {
      lang,
      label: LANGUAGE_LABELS[lang],
      to: `/${lang}/`,
      isActive: activeLang === lang,
      fallsBackToHome: true,
    };
  });
}
