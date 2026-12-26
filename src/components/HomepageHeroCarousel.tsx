import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HeroBannerAsset } from '../data/cloudinaryMedia';
import {
  getHeroResponsiveSrcSet,
  getOptimizedHeroBannerUrl,
} from '../utils/responsiveImages';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { useLanguage } from '../i18n';
import type { AppLanguage } from '../i18n/routes';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface HeroCarouselSlideCopy {
  alt: string;
  eyebrow?: string;
  headline?: string;
  caption: string;
  ctaLabel: string;
  whatsappMessage: string;
  linkAria?: string;
}

export interface HeroCarouselLabels {
  regionAria: string;
  prevAria: string;
  nextAria: string;
  pauseAria: string;
  playAria: string;
  goToSlideAria: string;
  slides: Record<HeroBannerAsset['id'], HeroCarouselSlideCopy>;
}

interface HomepageHeroCarouselProps {
  banners: readonly HeroBannerAsset[];
  language: AppLanguage;
  labels: HeroCarouselLabels;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  defaultIntervalMs?: number;
}

function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReduced(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  return prefersReduced;
}

function getCleanOverlayClasses(tone: HeroBannerAsset['overlayTone']) {
  if (tone === 'warm-light') {
    return {
      scrim:
        'bg-[linear-gradient(90deg,rgba(250,247,242,0)_0%,rgba(250,247,242,0)_54%,rgba(247,239,224,0.82)_72%,rgba(247,239,224,0.96)_100%)]',
      eyebrow: 'text-[#85621E]',
      headline: 'text-[#0F2C27]',
      body: 'text-[#2D3748]',
      cta: 'bg-[#0F2C27] hover:bg-[#133830] text-[#FAF7F2] border border-[#C5A059]/60',
    };
  }
  if (tone === 'terracotta-dark') {
    return {
      scrim:
        'bg-[linear-gradient(90deg,rgba(15,44,39,0)_0%,rgba(15,44,39,0)_54%,rgba(38,24,16,0.72)_74%,rgba(28,18,12,0.9)_100%)]',
      eyebrow: 'text-[#E8D5A8]',
      headline: 'text-[#FAF7F2]',
      body: 'text-[#F5EFE6]/90',
      cta: 'bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] border border-[#E8D5A8]/70',
    };
  }
  // emerald-dark (default for SJ-HERO-004 AD Jewellery)
  return {
    scrim:
      'bg-[linear-gradient(90deg,rgba(15,44,39,0)_0%,rgba(15,44,39,0)_56%,rgba(15,44,39,0.74)_75%,rgba(11,34,30,0.92)_100%)]',
    eyebrow: 'text-[#E8D5A8]',
    headline: 'text-[#FAF7F2]',
    body: 'text-[#FAF7F2]/90',
    cta: 'bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] border border-[#E8D5A8]/70',
  };
}

