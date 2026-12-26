import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, LANGUAGE_OG_LOCALE, getLanguageFromPath, useLanguage } from './i18n';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileActionBar } from './components/MobileActionBar';
import { ConsentBanner } from './components/ConsentBanner';
import { Home } from './pages/Home';
import { Collections } from './pages/Collections';
import { TraditionalIndianSarees } from './pages/TraditionalIndianSarees';
import { BengaliSarees } from './pages/BengaliSarees';
import { WeddingGuestSarees } from './pages/WeddingGuestSarees';
import { FestiveSarees } from './pages/FestiveSarees';
import { SareeJewelleryMatchingGuide } from './pages/SareeJewelleryMatchingGuide';
import { AmericanDiamondJewellery } from './pages/AmericanDiamondJewellery';
import { GoldPlatedJewellery } from './pages/GoldPlatedJewellery';
import { OxidizedJewellery } from './pages/OxidizedJewellery';
import { Kurtis } from './pages/Kurtis';
import { CottonKurtis } from './pages/CottonKurtis';
import { OurInspiration } from './pages/OurInspiration';
import { VisitUs } from './pages/VisitUs';
import { DelhiNcrShoppingDelivery } from './pages/DelhiNcrShoppingDelivery';
import { ContactUs } from './pages/ContactUs';
import { StyleWithSutapa } from './pages/StyleWithSutapa';
import { UniqueCollection } from './pages/UniqueCollection';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { NotFound } from './pages/NotFound';
import {
  bootstrapAnalyticsRuntime,
  trackPageView,
} from './analytics/ga4Adapter';
import {
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_NAME,
  NOT_FOUND_SEO,
  buildStructuredDataGraph,
  getAlternateHreflangsForRoute,
  getAlternateOgLocales,
  getRouteSEO,
} from './seo/seoConfig';
import { getVisibleFaqsForRoute } from './seo/faqSchema';

const PrivacyModal = lazy(() =>
  import('./components/PrivacyModal').then((module) => ({
    default: module.PrivacyModal,
  }))
);

export const HINDI_FONT_LINK_ID = 'sujog-hi-font';
export const HINDI_FONT_STYLESHEET_URL =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap';

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeHeadElement(selector: string) {
  const existing = document.head.querySelectorAll(selector);
  existing.forEach((node) => node.remove());
}

