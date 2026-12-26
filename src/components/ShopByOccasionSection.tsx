import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  OCCASION_DISCOVERY_ITEMS,
  OccasionDiscoveryItem,
} from '../data/homepageDiscovery';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import { buildOccasionEnquiryMessage } from '../utils/whatsapp';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';

interface ShopByOccasionSectionProps {
  occasions?: OccasionDiscoveryItem[];
}

export const ShopByOccasionSection: React.FC<ShopByOccasionSectionProps> = ({
  occasions = OCCASION_DISCOVERY_ITEMS,
}) => {
  const { language, t, localizeHref } = useLanguage();
  const sec = t.home.shopByOccasion;

  const [selectedId, setSelectedId] = useState<string>(
    occasions[0]?.id || 'haldi-ceremony'
  );
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollFades = useCallback(() => {
    const el = tablistRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollFades();
    const el = tablistRef.current;
    if (!el) return;

    const handleResize = () => updateScrollFades();
    window.addEventListener('resize', handleResize);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(el);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, [updateScrollFades, occasions.length, language]);

  const activeOccasion =
    occasions.find((item) => item.id === selectedId) || occasions[0];

  if (!activeOccasion) {
    return null;
  }

  const activeCopy = sec.items[activeOccasion.id];
  const activeName = activeCopy?.name || activeOccasion.name;
  const activeSubtitle = activeCopy?.subtitle || activeOccasion.subtitle;
  const activeStylingNote = activeCopy?.stylingNote || activeOccasion.stylingNote;
  const activeGarmentHint = activeCopy?.garmentHint || activeOccasion.garmentHint;
  const activeImageAlt = activeCopy?.imageAlt || activeOccasion.imageAlt;

  const enquiryMessage =
    language === 'en' && activeOccasion.whatsappPromptOverride
      ? activeOccasion.whatsappPromptOverride
      : buildOccasionEnquiryMessage({
          occasionName: activeName,
          garmentHint: activeGarmentHint,
          language,
        });

  const adTarget = localizeHref('/collections#trendy-ad-jewellery');
  const collectionTarget = localizeHref(activeOccasion.collectionHref);
  const ctaLabel = `${sec.enquireCtaPrefix} ${activeName} ${sec.enquireCtaSuffix}`.trim();

  const handleSelectTab = (id: string, index: number, focusTab = false) => {
    setSelectedId(id);
    const btn = tabRefs.current[index];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      if (focusTab) {
        btn.focus();
      }
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % occasions.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + occasions.length) % occasions.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = occasions.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const target = occasions[nextIndex];
      if (target) {
        handleSelectTab(target.id, nextIndex, true);
      }
    }
  };

  const activeTabId = `occasion-tab-${activeOccasion.id}`;
  const panelId = `occasion-panel-${activeOccasion.id}`;

  return (
    <section
      aria-labelledby="shop-by-occasion-heading"
      className="py-6 md:py-9 bg-white border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-4 md:mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
            {sec.eyebrow}
          </p>
          <h2
            id="shop-by-occasion-heading"
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] mt-1 text-balance"
          >
            {sec.heading}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-gray-700 font-light">
            {sec.subtitle}
          </p>
        </div>

        {/* Horizontal scrollable occasion strip on mobile with boundary-aware fades; wrapping tabs on md+ */}
        <div className="relative mb-4 sm:mb-5">
          <div
            aria-hidden="true"
            className={`md:hidden pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-white via-white/80 to-transparent z-10 transition-opacity duration-150 ${
              canScrollLeft ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className={`md:hidden pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/80 to-transparent z-10 transition-opacity duration-150 ${
              canScrollRight ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div
            ref={tablistRef}
            role="tablist"
            aria-label={sec.tablistAria}
            onScroll={updateScrollFades}
            className="flex overflow-x-auto md:overflow-visible md:flex-wrap gap-2 pb-1 md:pb-0 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {occasions.map((occasion, idx) => {
              const isSelected = occasion.id === activeOccasion.id;
              const occasionName = sec.items[occasion.id]?.name || occasion.name;
              const tabId = `occasion-tab-${occasion.id}`;
              return (
                <button
                  key={occasion.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`occasion-panel-${occasion.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectTab(occasion.id, idx, false)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#85621E] ${
                    isSelected
                      ? 'bg-[#0F2C27] text-[#C5A059] border border-[#0F2C27]'
                      : 'bg-[#FAF7F2] text-[#0F2C27] border border-[#C5A059]/45 hover:bg-[#F5EFE6]'
                  }`}
                >
                  {occasionName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced spotlight panel */}
        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={activeTabId}
          className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 bg-white p-3 sm:p-4 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#C5A059]/25">
            <div className="relative w-full max-w-[380px] aspect-square overflow-hidden rounded-lg bg-white">
              <img
                src={activeOccasion.imageUrl}
                srcSet={getResponsiveSrcSetWith1200(activeOccasion.imageUrl)}
                sizes="(max-width: 1023px) 92vw, 380px"
                alt={activeImageAlt}
                width={1254}
                height={1254}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-4 sm:p-7 flex flex-col justify-center space-y-3">
            <div>
              <p className="text-xs font-semibold text-[#85621E] uppercase tracking-wider">
                {sec.spotlightEyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] mt-0.5">
                {activeName}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-gray-600 mt-0.5">
                {activeSubtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {activeStylingNote}
            </p>

            {(activeOccasion.id === 'wedding-celebrations' ||
              activeOccasion.id === 'festive-wear') && (
              <p className="text-xs sm:text-sm text-[#0F2C27] bg-white px-3.5 py-2.5 rounded-lg border border-[#C5A059]/35">
                {sec.adPairPrefix}{' '}
                <Link
                  to={adTarget.to}
                  className="font-semibold underline decoration-[#C5A059] underline-offset-4 hover:text-[#133830]"
                >
                  {sec.adPairLink}
                </Link>
                {' '}
                {sec.adPairSuffix}
              </p>
            )}

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:flex-wrap gap-2.5 sm:gap-3">
              <WhatsAppButton
                label={ctaLabel}
                ariaLabel={`${ctaLabel} (WhatsApp)`}
                message={enquiryMessage}
                enquiryType="occasion_enquiry"
                buttonPlacement="shop_by_occasion"
                categoryName={activeName}
                variant="primary"
                className="w-full sm:w-auto px-5 py-2.5 sm:py-3 text-sm sm:whitespace-nowrap"
              />

              <Link
                to={collectionTarget.to}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#0F2C27] bg-white hover:bg-[#F5EFE6] border border-[#C5A059]/45 rounded-md transition-colors whitespace-nowrap"
              >
                <span>
                  {sec.viewCollection}
                  {collectionTarget.isEnglishOnlyDestination
                    ? ` (${t.brand.englishNoteTag})`
                    : ''}
                </span>
                <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