export const HomepageHeroCarousel: React.FC<HomepageHeroCarouselProps> = ({
  banners,
  language,
  labels,
  activeIndex,
  onActiveIndexChange,
  defaultIntervalMs = 5000,
}) => {
  const { localizeHref } = useLanguage();
  const totalSlides = banners.length;
  const safeActiveIndex =
    totalSlides > 0 ? Math.min(Math.max(activeIndex, 0), totalSlides - 1) : 0;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [loadedIds, setLoadedIds] = useState<Set<string>>(() => {
    const firstId = banners[0]?.id;
    return firstId ? new Set([firstId]) : new Set();
  });
  const [announceText, setAnnounceText] = useState('');

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (totalSlides > 0 && activeIndex !== safeActiveIndex) {
      onActiveIndexChange(safeActiveIndex);
    }
  }, [activeIndex, onActiveIndexChange, safeActiveIndex, totalSlides]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const handleVisibility = () => setIsPageHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Load only the active and immediately adjacent slides (never preload all 8)
  useEffect(() => {
    if (!hydrated || totalSlides === 0) return;
    setLoadedIds((prev) => {
      const currId = banners[safeActiveIndex]?.id;
      const nextId = banners[(safeActiveIndex + 1) % totalSlides]?.id;
      const prevId =
        banners[(safeActiveIndex - 1 + totalSlides) % totalSlides]?.id;
      if (
        (!currId || prev.has(currId)) &&
        (!nextId || prev.has(nextId)) &&
        (!prevId || prev.has(prevId))
      ) {
        return prev;
      }
      const next = new Set(prev);
      if (currId) next.add(currId);
      if (nextId) next.add(nextId);
      if (prevId) next.add(prevId);
      return next;
    });
  }, [banners, hydrated, safeActiveIndex, totalSlides]);

  const goToSlide = useCallback(
    (index: number, announce = false) => {
      if (totalSlides === 0) return;
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      onActiveIndexChange(normalized);
      if (announce) {
        const banner = banners[normalized];
        const alt = banner ? (labels.slides[banner.id]?.alt ?? '') : '';
        setAnnounceText(`${normalized + 1} / ${totalSlides}: ${alt}`);
      }
    },
    [banners, labels.slides, onActiveIndexChange, totalSlides]
  );

  const handleNext = useCallback(
    () => goToSlide(safeActiveIndex + 1, true),
    [goToSlide, safeActiveIndex]
  );

  const handlePrev = useCallback(
    () => goToSlide(safeActiveIndex - 1, true),
    [goToSlide, safeActiveIndex]
  );

  const activeBanner = banners[safeActiveIndex];
  const activeCopy = activeBanner ? labels.slides[activeBanner.id] : undefined;
  const activeDurationMs = activeBanner?.durationMs ?? defaultIntervalMs;

  useEffect(() => {
    if (
      totalSlides <= 1 ||
      prefersReducedMotion ||
      isPaused ||
      isHovered ||
      hasFocusWithin ||
      isPageHidden
    ) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      onActiveIndexChange((safeActiveIndex + 1) % totalSlides);
    }, activeDurationMs);

    return () => window.clearTimeout(timer);
  }, [
    activeDurationMs,
    hasFocusWithin,
    isHovered,
    isPageHidden,
    isPaused,
    onActiveIndexChange,
    prefersReducedMotion,
    safeActiveIndex,
    totalSlides,
  ]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(totalSlides - 1, true);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = event.touches[0];
    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy)) {
      touchDeltaX.current = dx;
    }
  };

  const handleTouchEnd = () => {
    const SWIPE_THRESHOLD = 40;
    if (Math.abs(touchDeltaX.current) >= SWIPE_THRESHOLD) {
      if (touchDeltaX.current < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    touchDeltaX.current = 0;
  };

  const trackRouteClick = (banner: HeroBannerAsset) => {
    trackConversionEvent('select_item', {
      page_language: language,
      button_placement: 'hero',
      gallery_image_id: banner.id,
      product_category: banner.productCategory,
      category_id: banner.categoryId,
    });
  };

  const trackWhatsAppClick = (banner: HeroBannerAsset) => {
    trackConversionEvent('whatsapp_click', {
      page_language: language,
      button_placement: 'hero',
      enquiry_type: banner.enquiryType ?? 'product_availability',
      gallery_image_id: banner.id,
      product_category: banner.productCategory,
      category_id: banner.categoryId,
      link_destination: 'whatsapp',
    });
  };

  const buildSlideWaHref = (
    banner: HeroBannerAsset,
    copy: HeroCarouselSlideCopy
  ) =>
    buildWhatsAppUrl({
      language,
      enquiryType: banner.enquiryType ?? 'product_availability',
      buttonPlacement: 'hero',
      categoryId: banner.categoryId,
      customMessage: copy.whatsappMessage,
    });

  const formatCounter = (num: number) => String(num).padStart(2, '0');

  if (totalSlides === 0 || !activeBanner || !activeCopy) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.regionAria}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHasFocusWithin(false);
        }
      }}
      className="relative w-full bg-[#0F2C27] select-none"
    >
      {/* Exact 8:3 (2048x768) panoramic photography stage — zero cropping or stretching across all viewports */}
      <div
        className="relative w-full aspect-[8/3] max-w-[1920px] mx-auto overflow-hidden bg-[#F5EFE6]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {banners.map((banner, index) => {
          const isActive = index === safeActiveIndex;
          const slideCopy = labels.slides[banner.id];
          const shouldEagerLoad = index === 0 || loadedIds.has(banner.id);
          const optimizedSrc = getOptimizedHeroBannerUrl(banner.url, 1440);
          const srcSet = getHeroResponsiveSrcSet(banner.url);
          const isClean = banner.variant === 'clean';
          const cleanStyles = isClean
            ? getCleanOverlayClasses(banner.overlayTone)
            : null;
          const routeTarget =
            banner.ctaType === 'route' && banner.ctaRoute
              ? localizeHref(banner.ctaRoute)
              : null;

          const imgElement = (
            <img
              src={optimizedSrc}
              srcSet={srcSet}
              sizes="100vw"
              alt={slideCopy?.alt ?? `SUJOG Boutique banner ${index + 1}`}
              width={banner.width}
              height={banner.height}
              loading={shouldEagerLoad ? 'eager' : 'lazy'}
              decoding={index === 0 ? 'sync' : 'async'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover object-center"
            />
          );

          return (
            <div
              key={banner.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${totalSlides}`}
              aria-hidden={!isActive}
              data-hero-slide={banner.id}
              data-hero-variant={banner.variant}
              data-hero-duration={banner.durationMs}
              data-active={isActive ? 'true' : 'false'}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                isActive
                  ? 'opacity-100 z-10'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {imgElement}

              {/* Restrained right-side HTML overlay ONLY on clean (unbranded) photographs at md+ viewports */}
              {isClean && cleanStyles && slideCopy?.headline && (
                <div
                  className={`hidden md:flex absolute inset-0 items-center justify-end pointer-events-none ${cleanStyles.scrim}`}
                >
                  <div className="w-[44%] lg:w-[39%] xl:w-[36%] pr-16 lg:pr-20 xl:pr-24 text-right space-y-1.5 lg:space-y-2.5">
                    {slideCopy.eyebrow && (
                      <p
                        className={`text-[10px] lg:text-xs font-semibold uppercase tracking-[0.2em] ${cleanStyles.eyebrow}`}
                      >
                        {slideCopy.eyebrow}
                      </p>
                    )}
                    <p
                      className={`font-serif text-xl lg:text-3xl xl:text-4xl font-bold leading-[1.12] text-balance ${cleanStyles.headline}`}
                    >
                      {slideCopy.headline}
                    </p>
                    <p
                      className={`text-[11px] lg:text-sm leading-snug max-w-[34ch] ml-auto ${cleanStyles.body}`}
                    >
                      {slideCopy.caption}
                    </p>
                    {routeTarget ? (
                      <div className="pt-1 pointer-events-auto flex justify-end">
                        <Link
                          to={routeTarget.to}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => trackRouteClick(banner)}
                          aria-label={slideCopy.linkAria ?? slideCopy.ctaLabel}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] lg:min-h-[44px] px-4 lg:px-5 py-2 rounded-md text-xs lg:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059] ${cleanStyles.cta}`}
                        >
                          <span>{slideCopy.ctaLabel}</span>
                          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
              {/* Accessible localized description only on branded slides (slides 1–5) — no duplicated or overlapping artwork text */}
              {!isClean && slideCopy && (
                <span className="sr-only">{slideCopy.caption}</span>
              )}
            </div>
          );
        })}

        {/* Subtle desktop/tablet outer-edge chevron controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label={labels.prevAria}
          className="hidden sm:inline-flex items-center justify-center absolute left-2.5 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-[#0F2C27]/60 hover:bg-[#0F2C27]/88 text-[#FAF7F2] border border-[#C5A059]/65 shadow-sm transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
        >
          <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={labels.nextAria}
          className="hidden sm:inline-flex items-center justify-center absolute right-2.5 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-[#0F2C27]/60 hover:bg-[#0F2C27]/88 text-[#FAF7F2] border border-[#C5A059]/65 shadow-sm transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
        >
          <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile-only localized caption + contextual CTA bar for ALL 8 slides.
          Hidden unconditionally on md+ so all 8 slides share identical desktop height and SujogExpress never shifts.
          CSS grid stacking keeps mobile height fixed to the tallest slide (0px jump during transitions). */}
      <div
        data-hero-mobile-bar="true"
        className="w-full bg-[#133830] border-t border-[#C5A059]/30 md:hidden"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 grid grid-cols-1">
          {banners.map((banner, index) => {
            const isActive = index === safeActiveIndex;
            const slideCopy = labels.slides[banner.id];
            if (!slideCopy) return null;
            const routeTarget =
              banner.ctaType === 'route' && banner.ctaRoute
                ? localizeHref(banner.ctaRoute)
                : null;

            return (
              <div
                key={`mobile-bar-${banner.id}`}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 transition-opacity duration-300 motion-reduce:transition-none ${
                  isActive
                    ? 'visible opacity-100'
                    : 'invisible opacity-0 pointer-events-none select-none'
                }`}
              >
                <p
                  data-hero-caption={isActive ? banner.id : undefined}
                  className="text-xs sm:text-[13px] text-[#FAF7F2]/95 leading-snug text-center sm:text-left min-w-0"
                >
                  {slideCopy.caption}
                </p>

                <div className="shrink-0 flex justify-center sm:justify-end">
                  {banner.ctaType === 'whatsapp' ? (
                    <a
                      href={buildSlideWaHref(banner, slideCopy)}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isActive ? 0 : -1}
                      aria-label={slideCopy.linkAria ?? slideCopy.ctaLabel}
                      onClick={() => trackWhatsAppClick(banner)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-1.5 rounded-md bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#133830] focus-visible:ring-[#E8D5A8]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>{slideCopy.ctaLabel}</span>
                    </a>
                  ) : routeTarget ? (
                    <Link
                      to={routeTarget.to}
                      tabIndex={isActive ? 0 : -1}
                      aria-label={slideCopy.linkAria ?? slideCopy.ctaLabel}
                      onClick={() => trackRouteClick(banner)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-md bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/70 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#133830] focus-visible:ring-[#E8D5A8]"
                    >
                      <span>{slideCopy.ctaLabel}</span>
                      <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slim emerald & antique-gold carousel controls bar.
          On md+, branded slides (1–5) render their contextual CTA in this bar next to play/pause
          so the hero artwork stays 100% unobstructed and total carousel height never shifts. */}
      <div className="w-full bg-[#0F2C27] border-t border-[#C5A059]/25">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-2 md:gap-4">
          <div className="flex items-center justify-between md:justify-start gap-2 md:gap-5 flex-1 md:flex-initial min-w-0">
            <span
              aria-hidden="true"
              data-hero-counter="true"
              className="text-[11px] font-medium tracking-[0.18em] text-[#E8D5A8] tabular-nums shrink-0"
            >
              {formatCounter(safeActiveIndex + 1)} / {formatCounter(totalSlides)}
            </span>

            <div className="flex items-center justify-center gap-0.5 sm:gap-1.5 mx-auto md:mx-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={labels.prevAria}
                className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-[#FAF7F2]/85 hover:text-[#E8D5A8] cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-0.5 sm:gap-1">
                {banners.map((banner, index) => {
                  const isActive = index === safeActiveIndex;
                  const dotAria = labels.goToSlideAria.replace(
                    '{number}',
                    String(index + 1)
                  );
                  return (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => goToSlide(index, true)}
                      aria-label={dotAria}
                      aria-current={isActive ? 'true' : undefined}
                      className="inline-flex items-center justify-center min-w-[20px] sm:min-w-[24px] h-8 px-0.5 sm:px-1 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-full"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                          isActive
                            ? 'w-5 sm:w-8 bg-[#C5A059]'
                            : 'w-1.5 sm:w-2 bg-[#FAF7F2]/40 hover:bg-[#FAF7F2]/75'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={labels.nextAria}
                className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-[#FAF7F2]/85 hover:text-[#E8D5A8] cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {activeBanner.variant !== 'clean' && (() => {
              const activeRoute =
                activeBanner.ctaType === 'route' && activeBanner.ctaRoute
                  ? localizeHref(activeBanner.ctaRoute)
                  : null;
              return (
                <div
                  data-hero-cta-placement="controls-bar"
                  className="hidden md:flex items-center"
                >
                  {activeBanner.ctaType === 'whatsapp' ? (
                    <a
                      href={buildSlideWaHref(activeBanner, activeCopy)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={activeCopy.linkAria ?? activeCopy.ctaLabel}
                      onClick={() => trackWhatsAppClick(activeBanner)}
                      className="inline-flex items-center justify-center gap-1.5 h-[30px] px-3.5 rounded-full bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-xs font-bold shadow-sm transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2C27] focus-visible:ring-[#E8D5A8]"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{activeCopy.ctaLabel}</span>
                    </a>
                  ) : activeRoute ? (
                    <Link
                      to={activeRoute.to}
                      aria-label={activeCopy.linkAria ?? activeCopy.ctaLabel}
                      onClick={() => trackRouteClick(activeBanner)}
                      className="inline-flex items-center justify-center gap-1 h-[30px] px-3.5 rounded-full bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/70 text-xs font-semibold shadow-sm transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2C27] focus-visible:ring-[#E8D5A8]"
                    >
                      <span>{activeCopy.ctaLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              );
            })()}

            <button
              type="button"
              data-pause-control="carousel"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={isPaused ? labels.playAria : labels.pauseAria}
              title={isPaused ? labels.playAria : labels.pauseAria}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#E8D5A8] hover:text-white hover:bg-white/10 border border-[#C5A059]/40 transition-colors shrink-0 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Screen-reader announcement for manual navigation only */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announceText}
      </p>
    </div>
  );
};
