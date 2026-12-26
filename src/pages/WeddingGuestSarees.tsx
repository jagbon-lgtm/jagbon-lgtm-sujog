import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Gem,
  MapPin,
  Phone,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import { getRouteSEO } from '../seo/seoConfig';
import {
  WEDDING_FUNCTIONS_CONFIG,
  WEDDING_GUEST_PAGE_MEDIA,
} from '../data/weddingGuestSarees';
import { trackConversionEvent } from '../utils/conversionEvents';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { BoutiqueAppointmentAction } from '../components/BoutiqueAppointmentAction';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryVideoRecommendations } from '../components/CategoryVideoRecommendations';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WinterSaleNotice } from '../components/WinterSaleNotice';

function renderWithSujogCinzel(
  text: string,
  extraClassName = ''
): React.ReactNode {
  if (!text.includes('SUJOG')) return text;
  const parts = text.split('SUJOG');
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className={`font-cinzel ${extraClassName}`.trim()}>SUJOG</span>
      )}
    </React.Fragment>
  ));
}

export const WeddingGuestSarees: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const copy = t.weddingGuestSarees;
  const common = t.chrome.common;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const routeSeo =
    getRouteSEO(location.pathname) || getRouteSEO('/wedding-guest-sarees');
  const activeRoutePath = localizeHref('/wedding-guest-sarees').to;
  const traditionalSareesTarget = localizeHref('/traditional-indian-sarees');
  const adJewelleryTarget = localizeHref('/american-diamond-jewellery');
  const goldPlatedJewelleryTarget = localizeHref('/gold-plated-jewellery');
  const oxidizedJewelleryTarget = localizeHref('/oxidized-jewellery');
  const jewelleryComparisonTarget = localizeHref(
    '/saree-jewellery-matching-guide#jewellery-comparison'
  );
  const visitUsTarget = localizeHref('/visit-us');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const functionMessageMap: Record<string, string> = {
    haldi: localizedMessages.haldiOutfit,
    mehendi: localizedMessages.mehendiOutfit,
    sangeet: localizedMessages.sangeetOutfit,
    wedding_ceremony: localizedMessages.weddingCeremony,
    reception: localizedMessages.receptionSarees,
  };

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* ==========================================
          1. HERO SECTION (WEDDING GUEST COMMERCIAL LANDING)
          ========================================== */}
      <section
        aria-labelledby="wedding-hero-heading"
        className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-8 sm:py-12 md:py-16 border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 sm:mb-6 flex justify-start">
            <Breadcrumbs
              items={routeSeo?.breadcrumbs || []}
              className="!justify-start"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2C27]">
                {renderWithSujogCinzel(copy.hero.eyebrow, 'font-bold')}
              </p>

              <h1
                id="wedding-hero-heading"
                className="font-serif text-[26px] sm:text-4xl lg:text-5xl font-bold text-[#0F2C27] tracking-tight leading-[1.14] text-balance"
              >
                {renderWithSujogCinzel(copy.hero.h1)}
              </h1>

              <p className="text-sm sm:text-lg text-gray-700 leading-relaxed font-light max-w-2xl">
                {renderWithSujogCinzel(
                  copy.hero.intro,
                  'font-semibold text-[#0F2C27]'
                )}
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <WhatsAppButton
                  label={copy.hero.primaryCtaLabel}
                  ariaLabel={copy.hero.primaryCtaAriaLabel}
                  message={localizedMessages.weddingGuestSarees}
                  enquiryType="wedding_guest_sarees"
                  weddingOccasion="wedding_guest_sarees"
                  buttonPlacement="wedding_hero"
                  categoryId="wedding-guest-sarees"
                  categoryName={copy.videoTopicName}
                  variant="primary"
                  className="w-full sm:w-auto px-5 sm:px-6 py-3.5 text-sm sm:text-base whitespace-nowrap"
                  iconClassName="w-5 h-5 shrink-0"
                />

                <Link
                  to={traditionalSareesTarget.to}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 py-3.5 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                >
                  <span>{copy.hero.secondaryCtaLabel}</span>
                  <ChevronRight
                    className="w-4 h-4 text-[#85621E]"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-gray-700 pt-0.5">
                <span className="font-medium text-[#0F2C27]">
                  {copy.hero.curatedByLine}
                </span>
                <span aria-hidden="true" className="text-[#85621E]">
                  ·
                </span>
                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: location.pathname,
                      button_placement: 'wedding_hero',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center gap-1 font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
                >
                  <Store
                    className="w-3.5 h-3.5 text-[#85621E]"
                    aria-hidden="true"
                  />
                  <span>{copy.hero.visitStoreLink}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[340px] sm:max-w-[440px] bg-white p-2 sm:p-3 rounded-2xl border border-[#C5A059]/45 shadow-sm">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={WEDDING_GUEST_PAGE_MEDIA.heroImageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      WEDDING_GUEST_PAGE_MEDIA.heroImageUrl
                    )}
                    sizes="(max-width: 639px) 340px, (max-width: 1023px) 440px, 440px"
                    alt={copy.hero.heroImageAlt}
                    width={1254}
                    height={1254}
                    loading="eager"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WinterSaleNotice />

      {/* ==========================================
          2. SHOP BY WEDDING FUNCTION (5 COMPACT CARDS)
          ========================================== */}
      <section
        aria-labelledby="wedding-functions-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.functions.eyebrow}
            </p>
            <h2
              id="wedding-functions-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
            >
              {copy.functions.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {copy.functions.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {WEDDING_FUNCTIONS_CONFIG.map((fn, index) => {
              const fnCopy = copy.functions.items[fn.id];
              const isBottomRowDesktop = index >= 3;
              const colSpanClasses = isBottomRowDesktop
                ? index === 4
                  ? 'sm:col-span-2 lg:col-span-3'
                  : 'lg:col-span-3'
                : 'lg:col-span-2';
              const visualAspectClass = isBottomRowDesktop
                ? 'aspect-[4/3] sm:aspect-[16/10]'
                : 'aspect-[4/3]';

              return (
                <article
                  key={fn.id}
                  className={`${colSpanClasses} bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 overflow-hidden flex flex-col justify-between shadow-2xs`}
                >
                  {fn.visualTheme === 'photo' && fn.imageUrl ? (
                    <div className="aspect-square w-full overflow-hidden bg-white p-2 border-b border-[#C5A059]/20">
                      <img
                        src={fn.imageUrl}
                        srcSet={getResponsiveSrcSetWith1200(fn.imageUrl)}
                        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 420px"
                        alt={fnCopy.imageAlt || fnCopy.title}
                        width={1254}
                        height={1254}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                  ) : fn.visualTheme === 'emerald_sangeet' ? (
                    <div
                      className={`${visualAspectClass} w-full bg-gradient-to-br from-[#0F2C27] via-[#133830] to-[#0B201B] p-6 flex flex-col items-center justify-center text-center gap-2.5 border-b border-[#C5A059]/30`}
                    >
                      <Sparkles
                        className="w-9 h-9 text-[#C5A059]"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                        {fnCopy.editorialBadge || fnCopy.tag}
                      </span>
                      <p className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                        {fnCopy.title}
                      </p>
                    </div>
                  ) : (
                    <div
                      className={`${visualAspectClass} w-full bg-gradient-to-br from-[#F5EFE6] via-[#FAF7F2] to-[#EFE5D2] p-6 flex flex-col items-center justify-center text-center gap-2.5 border-b border-[#C5A059]/35`}
                    >
                      <Gem
                        className="w-9 h-9 text-[#85621E]"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                        {fnCopy.editorialBadge || fnCopy.tag}
                      </span>
                      <p className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27] leading-snug">
                        {fnCopy.title}
                      </p>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                        {fnCopy.tag}
                      </p>
                      <h3 className="font-serif text-xl font-bold text-[#0F2C27] leading-snug">
                        {fnCopy.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#0F2C27]/80">
                        {fnCopy.subtitle}
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed font-light pt-1">
                        {renderWithSujogCinzel(fnCopy.guidance)}
                      </p>
                    </div>

                    <WhatsAppButton
                      label={fnCopy.ctaLabel}
                      ariaLabel={fnCopy.ctaAriaLabel}
                      message={functionMessageMap[fn.id]}
                      enquiryType={fn.enquiryType}
                      weddingOccasion={fn.weddingOccasion}
                      buttonPlacement="wedding_functions"
                      categoryId="wedding-guest-sarees"
                      categoryName={copy.videoTopicName}
                      variant="primary"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          3. PRACTICAL BUYING GUIDANCE (8 FACTORS)
          ========================================== */}
      <section
        aria-labelledby="wedding-buying-guide-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.buyingGuide.eyebrow}
            </p>
            <h2
              id="wedding-buying-guide-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {copy.buyingGuide.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {copy.buyingGuide.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.buyingGuide.factors.map((factor) => (
              <div
                key={factor.title}
                className="bg-white rounded-xl border border-[#C5A059]/30 p-5 space-y-2"
              >
                <span className="text-xs font-bold tracking-[0.16em] text-[#85621E]">
                  {factor.numberLabel}
                </span>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                  {factor.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          4. COMPLETE YOUR WEDDING LOOK (MATCHING AD JEWELLERY)
          ========================================== */}
      <section
        aria-labelledby="wedding-ad-jewellery-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-2xl border border-[#C5A059]/45 shadow-sm">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white p-2">
                {WEDDING_GUEST_PAGE_MEDIA.adJewelleryImageUrl ? (
                  <img
                    src={WEDDING_GUEST_PAGE_MEDIA.adJewelleryImageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      WEDDING_GUEST_PAGE_MEDIA.adJewelleryImageUrl
                    )}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 460px, 440px"
                    alt={
                      WEDDING_GUEST_PAGE_MEDIA.adJewelleryImageAlt ||
                      copy.adJewellery.heading
                    }
                    width={1254}
                    height={1254}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F2C27] via-[#133830] to-[#0B201B] p-6 flex flex-col items-center justify-center text-center gap-3">
                    <svg
                      viewBox="0 0 64 64"
                      fill="none"
                      aria-hidden="true"
                      className="w-16 h-16 text-white"
                    >
                      <polygon
                        points="18,14 46,14 56,28 32,54 8,28"
                        stroke="#C5A059"
                        strokeWidth="1.8"
                        fill="rgba(255,255,255,0.08)"
                      />
                      <polyline
                        points="8,28 56,28"
                        stroke="#C5A059"
                        strokeWidth="1.4"
                      />
                      <polyline
                        points="18,14 24,28 32,54 40,28 46,14"
                        stroke="rgba(255,255,255,0.6)"
                        strokeWidth="1.2"
                      />
                    </svg>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                      {copy.adJewellery.fallbackBadge}
                    </span>
                    <p className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                      {copy.adJewellery.fallbackTitle}
                    </p>
                    <p className="text-xs text-gray-200 max-w-xs leading-relaxed font-light">
                      {copy.adJewellery.fallbackSubtitle}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {copy.adJewellery.eyebrow}
              </p>
              <h2
                id="wedding-ad-jewellery-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {copy.adJewellery.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                {copy.adJewellery.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {copy.adJewellery.tips.map((tip) => (
                <div
                  key={tip.title}
                  className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/30 p-4 space-y-1.5"
                >
                  <h3 className="font-serif text-base font-bold text-[#0F2C27] leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-700 bg-[#FAF7F2] border-l-2 border-[#C5A059] px-3.5 py-2.5 rounded-r-lg leading-relaxed">
              {renderWithSujogCinzel(
                copy.adJewellery.clarificationNote,
                'font-semibold text-[#0F2C27]'
              )}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <WhatsAppButton
                label={copy.adJewellery.ctaLabel}
                ariaLabel={copy.adJewellery.ctaAriaLabel}
                message={localizedMessages.weddingJewellery}
                enquiryType="wedding_jewellery"
                weddingOccasion="wedding_jewellery"
                buttonPlacement="wedding_ad_jewellery"
                categoryId="wedding-guest-sarees"
                categoryName={copy.videoTopicName}
                variant="primary"
                className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap"
              />
              <Link
                to={adJewelleryTarget.to}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#FAF7F2] text-[#0F2C27] px-5 py-3 rounded-md text-sm font-semibold border border-[#C5A059]/60 transition-colors"
              >
                <span>{copy.adJewellery.exploreAdLinkLabel}</span>
                <ChevronRight
                  className="w-4 h-4 text-[#85621E] shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                to={goldPlatedJewelleryTarget.to}
                className="inline-flex items-center gap-1 min-h-[40px] bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] px-3.5 py-2 rounded-md text-xs font-semibold border border-[#C5A059]/45 transition-colors"
              >
                <span>{t.chrome.navbar.drawerCategoryLinks.goldPlatedJewellery}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to={oxidizedJewelleryTarget.to}
                className="inline-flex items-center gap-1 min-h-[40px] bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] px-3.5 py-2 rounded-md text-xs font-semibold border border-[#C5A059]/45 transition-colors"
              >
                <span>{t.chrome.navbar.drawerCategoryLinks.oxidizedJewellery}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to={jewelleryComparisonTarget.to}
                className="inline-flex items-center gap-1 min-h-[40px] bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] px-3.5 py-2 rounded-md text-xs font-semibold border border-[#C5A059]/45 transition-colors"
              >
                <span>
                  {language === 'hi'
                    ? 'ज्वेलरी फ़िनिश तुलना देखें'
                    : language === 'bn'
                      ? 'জুয়েলারি ফিনিশ তুলনা দেখুন'
                      : 'Compare All 3 Finishes'}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          5. BUDGET ASSISTANCE SECTION
          ========================================== */}
      <section
        aria-labelledby="wedding-budget-heading"
        className="py-10 md:py-12 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {copy.budgetCard.eyebrow}
              </p>
              <h2
                id="wedding-budget-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-white"
              >
                {copy.budgetCard.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-light">
                {copy.budgetCard.description}
              </p>
            </div>

            <div className="shrink-0">
              <WhatsAppButton
                label={copy.budgetCard.ctaLabel}
                ariaLabel={copy.budgetCard.ctaAriaLabel}
                message={localizedMessages.weddingBudgetAssistance}
                enquiryType="wedding_budget_assistance"
                weddingOccasion="wedding_budget"
                buttonPlacement="wedding_budget"
                categoryId="wedding-guest-sarees"
                categoryName={copy.videoTopicName}
                variant="secondary"
                className="w-full md:w-auto px-5 py-3.5 text-sm whitespace-nowrap"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          6. CONTEXTUAL YOUTUBE VIDEO RECOMMENDATIONS (STRICTLY HIDDEN WHEN 0 MATCHES)
          ========================================== */}
      <CategoryVideoRecommendations
        categoryId="wedding-guest-sarees"
        categoryName={copy.videoTopicName}
        routePath={activeRoutePath}
      />

      {/* ==========================================
          7. RELATED BOUTIQUE COLLECTIONS (INTERNAL LINKING)
          ========================================== */}
      <section
        aria-labelledby="wedding-cross-links-heading"
        className="py-10 md:py-12 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.crossLinks.eyebrow}
            </p>
            <h2
              id="wedding-cross-links-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {copy.crossLinks.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {copy.crossLinks.items.map((item) => {
              const target = localizeHref(item.href);
              return (
                <Link
                  key={item.href}
                  to={target.to}
                  className="group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                      {renderWithSujogCinzel(item.title)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {renderWithSujogCinzel(item.description)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27]">
                    <span>{item.ctaLabel}</span>
                    <ChevronRight
                      className="w-4 h-4 text-[#85621E] group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          8. CUSTOMER FAQs (ACCESSIBLE NATIVE DETAILS)
          ========================================== */}
      <section
        aria-labelledby="wedding-faq-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.faqs.eyebrow}
            </p>
            <h2
              id="wedding-faq-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {renderWithSujogCinzel(copy.faqs.heading)}
            </h2>
            <AlpanaDivider variant="simple" />
          </div>

          <div className="space-y-3">
            {copy.faqs.items.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group bg-white rounded-xl border border-[#C5A059]/35"
              >
                <summary className="list-none [&::-webkit-details-marker]:hidden min-h-[44px] px-5 py-4 flex items-center justify-between gap-3 cursor-pointer font-serif text-base sm:text-lg font-bold text-[#0F2C27] hover:bg-[#FAF7F2] rounded-xl transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]">
                  <span>{renderWithSujogCinzel(faq.question)}</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#85621E] shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-4 pt-1 border-t border-[#C5A059]/20 text-sm text-gray-700 leading-relaxed">
                  {renderWithSujogCinzel(faq.answer)}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center pt-2">
            <WhatsAppButton
              label={copy.faqs.moreHelpLabel}
              ariaLabel={copy.faqs.moreHelpAriaLabel}
              message={localizedMessages.weddingGuestSarees}
              enquiryType="wedding_guest_sarees"
              weddingOccasion="wedding_guest_sarees"
              buttonPlacement="wedding_faq"
              categoryId="wedding-guest-sarees"
              categoryName={copy.videoTopicName}
              variant="secondary"
              className="px-6 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          9. LOCAL BOUTIQUE VISIT CONVERSION (MAHAVIR ENCLAVE)
          ========================================== */}
      <section
        aria-labelledby="wedding-visit-heading"
        className="pt-10 pb-24 sm:py-12 md:py-14 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {copy.localVisit.eyebrow}
              </p>
              <h2
                id="wedding-visit-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-white"
              >
                {copy.localVisit.headingPrefix
                  ? `${copy.localVisit.headingPrefix} `
                  : ''}
                <span className="font-cinzel text-[#C5A059]">SUJOG</span>{' '}
                {copy.localVisit.headingSuffix}
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-light">
                {renderWithSujogCinzel(copy.localVisit.intro)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                <div className="bg-white/5 border border-[#C5A059]/30 rounded-lg p-3.5 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.localVisit.addressLabel}</span>
                  </p>
                  <p className="text-gray-100 leading-relaxed">
                    {t.collections.bottomCta.addressCountry}
                  </p>
                </div>

                <div className="bg-white/5 border border-[#C5A059]/30 rounded-lg p-3.5 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.localVisit.timingsLabel}</span>
                  </p>
                  <p className="text-gray-100 leading-relaxed">
                    {copy.localVisit.openingHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <BoutiqueAppointmentAction
                categoryId="wedding-guest-sarees"
                categoryName={copy.localVisit.appointmentCategoryName}
                variant="dark"
                buttonPlacement="appointment_card"
              />

              <WhatsAppButton
                label={copy.hero.primaryCtaLabel}
                ariaLabel={copy.hero.primaryCtaAriaLabel}
                message={localizedMessages.weddingGuestSarees}
                enquiryType="wedding_guest_sarees"
                weddingOccasion="wedding_guest_sarees"
                buttonPlacement="wedding_visit"
                categoryId="wedding-guest-sarees"
                categoryName={copy.videoTopicName}
                variant="secondary"
                className="w-full px-5 py-3 text-sm"
              />

              <a
                href={getResolvedGoogleMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('directions_click', {
                    page_path: location.pathname,
                    button_placement: 'wedding_visit',
                    link_destination: 'maps',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] px-5 py-3 rounded-md text-sm font-bold transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{common.directionsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  onClick={() =>
                    trackConversionEvent('phone_click', {
                      page_path: location.pathname,
                      button_placement: 'wedding_visit',
                      link_destination: 'telephone',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-3 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span>{common.callUsBtn}</span>
                </a>

                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: location.pathname,
                      button_placement: 'wedding_visit',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-3 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Store className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span>{copy.localVisit.visitPageBtn}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
