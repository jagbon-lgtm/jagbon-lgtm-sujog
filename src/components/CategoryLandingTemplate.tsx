import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import { TranslatedCategoryKey, useLanguage } from '../i18n';
import { getRouteSEO } from '../seo/seoConfig';
import {
  CategoryLandingConfig,
  SAREE_SPECIALIST_TAXONOMY,
} from '../data/categoryLandingPages';
import {
  SHOWROOM_FEATURED_BANNERS,
  SHOWROOM_GALLERIES,
} from '../data/showroomGalleries';
import { trackConversionEvent } from '../utils/conversionEvents';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { AlpanaDivider } from './AlpanaDivider';
import { BoutiqueAppointmentAction } from './BoutiqueAppointmentAction';
import { Breadcrumbs } from './Breadcrumbs';
import { ShowroomGallery } from './ShowroomGallery';
import { CategoryVideoRecommendations } from './CategoryVideoRecommendations';
import { WhatsAppButton } from './WhatsAppButton';
import { WinterSaleNotice } from './WinterSaleNotice';

interface CategoryLandingTemplateProps {
  config: CategoryLandingConfig;
}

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

export const CategoryLandingTemplate: React.FC<CategoryLandingTemplateProps> = ({
  config,
}) => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();

  const catKey = (
    config.id in t.categories ? config.id : null
  ) as TranslatedCategoryKey | null;
  const localizedCat = catKey ? t.categories[catKey] : undefined;
  const chrome = t.categoryTemplateChrome;
  const common = t.chrome.common;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const routeSeo =
    getRouteSEO(location.pathname) || getRouteSEO(config.routePath);
  const activeRoutePath = localizeHref(config.routePath).to;

  const eyebrow = localizedCat?.eyebrow || config.eyebrow;
  const h1 = localizedCat?.h1 || config.h1;
  const intro = localizedCat?.intro || config.intro;
  const primaryCtaLabel = localizedCat?.primaryCtaLabel || config.primaryCtaLabel;
  const primaryCtaAriaLabel =
    localizedCat?.primaryCtaAriaLabel || config.primaryCtaAriaLabel;
  const categoryName = localizedCat?.categoryName || config.categoryName;
  const secondaryLinkLabel =
    localizedCat?.secondaryLinkLabel || config.secondaryLinkLabel;
  const secondaryTarget = localizeHref(config.secondaryLinkHref);
  const visitUsTarget = localizeHref('/visit-us');
  const delhiNcrGuideTarget = localizeHref('/delhi-ncr-shopping-delivery');

  const heroImageAlt = localizedCat?.heroImageAlt || config.heroImageAlt;
  const heroFallbackBadge =
    localizedCat?.heroFallbackBadge || config.heroFallbackBadge;
  const heroFallbackTitle =
    localizedCat?.heroFallbackTitle || config.heroFallbackTitle;
  const heroFallbackSubtitle =
    localizedCat?.heroFallbackSubtitle || config.heroFallbackSubtitle;

  const overviewEyebrow =
    localizedCat?.overviewEyebrow || config.overviewEyebrow;
  const overviewHeading =
    localizedCat?.overviewHeading || config.overviewHeading;
  const overviewBody = localizedCat?.overviewBody || config.overviewBody;

  const guideEyebrow = localizedCat?.guideEyebrow || config.guideEyebrow;
  const guideHeading = localizedCat?.guideHeading || config.guideHeading;
  const guideBody = localizedCat?.guideBody || config.guideBody;

  const pairingEyebrow = localizedCat?.pairingEyebrow || config.pairingEyebrow;
  const pairingHeading = localizedCat?.pairingHeading || config.pairingHeading;
  const pairingBody = localizedCat?.pairingBody || config.pairingBody;

  const faqHeading = localizedCat?.faqHeading || config.faqHeading;
  const visitIntro = localizedCat?.visitIntro || config.visitIntro;

  const localizedPrimaryMessage =
    config.id === 'traditional-indian-sarees'
      ? localizedMessages.traditionalIndianSarees
      : config.id === 'bengali-sarees'
        ? localizedMessages.bengaliSarees
        : config.id === 'kurtis'
          ? localizedMessages.kurtis
          : config.id === 'cotton-kurtis'
            ? localizedMessages.cottonKurtis
            : config.id === 'american-diamond-jewellery'
              ? localizedMessages.adJewellery
              : config.id === 'gold-plated-jewellery'
                ? localizedMessages.goldPlatedJewellery
                : config.id === 'oxidized-jewellery'
                  ? localizedMessages.oxidizedJewellery
                  : config.primaryCtaMessage;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [config.routePath]);

  const taxonomyPublished = SAREE_SPECIALIST_TAXONOMY.filter(
    (item) => item.status === 'published_focus'
  );
  const taxonomyFuture = SAREE_SPECIALIST_TAXONOMY.filter(
    (item) => item.status === 'future_planned'
  );

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* ==========================================
          1. HERO SECTION (COMMERCIAL LANDING)
          ========================================== */}
      <section
        aria-labelledby="category-hero-heading"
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
                {renderWithSujogCinzel(eyebrow, 'font-bold')}
              </p>

              <h1
                id="category-hero-heading"
                className="font-serif text-[26px] sm:text-4xl lg:text-5xl font-bold text-[#0F2C27] tracking-tight leading-[1.14] text-balance"
              >
                {renderWithSujogCinzel(h1)}
              </h1>

              <p className="text-sm sm:text-lg text-gray-700 leading-relaxed font-light max-w-2xl">
                {renderWithSujogCinzel(intro, 'font-semibold text-[#0F2C27]')}
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <WhatsAppButton
                  label={primaryCtaLabel}
                  ariaLabel={primaryCtaAriaLabel}
                  message={localizedPrimaryMessage}
                  enquiryType={config.enquiryType}
                  buttonPlacement="category_hero"
                  categoryId={config.categoryId}
                  categoryName={categoryName}
                  variant="primary"
                  className="w-full sm:w-auto px-5 sm:px-6 py-3.5 text-sm sm:text-base whitespace-nowrap"
                  iconClassName="w-5 h-5 shrink-0"
                />

                <Link
                  to={secondaryTarget.to}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 py-3.5 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                >
                  <span>
                    {secondaryLinkLabel}
                    {secondaryTarget.isEnglishOnlyDestination &&
                    !secondaryLinkLabel.includes(t.brand.englishNoteTag)
                      ? ` (${t.brand.englishNoteTag})`
                      : ''}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-gray-700 pt-0.5">
                <span className="font-medium text-[#0F2C27]">
                  {chrome.curatedByLine}
                </span>
                <span aria-hidden="true" className="text-[#85621E]">
                  ·
                </span>
                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: location.pathname,
                      button_placement: 'category_hero',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center gap-1 font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
                >
                  <Store className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
                  <span>{chrome.visitStoreLink}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[340px] sm:max-w-[440px] bg-white p-2 sm:p-3 rounded-2xl border border-[#C5A059]/45 shadow-sm">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                  {config.heroImageUrl ? (
                    <img
                      src={config.heroImageUrl}
                      srcSet={getResponsiveSrcSetWith1200(config.heroImageUrl)}
                      sizes="(max-width: 639px) 340px, (max-width: 1023px) 440px, 440px"
                      alt={heroImageAlt}
                      width={1254}
                      height={1254}
                      loading="eager"
                      fetchPriority="high"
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
                        {heroFallbackBadge || 'Fashion Jewellery'}
                      </span>
                      <p className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                        {heroFallbackTitle || 'Trendy AD Jewellery'}
                      </p>
                      <p className="text-xs text-gray-200 max-w-xs leading-relaxed font-light">
                        {heroFallbackSubtitle}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(config.id === 'traditional-indian-sarees' ||
        config.id === 'bengali-sarees') && <WinterSaleNotice />}

      {/* ==========================================
          1B. DIGITAL SHOWROOM GALLERY & LIGHTBOX
          ========================================== */}
      <ShowroomGallery
        photos={SHOWROOM_GALLERIES[config.id]}
        routePath={activeRoutePath}
        categoryId={config.categoryId}
        categoryName={categoryName}
        fallbackMessage={localizedPrimaryMessage}
        fallbackEnquiryType={config.enquiryType}
        featuredBanner={SHOWROOM_FEATURED_BANNERS[config.id]}
        catalogKind={
          config.id === 'kurtis' || config.id === 'cotton-kurtis'
            ? 'kurti'
            : config.id === 'american-diamond-jewellery' ||
                config.id === 'gold-plated-jewellery' ||
                config.id === 'oxidized-jewellery'
              ? 'jewellery'
              : 'saree'
        }
      />

      {/* ==========================================
          2. CURATED HIGHLIGHTS & STYLES
          ========================================== */}
      <section
        aria-labelledby="category-overview-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(overviewEyebrow)}
            </p>
            <h2
              id="category-overview-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
            >
              {renderWithSujogCinzel(overviewHeading)}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {renderWithSujogCinzel(overviewBody)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {config.highlights.map((item) => {
              const locHighlight = localizedCat?.highlights[item.id];
              const hTitle = locHighlight?.title || item.title;
              const hTag = locHighlight?.tag || item.tag;
              const hDesc = locHighlight?.description || item.description;
              const hAlt = locHighlight?.imageAlt || item.imageAlt || hTitle;
              const hTarget = item.href ? localizeHref(item.href) : null;

              return (
                <article
                  key={item.id}
                  className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 overflow-hidden flex flex-col justify-between"
                >
                  {item.imageUrl ? (
                    <div className="aspect-square w-full overflow-hidden bg-white p-2 border-b border-[#C5A059]/20">
                      <img
                        src={item.imageUrl}
                        srcSet={getResponsiveSrcSetWith1200(item.imageUrl)}
                        sizes="(max-width: 767px) 92vw, 360px"
                        alt={hAlt}
                        width={1254}
                        height={1254}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                  ) : (
                    <div className="bg-[#0F2C27] px-5 py-4 border-b border-[#C5A059]/30 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                        {hTag}
                      </span>
                      <Sparkles className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      {item.imageUrl && (
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                          {hTag}
                        </p>
                      )}
                      <h3 className="font-serif text-xl font-bold text-[#0F2C27] leading-snug">
                        {hTitle}
                      </h3>
                      <p className="text-sm text-gray-700 leading-relaxed font-light">
                        {renderWithSujogCinzel(hDesc)}
                      </p>
                    </div>

                    {hTarget && (
                      <Link
                        to={hTarget.to}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
                      >
                        <span>
                          {chrome.viewInCollectionLink}
                          {hTarget.isEnglishOnlyDestination
                            ? ` (${t.brand.englishNoteTag})`
                            : ''}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Flexible Saree Weaves & Future Subcategory Taxonomy */}
          {config.showSareeTaxonomy && (
            <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 p-5 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                    {chrome.taxonomyEyebrow}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27] mt-1">
                    {chrome.taxonomyHeading}
                  </h3>
                </div>
                <p className="text-xs text-gray-600 max-w-md">
                  {chrome.taxonomyNote}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {taxonomyPublished.map((node) => {
                  const locNode = chrome.taxonomyNodes[node.id];
                  const nGroup = chrome.taxonomyGroups[node.group] || node.group;
                  const nName = locNode?.name || node.name;
                  const nSummary = locNode?.summary || node.summary;
                  const nTarget = node.href ? localizeHref(node.href) : null;

                  return (
                    <div
                      key={node.id}
                      className="bg-white rounded-lg border border-[#C5A059]/30 p-4 flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                          {nGroup}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-[#0F2C27]">
                          {nName}
                        </h4>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {renderWithSujogCinzel(nSummary)}
                        </p>
                      </div>
                      {nTarget && (
                        <Link
                          to={nTarget.to}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
                        >
                          <span>
                            {chrome.browseStyleLink}
                            {nTarget.isEnglishOnlyDestination
                              ? ` (${t.brand.englishNoteTag})`
                              : ''}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  );
                })}

                {taxonomyFuture.map((node) => {
                  const locNode = chrome.taxonomyNodes[node.id];
                  const nGroup = chrome.taxonomyGroups[node.group] || node.group;
                  const nName = locNode?.name || node.name;
                  const nSummary = locNode?.summary || node.summary;

                  return (
                    <div
                      key={node.id}
                      className="bg-[#0F2C27] text-white rounded-lg border border-[#C5A059]/45 p-4 flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                          {nGroup}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-white">
                          {nName}
                        </h4>
                        <p className="text-xs text-gray-200 leading-relaxed font-light">
                          {renderWithSujogCinzel(nSummary)}
                        </p>
                      </div>
                      <WhatsAppButton
                        label={chrome.enquireWhatsAppBtn}
                        ariaLabel={`${chrome.enquireWhatsAppBtn} — ${nName}`}
                        message={localizedMessages.traditionalIndianSarees}
                        enquiryType="category_enquiry"
                        buttonPlacement="category_guide"
                        categoryId={config.categoryId}
                        categoryName={categoryName}
                        variant="secondary"
                        className="w-full px-3 py-2 text-xs"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          3. CHOOSING & STYLING GUIDANCE
          ========================================== */}
      <section
        aria-labelledby="category-guide-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {guideEyebrow}
            </p>
            <h2
              id="category-guide-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {guideHeading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {renderWithSujogCinzel(guideBody)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {config.guideCards.map((card, idx) => {
              const locCard = localizedCat?.guideCards[idx];
              const gSubtitle = locCard?.subtitle || card.subtitle;
              const gTitle = locCard?.title || card.title;
              const gDesc = locCard?.description || card.description;

              return (
                <div
                  key={card.title}
                  className="bg-white rounded-xl border border-[#C5A059]/30 p-5 space-y-2"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                    {gSubtitle}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                    {gTitle}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {renderWithSujogCinzel(gDesc)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl border border-[#C5A059]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]">
                {chrome.guideAssistHeading}
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                {chrome.guideAssistBody}
              </p>
            </div>
            <WhatsAppButton
              label={primaryCtaLabel}
              ariaLabel={primaryCtaAriaLabel}
              message={localizedPrimaryMessage}
              enquiryType={config.enquiryType}
              buttonPlacement="category_guide"
              categoryId={config.categoryId}
              categoryName={categoryName}
              variant="primary"
              className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap shrink-0"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          3B. OPTIONAL EDUCATIONAL COMPARISON / CARE SECTIONS
          ========================================== */}
      {localizedCat?.educationalSections &&
        localizedCat.educationalSections.length > 0 &&
        localizedCat.educationalSections.map((eduSection, secIdx) => {
          const isAltBg = secIdx % 2 === 0;
          const eduLinkTarget = eduSection.link
            ? localizeHref(eduSection.link.href)
            : null;
          return (
            <section
              key={eduSection.id}
              id={eduSection.id}
              aria-labelledby={`edu-${eduSection.id}-heading`}
              className={`scroll-mt-44 sm:scroll-mt-36 py-10 md:py-14 ${
                isAltBg ? 'bg-white' : 'bg-[#FAF7F2]'
              } border-b border-[#C5A059]/25`}
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="max-w-3xl space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                    {eduSection.eyebrow}
                  </p>
                  <h2
                    id={`edu-${eduSection.id}-heading`}
                    className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
                  >
                    {renderWithSujogCinzel(eduSection.heading)}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                    {renderWithSujogCinzel(eduSection.intro)}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-4 sm:gap-5 ${
                    eduSection.items.length === 1
                      ? 'md:grid-cols-1 max-w-3xl'
                      : eduSection.items.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {eduSection.items.map((item) => (
                    <article
                      key={item.title}
                      className={`${
                        isAltBg ? 'bg-[#FAF7F2]' : 'bg-white'
                      } rounded-xl border border-[#C5A059]/35 p-5 space-y-3 min-w-0`}
                    >
                      <div className="space-y-1">
                        {item.subtitle && (
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                            {item.subtitle}
                          </p>
                        )}
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] break-words">
                          {renderWithSujogCinzel(item.title)}
                        </h3>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
                        {item.points.map((point, ptIdx) => (
                          <li key={ptIdx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C5A059] shrink-0"
                            />
                            <span className="min-w-0 break-words">
                              {renderWithSujogCinzel(point)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                {eduSection.note && (
                  <p className="text-xs sm:text-sm text-gray-700 bg-[#FAF7F2] border-l-2 border-[#C5A059] px-4 py-3 rounded-r-lg leading-relaxed max-w-4xl">
                    {renderWithSujogCinzel(eduSection.note)}
                  </p>
                )}

                {eduSection.link && eduLinkTarget && (
                  <div className="pt-1">
                    <Link
                      to={eduLinkTarget.to}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>{renderWithSujogCinzel(eduSection.link.label)}</span>
                      <ChevronRight
                        className="w-4 h-4 text-[#85621E] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                )}
              </div>
            </section>
          );
        })}

      {/* ==========================================
          4. COMPLETE YOUR LOOK / CROSS-SELLING LINKS
          ========================================== */}
      <section
        aria-labelledby="category-pairing-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {pairingEyebrow}
            </p>
            <h2
              id="category-pairing-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {pairingHeading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {renderWithSujogCinzel(pairingBody)}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 sm:gap-5 ${
              config.crossLinks.length === 7
                ? 'sm:grid-cols-2 lg:grid-cols-4'
                : config.crossLinks.length === 6
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : config.crossLinks.length === 5
                    ? 'md:grid-cols-2 lg:grid-cols-6'
                    : config.crossLinks.length === 4
                      ? 'md:grid-cols-2 lg:grid-cols-4'
                      : 'md:grid-cols-3'
            }`}
          >
            {config.crossLinks.map((linkItem, idx) => {
              const locCross = localizedCat?.crossLinks[idx];
              const cTitle = locCross?.title || linkItem.title;
              const cDesc = locCross?.description || linkItem.description;
              const cLabel = locCross?.ctaLabel || linkItem.ctaLabel;
              const target = localizeHref(linkItem.href);
              const fiveCardSpanClass =
                config.crossLinks.length === 7 && idx === 6
                  ? 'sm:col-span-2 lg:col-span-2'
                  : config.crossLinks.length === 5
                    ? idx >= 3
                      ? idx === 4
                        ? 'md:col-span-2 lg:col-span-3'
                        : 'lg:col-span-3'
                      : 'lg:col-span-2'
                    : '';

              return (
                <Link
                  key={linkItem.href}
                  to={target.to}
                  className={`${fiveCardSpanClass} group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]`}
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                      {renderWithSujogCinzel(cTitle)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {renderWithSujogCinzel(cDesc)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27]">
                    <span>
                      {cLabel}
                      {target.isEnglishOnlyDestination &&
                      !cLabel.includes(t.brand.englishNoteTag)
                        ? ` (${t.brand.englishNoteTag})`
                        : ''}
                    </span>
                    <ChevronRight
                      className="w-4 h-4 text-[#85621E] group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]">
                {chrome.pairingAssistHeading}
              </p>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {chrome.pairingAssistBody}
              </p>
            </div>
            <WhatsAppButton
              label={chrome.pairingAssistBtn}
              ariaLabel={`${chrome.pairingAssistBtn} (WhatsApp)`}
              message={localizedMessages.stylingAssistance}
              enquiryType="matching_jewellery"
              buttonPlacement="category_guide"
              categoryId={config.categoryId}
              categoryName={categoryName}
              variant="primary"
              className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap shrink-0"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          4B. CATEGORY VIDEO RECOMMENDATIONS (HIDDEN ON 0 MATCHES)
          ========================================== */}
      <CategoryVideoRecommendations
        categoryId={config.id}
        categoryName={categoryName}
        routePath={activeRoutePath}
      />

      {/* ==========================================
          5. FAQ SECTION (NATIVE DETAILS FOR NO-JS ACCESS)
          ========================================== */}
      <section
        aria-labelledby="category-faq-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {chrome.faqEyebrow}
            </p>
            <h2
              id="category-faq-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {faqHeading}
            </h2>
            <AlpanaDivider variant="simple" />
          </div>

          <div className="space-y-3">
            {(localizedCat?.faqs || config.faqs).map((faq, idx) => (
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
              label={chrome.faqMoreQuestionBtn}
              ariaLabel={`${chrome.faqMoreQuestionBtn} (WhatsApp)`}
              message={localizedPrimaryMessage}
              enquiryType={config.enquiryType}
              buttonPlacement="category_faq"
              categoryId={config.categoryId}
              categoryName={categoryName}
              variant="secondary"
              className="px-6 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          6. VISIT OUR BOUTIQUE (MAHAVIR ENCLAVE CTA)
          ========================================== */}
      <section
        aria-labelledby="category-visit-heading"
        className="py-10 md:py-14 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {chrome.visitEyebrow}
              </p>
              <h2
                id="category-visit-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-white"
              >
                {chrome.visitHeadingPrefix ? `${chrome.visitHeadingPrefix} ` : ''}
                <span className="font-cinzel text-[#C5A059]">SUJOG</span>{' '}
                {chrome.visitHeadingSuffix}
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-light">
                {renderWithSujogCinzel(visitIntro)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                <div className="bg-white/5 border border-[#C5A059]/30 rounded-lg p-3.5 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{chrome.addressCardLabel}</span>
                  </p>
                  <p className="text-gray-100 leading-relaxed">
                    {t.collections.bottomCta.addressCountry}
                  </p>
                </div>

                <div className="bg-white/5 border border-[#C5A059]/30 rounded-lg p-3.5 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{chrome.timingsCardLabel}</span>
                  </p>
                  <p className="text-gray-100 leading-relaxed">
                    {chrome.openingHoursFull}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <BoutiqueAppointmentAction
                categoryId={config.categoryId}
                categoryName={categoryName}
                variant="dark"
                buttonPlacement="appointment_card"
              />

              <WhatsAppButton
                label={primaryCtaLabel}
                ariaLabel={primaryCtaAriaLabel}
                message={localizedPrimaryMessage}
                enquiryType={config.enquiryType}
                buttonPlacement="category_cta"
                categoryId={config.categoryId}
                categoryName={categoryName}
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
                    button_placement: 'category_cta',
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
                      button_placement: 'category_cta',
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
                      button_placement: 'category_cta',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-3 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Store className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span>{chrome.visitPageBtn}</span>
                </Link>
              </div>

              <div className="pt-1 text-center">
                <Link
                  to={delhiNcrGuideTarget.to}
                  className="inline-flex items-center justify-center gap-1 text-xs font-medium text-[#C5A059] hover:text-white underline decoration-[#C5A059]/60 underline-offset-4 transition-colors"
                >
                  <span>{t.shippingInfo.guideLink}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
