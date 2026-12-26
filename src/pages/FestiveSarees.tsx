import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Gem,
  MapPin,
  Phone,
  Store,
} from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import {
  extractFestivalIdFromHash,
  FESTIVALS_CONFIG,
  FESTIVE_PAGE_MEDIA,
  FestivalCardConfig,
  FestivalId,
} from '../data/festiveSarees';
import { useLanguage } from '../i18n';
import { getRouteSEO } from '../seo/seoConfig';
import { trackConversionEvent } from '../utils/conversionEvents';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import {
  buildFestivalWhatsAppMessage,
  getLocalizedWhatsAppMessages,
} from '../utils/whatsapp';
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

export const FestiveSarees: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const copy = t.festiveSarees;
  const common = t.chrome.common;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const routeSeo =
    getRouteSEO(location.pathname) || getRouteSEO('/festive-sarees');
  const activeRoutePath = localizeHref('/festive-sarees').to;
  const traditionalSareesTarget = localizeHref('/traditional-indian-sarees');
  const adJewelleryTarget = localizeHref('/american-diamond-jewellery');
  const visitUsTarget = localizeHref('/visit-us');

  const [activeFestivalId, setActiveFestivalId] = useState<FestivalId | null>(
    null
  );
  const [openDetailsMap, setOpenDetailsMap] = useState<
    Partial<Record<FestivalId, boolean>>
  >({});

  useEffect(() => {
    const syncFromHash = (hashStr: string, allowTopScroll: boolean) => {
      const parsed = extractFestivalIdFromHash(hashStr);
      if (parsed) {
        setActiveFestivalId(parsed);
        setOpenDetailsMap((prev) => ({ ...prev, [parsed]: true }));
        window.requestAnimationFrame(() => {
          const el = document.getElementById(parsed);
          if (el) {
            el.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        });
      } else {
        setActiveFestivalId(null);
        if (allowTopScroll) {
          window.scrollTo(0, 0);
        }
      }
    };

    syncFromHash(location.hash, true);

    const onHashChange = () => {
      syncFromHash(window.location.hash, false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [location.pathname, location.hash]);

  const handleAnchorClick = (festival: FestivalCardConfig) => {
    setActiveFestivalId(festival.id);
    setOpenDetailsMap((prev) => ({ ...prev, [festival.id]: true }));
    trackConversionEvent('festival_anchor_click', {
      page_path: location.pathname,
      button_placement: 'festive_nav',
      festival_id: festival.id,
      product_category: festival.analyticsCategory,
    });
    window.requestAnimationFrame(() => {
      const el = document.getElementById(festival.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* ==========================================
          1. HERO SECTION (EVERGREEN FESTIVAL COMMERCIAL LANDING)
          ========================================== */}
      <section
        aria-labelledby="festive-hero-heading"
        className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-8 sm:py-12 md:py-14 border-b border-[#C5A059]/25"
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
                id="festive-hero-heading"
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
                  message={localizedMessages.festiveGeneral}
                  enquiryType="festival_product_enquiry"
                  festivalId="all_festivals"
                  productCategory="Festive Sarees & Outfits"
                  buttonPlacement="festive_hero"
                  categoryId="festive-sarees"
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
                      button_placement: 'festive_hero',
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
                    src={FESTIVE_PAGE_MEDIA.heroImageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      FESTIVE_PAGE_MEDIA.heroImageUrl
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
          2. EXPLORE BY FESTIVAL ANCHOR BAR (12 PERMANENT HASHES)
          ========================================== */}
      <section
        aria-labelledby="festive-anchor-nav-heading"
        className="py-6 sm:py-7 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {copy.anchorNav.eyebrow}
              </p>
              <h2
                id="festive-anchor-nav-heading"
                className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]"
              >
                {copy.anchorNav.heading}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-light max-w-md">
              {copy.anchorNav.helperText}
            </p>
          </div>

          <nav aria-label={copy.anchorNav.heading}>
            <ul className="flex flex-wrap gap-2">
              {FESTIVALS_CONFIG.map((festival) => {
                const isSelected = activeFestivalId === festival.id;
                return (
                  <li key={festival.id}>
                    <Link
                      to={{ hash: `#${festival.id}` }}
                      onClick={() => handleAnchorClick(festival)}
                      aria-current={isSelected ? 'location' : undefined}
                      className={`inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                        isSelected
                          ? 'bg-[#0F2C27] text-white border-[#0F2C27]'
                          : 'bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border-[#C5A059]/45'
                      }`}
                    >
                      {copy.anchorNav.shortLabels[festival.id]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>

      {/* ==========================================
          3. FESTIVAL CARDS LIST (12 EVERGREEN SECTIONS WITH PERMANENT #HASHES)
          ========================================== */}
      <section
        aria-labelledby="festivals-catalogue-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.festivals.eyebrow}
            </p>
            <h2
              id="festivals-catalogue-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
            >
              {copy.festivals.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {copy.festivals.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6">
            {FESTIVALS_CONFIG.map((festival) => {
              const fnCopy = copy.festivals.items[festival.id];
              const isActive = activeFestivalId === festival.id;
              const isDetailsOpen =
                openDetailsMap[festival.id] !== undefined
                  ? Boolean(openDetailsMap[festival.id])
                  : true;
              const secondaryTarget = festival.secondaryLinkHref
                ? localizeHref(festival.secondaryLinkHref)
                : null;

              return (
                <article
                  key={festival.id}
                  id={festival.id}
                  className={`scroll-mt-36 bg-white rounded-xl border overflow-hidden flex flex-col md:flex-row items-stretch transition-shadow ${
                    isActive
                      ? 'border-[#0F2C27] ring-2 ring-[#C5A059]/55 shadow-md'
                      : 'border-[#C5A059]/35 shadow-2xs'
                  }`}
                >
                  <div className="w-full md:w-[324px] lg:w-[392px] shrink-0 bg-[#FAF7F2] p-3 sm:p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#C5A059]/25">
                    <div className="w-full aspect-square overflow-hidden rounded-lg border border-[#C5A059]/30 bg-white">
                      <img
                        src={festival.imageUrl}
                        srcSet={getResponsiveSrcSetWith1200(festival.imageUrl)}
                        sizes="(max-width: 767px) 92vw, (max-width: 1023px) 292px, 360px"
                        alt={fnCopy.imageAlt || fnCopy.title}
                        width={festival.imageWidth}
                        height={festival.imageHeight}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                          {fnCopy.tag}
                        </p>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27] leading-snug">
                          {fnCopy.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-[#0F2C27]/80">
                          {fnCopy.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-gray-700 leading-relaxed font-light">
                        {renderWithSujogCinzel(fnCopy.intro)}
                      </p>

                      <details
                        open={isDetailsOpen}
                        className="group bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30"
                      >
                        <summary
                          onClick={(e) => {
                            e.preventDefault();
                            setOpenDetailsMap((prev) => ({
                              ...prev,
                              [festival.id]: !isDetailsOpen,
                            }));
                          }}
                          className="list-none [&::-webkit-details-marker]:hidden min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] rounded-lg transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                        >
                          <span>{copy.festivals.guidanceSummaryLabel}</span>
                          <ChevronDown
                            className="w-4 h-4 text-[#85621E] shrink-0 transition-transform duration-200 group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="px-4 pb-4 pt-2 border-t border-[#C5A059]/20 space-y-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                          <p>{renderWithSujogCinzel(fnCopy.fabricsAndDrapes)}</p>
                          <p>{renderWithSujogCinzel(fnCopy.colourAndStyling)}</p>
                          <div className="bg-white rounded-md border border-[#C5A059]/30 px-3 py-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E] block">
                              {copy.festivals.bestMatchLabel}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-[#0F2C27]">
                              {fnCopy.bestMatch}
                            </span>
                          </div>
                        </div>
                      </details>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                      <WhatsAppButton
                        label={fnCopy.ctaLabel}
                        ariaLabel={fnCopy.ctaAriaLabel}
                        message={buildFestivalWhatsAppMessage(
                          festival.id,
                          language
                        )}
                        enquiryType="festival_product_enquiry"
                        festivalId={festival.id}
                        productCategory={festival.analyticsCategory}
                        buttonPlacement="festive_card"
                        categoryId="festive-sarees"
                        categoryName={fnCopy.title}
                        variant="primary"
                        className="w-full sm:flex-1 px-4 py-2.5 text-xs sm:text-sm"
                      />

                      {secondaryTarget && fnCopy.secondaryLinkLabel && (
                        <Link
                          to={secondaryTarget.to}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 py-2.5 rounded-md text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#FAF7F2] border border-[#C5A059]/45 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                        >
                          <span>{fnCopy.secondaryLinkLabel}</span>
                          <ChevronRight
                            className="w-3.5 h-3.5 text-[#85621E]"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          4. TRENDY AD JEWELLERY PAIRING & CLARIFICATION BLOCK
          ========================================== */}
      <section
        aria-labelledby="festive-ad-jewellery-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-2xl border border-[#C5A059]/45 shadow-sm">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white p-2">
                {FESTIVE_PAGE_MEDIA.adJewelleryImageUrl ? (
                  <img
                    src={FESTIVE_PAGE_MEDIA.adJewelleryImageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      FESTIVE_PAGE_MEDIA.adJewelleryImageUrl
                    )}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 460px, 440px"
                    alt={
                      FESTIVE_PAGE_MEDIA.adJewelleryImageAlt ||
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
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                      <Gem className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.adJewellery.fallbackBadge}</span>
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
                id="festive-ad-jewellery-heading"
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
                message={localizedMessages.festiveJewellery}
                enquiryType="festival_jewellery_enquiry"
                festivalId={activeFestivalId || 'all_festivals'}
                productCategory="Trendy AD Jewellery"
                buttonPlacement="festive_ad_jewellery"
                categoryId="festive-sarees"
                categoryName={copy.videoTopicName}
                variant="primary"
                className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap"
              />
              <Link
                to={adJewelleryTarget.to}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#FAF7F2] text-[#0F2C27] px-5 py-3 rounded-md text-sm font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap"
              >
                <span>{copy.adJewellery.exploreAdLinkLabel}</span>
                <ChevronRight
                  className="w-4 h-4 text-[#85621E]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          5. CELEBRATE IN YOUR STYLE, WITHIN YOUR BUDGET
          ========================================== */}
      <section
        aria-labelledby="festive-budget-heading"
        className="py-10 md:py-12 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {copy.budgetCard.eyebrow}
              </p>
              <h2
                id="festive-budget-heading"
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
                message={localizedMessages.festiveBudgetAssistance}
                enquiryType="festival_budget_assistance"
                festivalId={activeFestivalId || 'all_festivals'}
                productCategory="Festive Sarees & Outfits"
                buttonPlacement="festive_budget"
                categoryId="festive-sarees"
                categoryName={copy.videoTopicName}
                variant="secondary"
                className="w-full md:w-auto px-5 py-3.5 text-sm whitespace-nowrap"
              />
            </div>
          </div>

          {/* ==========================================
              6. PERMISSION-BASED FESTIVE WHATSAPP UPDATES INVITE
              ========================================== */}
          <div className="bg-white rounded-2xl border border-[#C5A059]/40 p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.updatesBanner.eyebrow}</span>
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]">
                {copy.updatesBanner.heading}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed font-light">
                {copy.updatesBanner.description}
              </p>
              <p className="text-xs text-gray-600 font-medium">
                {copy.updatesBanner.permissionNote}
              </p>
            </div>

            <div className="shrink-0">
              <WhatsAppButton
                label={copy.updatesBanner.ctaLabel}
                ariaLabel={copy.updatesBanner.ctaAriaLabel}
                message={localizedMessages.festiveUpdatesRequest}
                enquiryType="festival_updates_request"
                festivalId={activeFestivalId || 'all_festivals'}
                productCategory="Festive Sarees & Outfits"
                buttonPlacement="festive_updates"
                categoryId="festive-sarees"
                categoryName={copy.videoTopicName}
                variant="primary"
                className="w-full md:w-auto px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          7. CONTEXTUAL YOUTUBE VIDEO RECOMMENDATIONS (STRICTLY HIDDEN WHEN 0 MATCHES)
          ========================================== */}
      <CategoryVideoRecommendations
        categoryId="festive-sarees"
        categoryName={copy.videoTopicName}
        routePath={activeRoutePath}
      />

      {/* ==========================================
          8. RELATED BOUTIQUE COLLECTIONS (INTERNAL LINKING)
          ========================================== */}
      <section
        aria-labelledby="festive-cross-links-heading"
        className="py-10 md:py-12 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.crossLinks.eyebrow}
            </p>
            <h2
              id="festive-cross-links-heading"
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
          9. CUSTOMER FAQs (6 ACCESSIBLE NATIVE DETAILS)
          ========================================== */}
      <section
        aria-labelledby="festive-faq-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.faqs.eyebrow}
            </p>
            <h2
              id="festive-faq-heading"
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
              message={localizedMessages.festiveGeneral}
              enquiryType="festival_product_enquiry"
              festivalId={activeFestivalId || 'all_festivals'}
              productCategory="Festive Sarees & Outfits"
              buttonPlacement="festive_faq"
              categoryId="festive-sarees"
              categoryName={copy.videoTopicName}
              variant="secondary"
              className="px-6 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          10. LOCAL BOUTIQUE VISIT CONVERSION (MAHAVIR ENCLAVE)
          ========================================== */}
      <section
        aria-labelledby="festive-visit-heading"
        className="pt-10 pb-24 sm:py-12 md:py-14 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {copy.localVisit.eyebrow}
              </p>
              <h2
                id="festive-visit-heading"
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
                categoryId="festive-sarees"
                categoryName={copy.localVisit.appointmentCategoryName}
                variant="dark"
                buttonPlacement="appointment_card"
              />

              <WhatsAppButton
                label={copy.hero.primaryCtaLabel}
                ariaLabel={copy.hero.primaryCtaAriaLabel}
                message={localizedMessages.festiveGeneral}
                enquiryType="festival_product_enquiry"
                festivalId={activeFestivalId || 'all_festivals'}
                productCategory="Festive Sarees & Outfits"
                buttonPlacement="festive_visit"
                categoryId="festive-sarees"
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
                    button_placement: 'festive_visit',
                    link_destination: 'maps',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] px-5 py-3 rounded-md text-sm font-bold transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{common.directionsBtn}</span>
                <ExternalLink
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  onClick={() =>
                    trackConversionEvent('phone_click', {
                      page_path: location.pathname,
                      button_placement: 'festive_visit',
                      link_destination: 'telephone',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-3 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone
                    className="w-3.5 h-3.5 text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <span>{common.callUsBtn}</span>
                </a>

                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: location.pathname,
                      button_placement: 'festive_visit',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-3 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Store
                    className="w-3.5 h-3.5 text-[#C5A059]"
                    aria-hidden="true"
                  />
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
