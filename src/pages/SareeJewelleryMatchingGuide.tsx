import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Camera,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Palette,
  Sparkles,
  Store,
  Youtube,
} from 'lucide-react';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { BoutiqueAppointmentAction } from '../components/BoutiqueAppointmentAction';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryVideoRecommendations } from '../components/CategoryVideoRecommendations';
import { JewelleryCollectionsTrio } from '../components/JewelleryCollectionsTrio';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { siteConfig } from '../config';
import {
  BLOUSE_NECKLINE_IDS,
  dispatchStylingColourSelection,
  KURTI_STYLE_IDS,
  SAREE_COLOUR_PRESETS,
  SAREE_FABRIC_CONFIG,
  SareeColourId,
  STYLING_GUIDE_ANCHORS,
  STYLING_GUIDE_MEDIA,
  StylingGuideAnchorId,
} from '../data/sareeJewelleryGuide';
import { useLanguage } from '../i18n';
import { normalizeLanguageAwarePath } from '../i18n/routes';
import { getRouteSEO } from '../seo/seoConfig';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import { trackConversionEvent } from '../utils/conversionEvents';
import {
  buildColourMatchingWhatsAppMessage,
  getLocalizedWhatsAppMessages,
} from '../utils/whatsapp';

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

export const SareeJewelleryMatchingGuide: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const copy = t.sareeJewelleryGuide;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const activeRoutePath = normalizeLanguageAwarePath(location.pathname);
  const routeSeo = getRouteSEO(activeRoutePath);

  const [selectedColour, setSelectedColour] =
    useState<SareeColourId>('red-maroon');
  const [hasMatchedVideos, setHasMatchedVideos] = useState(false);

  const colourTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const rawHash = (location.hash || window.location.hash || '').replace(
      /^#/,
      ''
    );
    if (
      rawHash &&
      STYLING_GUIDE_ANCHORS.includes(rawHash as StylingGuideAnchorId)
    ) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(rawHash);
        el?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatchStylingColourSelection(selectedColour);
    }, 0);
    return () => {
      window.clearTimeout(timer);
    };
  }, [selectedColour]);

  useEffect(() => {
    return () => {
      dispatchStylingColourSelection(null);
    };
  }, []);

  const handleSelectColour = (colourId: SareeColourId) => {
    setSelectedColour(colourId);
    dispatchStylingColourSelection(colourId);
  };

  const handleColourTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % SAREE_COLOUR_PRESETS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex =
        (currentIndex - 1 + SAREE_COLOUR_PRESETS.length) %
        SAREE_COLOUR_PRESETS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = SAREE_COLOUR_PRESETS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextPreset = SAREE_COLOUR_PRESETS[nextIndex];
      setSelectedColour(nextPreset.id);
      colourTabRefs.current[nextPreset.id]?.focus();
    }
  };

  const activePreset =
    SAREE_COLOUR_PRESETS.find((item) => item.id === selectedColour) ||
    SAREE_COLOUR_PRESETS[0];
  const activeColourCopy = copy.colourMatching.items[activePreset.id];
  const activeColourMessage = buildColourMatchingWhatsAppMessage(
    activePreset.id,
    language
  );

  const adJewelleryTarget = localizeHref('/american-diamond-jewellery');
  const goldPlatedJewelleryTarget = localizeHref('/gold-plated-jewellery');
  const oxidizedJewelleryTarget = localizeHref('/oxidized-jewellery');
  const visitUsTarget = localizeHref('/visit-us');
  const styleTarget = localizeHref('/style-with-sutapa');
  const kurtisTarget = localizeHref('/kurtis');
  const cottonKurtisTarget = localizeHref('/cotton-kurtis');

  const scrollToSection = (anchorId: StylingGuideAnchorId) => {
    trackConversionEvent('styling_anchor_click', {
      page_path: activeRoutePath,
      page_language: language,
      button_placement: 'guide_nav',
      styling_topic: anchorId,
    });
    const el = document.getElementById(anchorId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* ==========================================
          1. HERO SECTION
          ========================================== */}
      <section
        aria-labelledby="guide-hero-heading"
        className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-8 sm:py-12 md:py-14 border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex justify-start">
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
                id="guide-hero-heading"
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
                  message={localizedMessages.outfitMatching}
                  enquiryType="outfit_matching"
                  buttonPlacement="guide_hero"
                  categoryId="saree-jewellery-matching-guide"
                  categoryName={copy.videoTopicName}
                  stylingTopic="share_your_outfit"
                  variant="primary"
                  className="w-full sm:w-auto px-5 sm:px-6 py-3.5 text-sm sm:text-base whitespace-nowrap"
                  iconClassName="w-5 h-5 shrink-0"
                />

                <a
                  href="#colour-matching"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('colour-matching');
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 py-3.5 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                >
                  <Palette
                    className="w-4 h-4 text-[#85621E]"
                    aria-hidden="true"
                  />
                  <span>{copy.hero.secondaryCtaLabel}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-gray-700 pt-0.5">
                <span className="font-medium text-[#0F2C27]">
                  {copy.hero.curatedByLine}
                </span>
                <span aria-hidden="true" className="text-[#85621E]">
                  ·
                </span>
                <Link
                  to={adJewelleryTarget.to}
                  className="inline-flex items-center gap-1 font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
                >
                  <Sparkles
                    className="w-3.5 h-3.5 text-[#85621E]"
                    aria-hidden="true"
                  />
                  <span>{copy.adJewellery.exploreAdLinkLabel}</span>
                </Link>
                <span aria-hidden="true" className="text-[#85621E]">
                  ·
                </span>
                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: activeRoutePath,
                      page_language: language,
                      button_placement: 'guide_hero',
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
                    src={STYLING_GUIDE_MEDIA.heroImageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      STYLING_GUIDE_MEDIA.heroImageUrl
                    )}
                    sizes="(max-width: 639px) 340px, 440px"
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

      {/* ==========================================
          2. QUICK STYLING TOPIC JUMP NAV (7 PERMANENT ANCHORS)
          ========================================== */}
      <section
        aria-labelledby="guide-anchor-nav-heading"
        className="py-5 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                {copy.anchorNav.eyebrow}
              </p>
              <h2
                id="guide-anchor-nav-heading"
                className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]"
              >
                {copy.anchorNav.heading}
              </h2>
            </div>
            <p className="text-xs text-gray-600">{copy.anchorNav.helperText}</p>
          </div>

          <nav
            aria-label={copy.anchorNav.heading}
            className="flex flex-wrap gap-2"
          >
            {STYLING_GUIDE_ANCHORS.map((anchorId) => (
              <a
                key={anchorId}
                href={`#${anchorId}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(anchorId);
                }}
                className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-[#C5A059]/45 bg-[#FAF7F2] text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#C5A059] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                {copy.anchorNav.shortLabels[anchorId]}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ==========================================
          3. #share-your-outfit — SHARE GARMENT PHOTO VIA WHATSAPP
          ========================================== */}
      <section
        id="share-your-outfit"
        aria-labelledby="share-outfit-heading"
        className="scroll-mt-36 py-10 md:py-12 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] inline-flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.shareOutfit.eyebrow}</span>
                </p>
                <h2
                  id="share-outfit-heading"
                  className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug"
                >
                  {renderWithSujogCinzel(copy.shareOutfit.heading)}
                </h2>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-light">
                  {renderWithSujogCinzel(copy.shareOutfit.description)}
                </p>
                <p className="text-xs text-[#F5EFE6]/90 bg-white/10 border border-[#C5A059]/35 rounded-lg px-3.5 py-2 leading-relaxed">
                  {copy.shareOutfit.garmentOnlyNote}
                </p>
              </div>

              <div className="shrink-0 space-y-2 lg:text-right">
                <WhatsAppButton
                  label={copy.shareOutfit.ctaLabel}
                  ariaLabel={copy.shareOutfit.ctaAriaLabel}
                  message={localizedMessages.outfitMatching}
                  enquiryType="outfit_matching"
                  buttonPlacement="guide_share_outfit"
                  categoryId="saree-jewellery-matching-guide"
                  categoryName={copy.videoTopicName}
                  stylingTopic="share_your_outfit"
                  variant="primary"
                  className="w-full lg:w-auto px-6 py-3.5 text-sm sm:text-base border-[#C5A059]/50 whitespace-nowrap"
                  iconClassName="w-5 h-5 shrink-0"
                />
                <p className="text-[11px] text-gray-300 max-w-xs lg:ml-auto leading-relaxed">
                  {copy.shareOutfit.attachmentNote}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A059] mb-2.5">
                {copy.shareOutfit.howItWorksLabel}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {copy.shareOutfit.steps.map((stepText, idx) => (
                  <div
                    key={stepText}
                    className="bg-white/5 border border-[#C5A059]/30 rounded-xl px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-gray-100"
                  >
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C5A059] text-[#0F2C27] text-xs font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{stepText}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          4. #fabric-matching — FABRIC-BASED JEWELLERY PAIRING
          ========================================== */}
      <section
        id="fabric-matching"
        aria-labelledby="fabric-matching-heading"
        className="scroll-mt-36 py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.fabricMatching.eyebrow}
            </p>
            <h2
              id="fabric-matching-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {copy.fabricMatching.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {copy.fabricMatching.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SAREE_FABRIC_CONFIG.map((fabric, idx) => {
              const itemCopy = copy.fabricMatching.items[fabric.id];
              const target = localizeHref(fabric.targetHref);
              const spanClass =
                idx === SAREE_FABRIC_CONFIG.length - 1
                  ? 'md:col-span-2 lg:col-span-2'
                  : '';

              return (
                <article
                  key={fabric.id}
                  className={`${spanClass} bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 p-5 flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E] block">
                        {itemCopy.tag}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] leading-snug">
                        {itemCopy.title}
                      </h3>
                    </div>

                    <p className="text-sm text-gray-700 leading-relaxed font-light">
                      {itemCopy.guidance}
                    </p>

                    <div className="bg-white rounded-lg border border-[#C5A059]/25 p-3 space-y-1.5 text-xs sm:text-sm">
                      <p className="text-[#0F2C27] leading-relaxed">
                        <span className="font-semibold">
                          {copy.fabricMatching.jewelleryPairingLabel}:{' '}
                        </span>
                        <span className="text-gray-700">{itemCopy.adPairing}</span>
                      </p>
                      <p className="text-[#6B1224] leading-relaxed">
                        <span className="font-semibold">
                          {copy.fabricMatching.cautionLabel}:{' '}
                        </span>
                        <span>{itemCopy.cautionNote}</span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <Link
                      to={target.to}
                      onClick={() =>
                        trackConversionEvent('select_item', {
                          page_path: activeRoutePath,
                          page_language: language,
                          button_placement: 'guide_nav',
                          styling_topic: 'fabric_matching',
                          fabric_category: fabric.analyticsCategory,
                        })
                      }
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
                    >
                      <span>{itemCopy.ctaLabel}</span>
                      <ChevronRight
                        className="w-4 h-4 text-[#85621E]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          5. #colour-matching — INTERACTIVE + STATIC COLOUR MATCHER (10 COLOURS)
          ========================================== */}
      <section
        id="colour-matching"
        aria-labelledby="colour-matching-heading"
        className="scroll-mt-36 py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.colourMatching.eyebrow}
            </p>
            <h2
              id="colour-matching-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {copy.colourMatching.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {copy.colourMatching.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.colourMatching.selectorLabel}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5"
          >
            {SAREE_COLOUR_PRESETS.map((preset, index) => {
              const colourItem = copy.colourMatching.items[preset.id];
              const isSelected = preset.id === activePreset.id;

              return (
                <button
                  key={preset.id}
                  ref={(el) => {
                    colourTabRefs.current[preset.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`colour-tab-${preset.id}`}
                  aria-selected={isSelected}
                  aria-controls="active-colour-recommendation"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectColour(preset.id)}
                  onKeyDown={(e) => handleColourTabKeyDown(e, index)}
                  className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-left flex items-center gap-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059] ${
                    isSelected
                      ? 'bg-[#0F2C27] text-white border-[#0F2C27] shadow-sm'
                      : 'bg-white text-[#0F2C27] border-[#C5A059]/45 hover:bg-[#F5EFE6]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 rounded-full shrink-0 border"
                    style={{
                      background: preset.swatchBackground,
                      borderColor: preset.swatchBorder,
                    }}
                  />
                  <span className="leading-snug">{colourItem.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Interactive Recommendation Panel */}
          <div
            id="active-colour-recommendation"
            role="tabpanel"
            aria-labelledby={`colour-tab-${activePreset.id}`}
            className="bg-white rounded-2xl border border-[#C5A059]/45 p-5 sm:p-7 shadow-xs space-y-5"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#C5A059]/25 pb-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full border shrink-0 shadow-2xs"
                  style={{
                    background: activePreset.swatchBackground,
                    borderColor: activePreset.swatchBorder,
                  }}
                />
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]">
                    {activeColourCopy.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {activeColourCopy.swatchDescription}
                  </p>
                </div>
              </div>

              <WhatsAppButton
                label={copy.colourMatching.ctaLabel}
                ariaLabel={copy.colourMatching.ctaAriaLabelTemplate.replace(
                  /\{colour\}/g,
                  activeColourCopy.name
                )}
                message={activeColourMessage}
                enquiryType="colour_matching"
                buttonPlacement="guide_colour_matcher"
                categoryId="saree-jewellery-matching-guide"
                categoryName={copy.videoTopicName}
                stylingTopic="colour_matching"
                selectedColour={activePreset.analyticsValue}
                variant="primary"
                className="w-full md:w-auto px-5 py-3 text-sm whitespace-nowrap shrink-0"
              />
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/25 p-4 space-y-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E]">
                  {copy.colourMatching.fields.toneLabel}
                </dt>
                <dd className="text-[#0F2C27] font-medium leading-relaxed">
                  {activeColourCopy.bestTone}
                </dd>
              </div>

              <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/25 p-4 space-y-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E]">
                  {copy.colourMatching.fields.earringsLabel}
                </dt>
                <dd className="text-[#0F2C27] font-medium leading-relaxed">
                  {activeColourCopy.earrings}
                </dd>
              </div>

              <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/25 p-4 space-y-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E]">
                  {copy.colourMatching.fields.necklaceLabel}
                </dt>
                <dd className="text-[#0F2C27] font-medium leading-relaxed">
                  {activeColourCopy.necklace}
                </dd>
              </div>

              <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/25 p-4 space-y-1 md:col-span-1 lg:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E]">
                  {copy.colourMatching.fields.occasionLabel}
                </dt>
                <dd className="text-gray-700 leading-relaxed">
                  {activeColourCopy.occasionNote}
                </dd>
              </div>

              <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/25 p-4 space-y-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E]">
                  {copy.colourMatching.fields.minimalLabel}
                </dt>
                <dd className="text-gray-700 leading-relaxed">
                  {activeColourCopy.minimalAdvice}
                </dd>
              </div>
            </dl>
          </div>

          {/* Native progressive-disclosure index so all 10 combinations are always readable in static HTML without JS */}
          <details className="group bg-white rounded-xl border border-[#C5A059]/35">
            <summary className="list-none [&::-webkit-details-marker]:hidden min-h-[44px] px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] rounded-xl transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]">
              <span>{copy.colourMatching.allCombinationsDetailsLabel}</span>
              <ChevronDown
                className="w-4 h-4 text-[#85621E] shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#C5A059]/20 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {SAREE_COLOUR_PRESETS.map((preset) => {
                const entry = copy.colourMatching.items[preset.id];
                return (
                  <article
                    key={preset.id}
                    className="bg-[#FAF7F2] rounded-lg border border-[#C5A059]/25 p-4 space-y-1.5 text-xs sm:text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-3.5 rounded-full border shrink-0"
                        style={{
                          background: preset.swatchBackground,
                          borderColor: preset.swatchBorder,
                        }}
                      />
                      <h4 className="font-serif text-base font-bold text-[#0F2C27]">
                        {entry.name}
                      </h4>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      <span className="font-semibold text-[#0F2C27]">
                        {copy.colourMatching.fields.toneLabel}:{' '}
                      </span>
                      {entry.bestTone}
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <span className="font-semibold text-[#0F2C27]">
                        {copy.colourMatching.fields.earringsLabel}:{' '}
                      </span>
                      {entry.earrings}
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <span className="font-semibold text-[#0F2C27]">
                        {copy.colourMatching.fields.necklaceLabel}:{' '}
                      </span>
                      {entry.necklace}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      <span className="font-semibold text-[#0F2C27]">
                        {copy.colourMatching.fields.occasionLabel}:{' '}
                      </span>
                      {entry.occasionNote}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      <span className="font-semibold text-[#0F2C27]">
                        {copy.colourMatching.fields.minimalLabel}:{' '}
                      </span>
                      {entry.minimalAdvice}
                    </p>
                  </article>
                );
              })}
            </div>
          </details>
        </div>
      </section>

      {/* ==========================================
          6. #neckline-guide — BLOUSE NECKLINE REFERENCE
          ========================================== */}
      <section
        id="neckline-guide"
        aria-labelledby="neckline-guide-heading"
        className="scroll-mt-36 py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {copy.necklineGuide.eyebrow}
              </p>
              <h2
                id="neckline-guide-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
              >
                {copy.necklineGuide.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                {copy.necklineGuide.subtitle}
              </p>
            </div>

            <WhatsAppButton
              label={copy.necklineGuide.ctaLabel}
              ariaLabel={copy.necklineGuide.ctaAriaLabel}
              message={localizedMessages.necklineStyling}
              enquiryType="neckline_styling"
              buttonPlacement="guide_nav"
              categoryId="saree-jewellery-matching-guide"
              categoryName={copy.videoTopicName}
              stylingTopic="neckline_guide"
              variant="secondary"
              className="w-full md:w-auto px-5 py-3 text-xs sm:text-sm whitespace-nowrap shrink-0"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BLOUSE_NECKLINE_IDS.map((neckId) => {
              const neckCopy = copy.necklineGuide.items[neckId];
              return (
                <article
                  key={neckId}
                  className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/30 p-5 space-y-2"
                >
                  <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                    {neckCopy.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {neckCopy.suggestion}
                  </p>
                  <p className="text-xs font-medium text-[#85621E] pt-1 border-t border-[#C5A059]/20">
                    {neckCopy.balanceTip}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-gray-600 italic">
            {copy.necklineGuide.flexibilityNote}
          </p>
        </div>
      </section>

      {/* ==========================================
          7. #kurti-jewellery — MATCHING JEWELLERY WITH KURTIS
          ========================================== */}
      <section
        id="kurti-jewellery"
        aria-labelledby="kurti-jewellery-heading"
        className="scroll-mt-36 py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {copy.kurtiJewellery.eyebrow}
              </p>
              <h2
                id="kurti-jewellery-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
              >
                {copy.kurtiJewellery.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                {copy.kurtiJewellery.subtitle}
              </p>
            </div>

            <WhatsAppButton
              label={copy.kurtiJewellery.ctaLabel}
              ariaLabel={copy.kurtiJewellery.ctaAriaLabel}
              message={localizedMessages.kurtiJewelleryMatching}
              enquiryType="kurti_jewellery_matching"
              buttonPlacement="guide_kurti_jewellery"
              categoryId="saree-jewellery-matching-guide"
              categoryName={copy.videoTopicName}
              stylingTopic="kurti_jewellery"
              variant="primary"
              className="w-full md:w-auto px-5 py-3 text-sm whitespace-nowrap shrink-0"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {KURTI_STYLE_IDS.map((styleId) => {
              const styleCopy = copy.kurtiJewellery.items[styleId];
              return (
                <article
                  key={styleId}
                  className="bg-white rounded-xl border border-[#C5A059]/30 p-4 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                      {styleCopy.title}
                    </h3>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {styleCopy.recommendation}
                    </p>
                  </div>
                  <p className="text-[11px] font-medium text-[#85621E] pt-2 border-t border-[#C5A059]/20">
                    {styleCopy.accessoryTip}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to={kurtisTarget.to}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#C5A059]/45 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] transition-colors"
            >
              <span>{copy.kurtiJewellery.links.kurtis}</span>
              <ChevronRight
                className="w-3.5 h-3.5 text-[#85621E]"
                aria-hidden="true"
              />
            </Link>
            <Link
              to={cottonKurtisTarget.to}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#C5A059]/45 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] transition-colors"
            >
              <span>{copy.kurtiJewellery.links.cottonKurtis}</span>
              <ChevronRight
                className="w-3.5 h-3.5 text-[#85621E]"
                aria-hidden="true"
              />
            </Link>
            <Link
              to={adJewelleryTarget.to}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#C5A059]/45 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] transition-colors"
            >
              <span>{copy.kurtiJewellery.links.adJewellery}</span>
              <ChevronRight
                className="w-3.5 h-3.5 text-[#85621E]"
                aria-hidden="true"
              />
            </Link>
            {copy.kurtiJewellery.links.goldPlatedJewellery && (
              <Link
                to={goldPlatedJewelleryTarget.to}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#C5A059]/45 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] transition-colors"
              >
                <span>{copy.kurtiJewellery.links.goldPlatedJewellery}</span>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#85621E]"
                  aria-hidden="true"
                />
              </Link>
            )}
            {copy.kurtiJewellery.links.oxidizedJewellery && (
              <Link
                to={oxidizedJewelleryTarget.to}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#C5A059]/45 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] transition-colors"
              >
                <span>{copy.kurtiJewellery.links.oxidizedJewellery}</span>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#85621E]"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ==========================================
          8. #ad-jewellery — TRENDY AD JEWELLERY CROSS-SELL SECTION
          ========================================== */}
      <section
        id="ad-jewellery"
        aria-labelledby="guide-ad-jewellery-heading"
        className="scroll-mt-36 py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-2xl border border-[#C5A059]/45 shadow-sm">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white p-2">
                {STYLING_GUIDE_MEDIA.adJewelleryImageUrl ? (
                  <img
                    src={STYLING_GUIDE_MEDIA.adJewelleryImageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      STYLING_GUIDE_MEDIA.adJewelleryImageUrl
                    )}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 460px, 440px"
                    alt={copy.adJewellery.heading}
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

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.adJewellery.eyebrow, 'font-bold')}
            </p>
            <h2
              id="guide-ad-jewellery-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {copy.adJewellery.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {renderWithSujogCinzel(copy.adJewellery.intro)}
            </p>

            <p className="text-xs text-gray-700 bg-[#FAF7F2] border-l-2 border-[#C5A059] px-3.5 py-2.5 rounded-r-lg leading-relaxed">
              {renderWithSujogCinzel(
                copy.adJewellery.clarificationNote,
                'font-semibold text-[#0F2C27]'
              )}
            </p>

            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {copy.adJewellery.budgetNote}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <WhatsAppButton
                label={copy.adJewellery.primaryCtaLabel}
                ariaLabel={copy.adJewellery.primaryCtaAriaLabel}
                message={localizedMessages.adJewellery}
                enquiryType="ad_jewellery"
                buttonPlacement="guide_ad_jewellery"
                categoryId="saree-jewellery-matching-guide"
                categoryName={copy.videoTopicName}
                productCategory="Trendy AD Jewellery"
                stylingTopic="ad_jewellery"
                variant="primary"
                className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap"
              />
              <WhatsAppButton
                label={copy.adJewellery.budgetCtaLabel}
                ariaLabel={copy.adJewellery.budgetCtaAriaLabel}
                message={localizedMessages.jewelleryBudgetAssistance}
                enquiryType="jewellery_budget_assistance"
                buttonPlacement="guide_ad_jewellery"
                categoryId="saree-jewellery-matching-guide"
                categoryName={copy.videoTopicName}
                productCategory="Trendy AD Jewellery"
                stylingTopic="ad_jewellery_budget"
                variant="secondary"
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

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <JewelleryCollectionsTrio
            embedded
            sectionId="guide-jewellery-trio"
            eyebrow={copy.adJewellery.trioEyebrow}
            heading={copy.adJewellery.trioHeading}
            subtitle={copy.adJewellery.trioSubtitle}
          />
        </div>

        {copy.finishComparison && (
          <div
            id="jewellery-comparison"
            className="scroll-mt-44 sm:scroll-mt-36 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-6"
          >
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {copy.finishComparison.eyebrow}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#0F2C27] text-balance">
                {renderWithSujogCinzel(copy.finishComparison.heading)}
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                {renderWithSujogCinzel(copy.finishComparison.intro)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {copy.finishComparison.items.map((item) => {
                const target = localizeHref(item.href);
                return (
                  <article
                    key={item.id}
                    className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/40 p-5 flex flex-col justify-between gap-4 min-w-0"
                  >
                    <div className="space-y-3">
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] border-b border-[#C5A059]/30 pb-2">
                        {item.name}
                      </h4>
                      <dl className="space-y-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                            {copy.finishComparison!.fields.appearanceLabel}
                          </dt>
                          <dd className="break-words">{item.appearance}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                            {copy.finishComparison!.fields.outfitLabel}
                          </dt>
                          <dd className="break-words">{item.outfitPairing}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                            {copy.finishComparison!.fields.occasionLabel}
                          </dt>
                          <dd className="break-words">{item.occasionSuitability}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                            {copy.finishComparison!.fields.stylingLabel}
                          </dt>
                          <dd className="break-words">{item.stylingPreference}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                            {copy.finishComparison!.fields.careLabel}
                          </dt>
                          <dd className="break-words">{item.careConsiderations}</dd>
                        </div>
                      </dl>
                    </div>

                    <Link
                      to={target.to}
                      className="inline-flex items-center justify-between gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/55 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ChevronRight
                        className="w-4 h-4 text-[#85621E] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-gray-700 bg-[#FAF7F2] border-l-2 border-[#C5A059] px-4 py-3 rounded-r-lg leading-relaxed">
              {renderWithSujogCinzel(copy.finishComparison.clarificationNote)}
            </p>
          </div>
        )}
      </section>

      {/* ==========================================
          9. #styling-videos — PRIORITISED STYLE WITH SUTAPA VIDEOS OR ANCHOR FALLBACK
          ========================================== */}
      <CategoryVideoRecommendations
        categoryId="saree-jewellery-matching-guide"
        categoryName={copy.videoTopicName}
        routePath={activeRoutePath}
        prioritizePlaylist="style_with_sutapa"
        sectionId={hasMatchedVideos ? 'styling-videos' : undefined}
        onResolutionChange={setHasMatchedVideos}
      />

      {!hasMatchedVideos && (
        <section
          id="styling-videos"
          aria-labelledby="styling-videos-fallback-heading"
          className="scroll-mt-36 py-8 md:py-10 bg-[#FAF7F2] border-b border-[#C5A059]/25"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-[#C5A059]/35 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                  {copy.videosFallback.eyebrow}
                </p>
                <h2
                  id="styling-videos-fallback-heading"
                  className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]"
                >
                  {copy.videosFallback.heading}
                </h2>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {renderWithSujogCinzel(copy.videosFallback.description)}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
                <Link
                  to={styleTarget.to}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/50 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{copy.videosFallback.styleWithSutapaBtn}</span>
                  <ChevronRight
                    className="w-3.5 h-3.5 text-[#85621E]"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('youtube_click', {
                      page_path: activeRoutePath,
                      page_language: language,
                      button_placement: 'guide_nav',
                      social_platform: 'youtube',
                      link_destination: 'youtube',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border border-[#C5A059]/45 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Youtube className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.videosFallback.youtubeBtn}</span>
                </a>
                <WhatsAppButton
                  label={copy.videosFallback.whatsappBtn}
                  ariaLabel={copy.videosFallback.whatsappAriaLabel}
                  message={localizedMessages.sareeJewelleryMatching}
                  enquiryType="saree_jewellery_matching"
                  buttonPlacement="guide_nav"
                  categoryId="saree-jewellery-matching-guide"
                  categoryName={copy.videoTopicName}
                  stylingTopic="styling_videos"
                  variant="primary"
                  className="px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==========================================
          10. STYLING FAQs (NATIVE DETAILS FOR NO-JS ACCESS)
          ========================================== */}
      <section
        aria-labelledby="guide-faq-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {copy.faqs.eyebrow}
            </p>
            <h2
              id="guide-faq-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {copy.faqs.heading}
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
              message={localizedMessages.sareeJewelleryMatching}
              enquiryType="saree_jewellery_matching"
              buttonPlacement="guide_faq"
              categoryId="saree-jewellery-matching-guide"
              categoryName={copy.videoTopicName}
              stylingTopic="faq"
              variant="secondary"
              className="px-6 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          11. RELATED COLLECTIONS (CROSS-LINKS)
          ========================================== */}
      <section
        aria-labelledby="guide-cross-links-heading"
        className="py-10 md:py-12 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.crossLinks.eyebrow, 'font-bold')}
            </p>
            <h2
              id="guide-cross-links-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.crossLinks.heading)}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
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
          12. VISIT OUR BOUTIQUE (MAHAVIR ENCLAVE CTA)
          ========================================== */}
      <section aria-labelledby="guide-visit-heading" className="py-10 md:py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {renderWithSujogCinzel(copy.localVisit.eyebrow, 'font-bold')}
              </p>
              <h2
                id="guide-visit-heading"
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
                categoryId="saree-jewellery-matching-guide"
                categoryName={copy.localVisit.appointmentCategoryName}
                buttonPlacement="guide_visit"
                variant="light"
                className="w-full"
              />

              <Link
                to={visitUsTarget.to}
                onClick={() =>
                  trackConversionEvent('visit_store_click', {
                    page_path: activeRoutePath,
                    page_language: language,
                    button_placement: 'guide_visit',
                    link_destination: 'visit_store',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] bg-transparent hover:bg-white/10 text-white px-5 py-3 rounded-md text-sm font-semibold border border-white/30 transition-colors"
              >
                <span>{copy.localVisit.visitPageBtn}</span>
                <ChevronRight
                  className="w-4 h-4 text-[#C5A059]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