// SEO Manager Component to synchronize document <head> metadata & lang on client-side navigation
const SEOManager: React.FC = () => {
  const location = useLocation();
  const { t, isReadyForLanguage } = useLanguage();

  useEffect(() => {
    const routeSEO = getRouteSEO(location.pathname);
    const activeLang = routeSEO
      ? routeSEO.lang
      : getLanguageFromPath(location.pathname);

    document.documentElement.lang = activeLang;

    // Load Devanagari webfont strictly when browsing Hindi routes
    const existingHindiFontLink = document.getElementById(HINDI_FONT_LINK_ID);
    if (activeLang === 'hi') {
      if (!existingHindiFontLink) {
        const fontLink = document.createElement('link');
        fontLink.id = HINDI_FONT_LINK_ID;
        fontLink.rel = 'stylesheet';
        fontLink.href = HINDI_FONT_STYLESHEET_URL;
        document.head.appendChild(fontLink);
      }
    } else if (existingHindiFontLink) {
      existingHindiFontLink.remove();
    }

    // Clear previous hreflang alternates & alternate locales before re-syncing
    removeHeadElement('link[rel="alternate"][hreflang]');
    removeHeadElement('meta[property="og:locale:alternate"]');

    if (!routeSEO) {
      document.title = NOT_FOUND_SEO.title;
      upsertMetaTag('name', 'description', NOT_FOUND_SEO.description);
      upsertMetaTag('name', 'robots', 'noindex, nofollow');

      removeHeadElement('link[rel="canonical"]');
      removeHeadElement('#sujog-structured-data');

      upsertMetaTag('property', 'og:title', NOT_FOUND_SEO.title);
      upsertMetaTag('property', 'og:description', NOT_FOUND_SEO.description);
      upsertMetaTag('property', 'og:type', NOT_FOUND_SEO.ogType);
      upsertMetaTag('property', 'og:site_name', SITE_NAME);
      upsertMetaTag('property', 'og:image', NOT_FOUND_SEO.ogImage);
      upsertMetaTag('property', 'og:image:type', 'image/jpeg');
      upsertMetaTag('property', 'og:image:width', String(DEFAULT_OG_IMAGE_WIDTH));
      upsertMetaTag('property', 'og:image:height', String(DEFAULT_OG_IMAGE_HEIGHT));
      upsertMetaTag('property', 'og:image:alt', NOT_FOUND_SEO.ogImageAlt);
      upsertMetaTag('property', 'og:locale', LANGUAGE_OG_LOCALE[activeLang]);
      removeHeadElement('meta[property="og:url"]');

      upsertMetaTag('name', 'twitter:card', 'summary_large_image');
      upsertMetaTag('name', 'twitter:title', NOT_FOUND_SEO.title);
      upsertMetaTag('name', 'twitter:description', NOT_FOUND_SEO.description);
      upsertMetaTag('name', 'twitter:image', NOT_FOUND_SEO.ogImage);
      upsertMetaTag('name', 'twitter:image:alt', NOT_FOUND_SEO.ogImageAlt);
      return;
    }

    document.title = routeSEO.title;
    upsertMetaTag('name', 'description', routeSEO.description);
    removeHeadElement('meta[name="robots"]');

    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', routeSEO.canonicalUrl);

    const alternates = getAlternateHreflangsForRoute(routeSEO);
    for (const alt of alternates) {
      const linkEl = document.createElement('link');
      linkEl.setAttribute('rel', 'alternate');
      linkEl.setAttribute('hreflang', alt.hreflang);
      linkEl.setAttribute('href', alt.href);
      document.head.appendChild(linkEl);
    }

    upsertMetaTag('property', 'og:title', routeSEO.title);
    upsertMetaTag('property', 'og:description', routeSEO.description);
    upsertMetaTag('property', 'og:url', routeSEO.canonicalUrl);
    upsertMetaTag('property', 'og:type', routeSEO.ogType);
    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:image', routeSEO.ogImage);
    upsertMetaTag('property', 'og:image:type', 'image/jpeg');
    upsertMetaTag('property', 'og:image:width', String(DEFAULT_OG_IMAGE_WIDTH));
    upsertMetaTag('property', 'og:image:height', String(DEFAULT_OG_IMAGE_HEIGHT));
    upsertMetaTag('property', 'og:image:alt', routeSEO.ogImageAlt);
    upsertMetaTag('property', 'og:locale', routeSEO.ogLocale);

    for (const altLocale of getAlternateOgLocales(routeSEO)) {
      const metaEl = document.createElement('meta');
      metaEl.setAttribute('property', 'og:locale:alternate');
      metaEl.setAttribute('content', altLocale);
      document.head.appendChild(metaEl);
    }

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', routeSEO.title);
    upsertMetaTag('name', 'twitter:description', routeSEO.description);
    upsertMetaTag('name', 'twitter:image', routeSEO.ogImage);
    upsertMetaTag('name', 'twitter:image:alt', routeSEO.ogImageAlt);

    const faqItems = isReadyForLanguage
      ? getVisibleFaqsForRoute(routeSEO.path, t)
      : undefined;
    const schemaJson = JSON.stringify(buildStructuredDataGraph(routeSEO, faqItems));
    let ldJsonEl = document.getElementById('sujog-structured-data');
    if (!ldJsonEl) {
      ldJsonEl = document.createElement('script');
      ldJsonEl.setAttribute('id', 'sujog-structured-data');
      ldJsonEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(ldJsonEl);
    }
    ldJsonEl.textContent = schemaJson;
  }, [location.pathname, isReadyForLanguage, t]);

  return null;
};

const AnalyticsManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    return bootstrapAnalyticsRuntime(location.pathname);
  }, []);

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return null;
};

