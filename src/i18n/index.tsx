import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';
import { enTranslations } from './en';
import {
  AppLanguage,
  LanguageSwitchTarget,
  getLanguageFromPath,
  getLanguageSwitchTargets,
  resolveLocalizedLink,
} from './routes';
import { TranslationDictionary } from './types';

export * from './routes';
export * from './types';
export { enTranslations } from './en';

const localeCache: Partial<Record<AppLanguage, TranslationDictionary>> = {
  en: enTranslations,
};

const pendingLoads: Partial<Record<AppLanguage, Promise<TranslationDictionary>>> = {};

export async function ensureLocaleLoaded(
  language: AppLanguage
): Promise<TranslationDictionary> {
  const cached = localeCache[language];
  if (cached) return cached;

  const inflight = pendingLoads[language];
  if (inflight) return inflight;

  const loaderPromise =
    language === 'hi'
      ? import('./hi').then((mod) => {
          localeCache.hi = mod.hiTranslations;
          return mod.hiTranslations;
        })
      : language === 'bn'
        ? import('./bn').then((mod) => {
            localeCache.bn = mod.bnTranslations;
            return mod.bnTranslations;
          })
        : Promise.resolve(enTranslations);

  pendingLoads[language] = loaderPromise;

  try {
    return await loaderPromise;
  } finally {
    delete pendingLoads[language];
  }
}

export async function ensureLocaleLoadedForPath(
  pathname: string
): Promise<TranslationDictionary> {
  const language = getLanguageFromPath(pathname);
  return ensureLocaleLoaded(language);
}

export function preloadLocale(language: AppLanguage): void {
  if (localeCache[language] || pendingLoads[language]) return;
  void ensureLocaleLoaded(language);
}

export function getCachedTranslation(language: AppLanguage): TranslationDictionary {
  return localeCache[language] || enTranslations;
}

interface LanguageContextValue {
  language: AppLanguage;
  t: TranslationDictionary;
  isReadyForLanguage: boolean;
  localizeHref: (href: string) => {
    to: string;
    isEnglishOnlyDestination: boolean;
  };
  getSwitchTargets: (pathnameOverride?: string) => LanguageSwitchTarget[];
  preloadLanguage: (lang: AppLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  t: enTranslations,
  isReadyForLanguage: true,
  localizeHref: (href: string) => resolveLocalizedLink(href, 'en'),
  getSwitchTargets: (pathnameOverride?: string) =>
    getLanguageSwitchTargets(pathnameOverride || '/'),
  preloadLanguage: () => undefined,
});

export const LanguageProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const location = useLocation();
  const language = getLanguageFromPath(location.pathname);

  const [, setVersion] = useState(0);

  useEffect(() => {
    if (localeCache[language]) return;
    let active = true;
    void ensureLocaleLoaded(language).then(() => {
      if (active) {
        setVersion((v) => v + 1);
      }
    });
    return () => {
      active = false;
    };
  }, [language]);

  const dictionary = localeCache[language] || enTranslations;
  const isReadyForLanguage = Boolean(localeCache[language]);

  const localizeHref = useCallback(
    (href: string) => resolveLocalizedLink(href, language),
    [language]
  );

  const getSwitchTargetsForPath = useCallback(
    (pathnameOverride?: string) =>
      getLanguageSwitchTargets(pathnameOverride || location.pathname),
    [location.pathname]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      t: dictionary,
      isReadyForLanguage,
      localizeHref,
      getSwitchTargets: getSwitchTargetsForPath,
      preloadLanguage: preloadLocale,
    }),
    [language, dictionary, isReadyForLanguage, localizeHref, getSwitchTargetsForPath]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