export const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <>
      <SEOManager />
      <AnalyticsManager />
      <div className="flex flex-col min-h-screen bg-[#FAF7F2] font-sans antialiased text-[#2D3748] overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#0F2C27] focus:text-[#FAF7F2] focus:border focus:border-[#C5A059] focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-hidden focus:ring-2 focus:ring-[#C5A059]"
        >
          {t.chrome.skipToMainContent}
        </a>
        <Navbar />
        <ConsentBanner onOpenPrivacy={() => setIsPrivacyOpen(true)} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-hidden">
          <Routes>
            {/* English routes (19) */}
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route
              path="/traditional-indian-sarees"
              element={<TraditionalIndianSarees />}
            />
            <Route path="/bengali-sarees" element={<BengaliSarees />} />
            <Route
              path="/wedding-guest-sarees"
              element={<WeddingGuestSarees />}
            />
            <Route path="/festive-sarees" element={<FestiveSarees />} />
            <Route
              path="/saree-jewellery-matching-guide"
              element={<SareeJewelleryMatchingGuide />}
            />
            <Route
              path="/american-diamond-jewellery"
              element={<AmericanDiamondJewellery />}
            />
            <Route
              path="/gold-plated-jewellery"
              element={<GoldPlatedJewellery />}
            />
            <Route
              path="/oxidized-jewellery"
              element={<OxidizedJewellery />}
            />
            <Route path="/kurtis" element={<Kurtis />} />
            <Route path="/cotton-kurtis" element={<CottonKurtis />} />
            <Route path="/style-with-sutapa" element={<StyleWithSutapa />} />
            <Route path="/unique-collection" element={<UniqueCollection />} />
            <Route path="/our-inspiration" element={<OurInspiration />} />
            <Route path="/visit-us" element={<VisitUs />} />
            <Route
              path="/delhi-ncr-shopping-delivery"
              element={<DelhiNcrShoppingDelivery />}
            />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy onOpenPrivacy={() => setIsPrivacyOpen(true)} />}
            />

            {/* Hindi routes (19) */}
            <Route path="/hi" element={<Home />} />
            <Route path="/hi/" element={<Home />} />
            <Route path="/hi/collections" element={<Collections />} />
            <Route
              path="/hi/traditional-indian-sarees"
              element={<TraditionalIndianSarees />}
            />
            <Route path="/hi/bengali-sarees" element={<BengaliSarees />} />
            <Route
              path="/hi/wedding-guest-sarees"
              element={<WeddingGuestSarees />}
            />
            <Route path="/hi/festive-sarees" element={<FestiveSarees />} />
            <Route
              path="/hi/saree-jewellery-matching-guide"
              element={<SareeJewelleryMatchingGuide />}
            />
            <Route path="/hi/kurtis" element={<Kurtis />} />
            <Route path="/hi/cotton-kurtis" element={<CottonKurtis />} />
            <Route
              path="/hi/american-diamond-jewellery"
              element={<AmericanDiamondJewellery />}
            />
            <Route
              path="/hi/gold-plated-jewellery"
              element={<GoldPlatedJewellery />}
            />
            <Route
              path="/hi/oxidized-jewellery"
              element={<OxidizedJewellery />}
            />
            <Route path="/hi/style-with-sutapa" element={<StyleWithSutapa />} />
            <Route path="/hi/unique-collection" element={<UniqueCollection />} />
            <Route path="/hi/our-inspiration" element={<OurInspiration />} />
            <Route path="/hi/visit-us" element={<VisitUs />} />
            <Route
              path="/hi/delhi-ncr-shopping-delivery"
              element={<DelhiNcrShoppingDelivery />}
            />
            <Route path="/hi/contact-us" element={<ContactUs />} />
            <Route
              path="/hi/privacy-policy"
              element={<PrivacyPolicy onOpenPrivacy={() => setIsPrivacyOpen(true)} />}
            />

            {/* Bengali routes (19) */}
            <Route path="/bn" element={<Home />} />
            <Route path="/bn/" element={<Home />} />
            <Route path="/bn/collections" element={<Collections />} />
            <Route
              path="/bn/traditional-indian-sarees"
              element={<TraditionalIndianSarees />}
            />
            <Route path="/bn/bengali-sarees" element={<BengaliSarees />} />
            <Route
              path="/bn/wedding-guest-sarees"
              element={<WeddingGuestSarees />}
            />
            <Route path="/bn/festive-sarees" element={<FestiveSarees />} />
            <Route
              path="/bn/saree-jewellery-matching-guide"
              element={<SareeJewelleryMatchingGuide />}
            />
            <Route path="/bn/kurtis" element={<Kurtis />} />
            <Route path="/bn/cotton-kurtis" element={<CottonKurtis />} />
            <Route
              path="/bn/american-diamond-jewellery"
              element={<AmericanDiamondJewellery />}
            />
            <Route
              path="/bn/gold-plated-jewellery"
              element={<GoldPlatedJewellery />}
            />
            <Route
              path="/bn/oxidized-jewellery"
              element={<OxidizedJewellery />}
            />
            <Route path="/bn/style-with-sutapa" element={<StyleWithSutapa />} />
            <Route path="/bn/unique-collection" element={<UniqueCollection />} />
            <Route path="/bn/our-inspiration" element={<OurInspiration />} />
            <Route path="/bn/visit-us" element={<VisitUs />} />
            <Route
              path="/bn/delhi-ncr-shopping-delivery"
              element={<DelhiNcrShoppingDelivery />}
            />
            <Route path="/bn/contact-us" element={<ContactUs />} />
            <Route
              path="/bn/privacy-policy"
              element={<PrivacyPolicy onOpenPrivacy={() => setIsPrivacyOpen(true)} />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer onOpenPrivacy={() => setIsPrivacyOpen(true)} />
        <FloatingWhatsApp />
        <MobileActionBar />
        {isPrivacyOpen && (
          <Suspense fallback={null}>
            <PrivacyModal
              isOpen={isPrivacyOpen}
              onClose={() => setIsPrivacyOpen(false)}
            />
          </Suspense>
        )}
      </div>
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </BrowserRouter>
  );
}
