import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AdJewellerySectionGroup,
  KurtiFilterGroup,
  ShowroomGalleryFeaturedBanner,
  ShowroomGalleryPhoto,
} from '../data/showroomGalleries';
import { useLanguage } from '../i18n';
import { buildGalleryDesignEnquiryMessage } from '../utils/whatsapp';
import {
  getOptimizedProductImageUrl,
  getPortraitProductSrcSet,
  getResponsiveSrcSet,
  getResponsiveSrcSetWith1200,
} from '../utils/responsiveImages';
import { WhatsAppButton } from './WhatsAppButton';
import { ConversionEnquiryType } from '../utils/conversionEvents';

interface ShowroomGalleryProps {
  photos: ShowroomGalleryPhoto[];
  routePath: string;
  categoryId: string;
  categoryName: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  fallbackPromptTitle?: string;
  fallbackPromptCopy?: string;
  fallbackMessage?: string;
  fallbackEnquiryType?: ConversionEnquiryType;
  featuredBanner?: ShowroomGalleryFeaturedBanner;
  catalogKind?: 'saree' | 'kurti' | 'jewellery';
}

function hasEmbeddedBatchCode(code?: string): boolean {
  if (!code) return false;
  if (/^SJ-(GLJ|OXJ)-\d{3}$/.test(code)) return true;
  const adjMatch = code.match(/^SJ-ADJ-(\d{3})$/);
  if (adjMatch) {
    const num = Number(adjMatch[1]);
    return num >= 7;
  }
  return false;
}

function renderWithSujogCinzel(text: string): React.ReactNode {
  if (!text.includes('SUJOG')) return text;
  return text.split(/(SUJOG)/g).map((part, idx) =>
    part === 'SUJOG' ? (
      <span key={idx} className="font-cinzel font-semibold text-[#0F2C27]">
        SUJOG
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const ShowroomGallery: React.FC<ShowroomGalleryProps> = ({
  photos,
  routePath,
  categoryId,
  categoryName,
  eyebrow,
  heading,
  intro,
  fallbackPromptTitle,
  fallbackPromptCopy,
  fallbackMessage,
  fallbackEnquiryType = 'product_availability',
  featuredBanner,
  catalogKind = 'saree',
}) => {
  const location = useLocation();
  const { language, t } = useLanguage();
  const copy = t.chrome.showroomGallery;

  const resolvedEyebrow = eyebrow || copy.eyebrow;
  const resolvedHeading =
    heading ||
    copy.headingTemplate.replace(/\{category(?:Name)?\}/g, categoryName);
  const resolvedIntro = intro || copy.intro;
  const resolvedFallbackTitle = fallbackPromptTitle || copy.fallbackTitle;
  const resolvedFallbackCopy =
    fallbackPromptCopy ||
    copy.fallbackCopyTemplate.replace(/\{category(?:Name)?\}/g, categoryName);
  const fallbackCtaLabel = copy.fallbackCtaTemplate.replace(
    /\{category(?:Name)?\}/g,
    categoryName
  );

  const getPhotoCopy = (photo: ShowroomGalleryPhoto) => {
    const localized = copy.photoCopy[photo.id];
    return {
      title: localized?.title || photo.title,
      caption: localized?.caption || photo.caption,
      pairing: localized?.pairing || photo.pairing,
      occasion: localized?.occasion || photo.occasion,
      alt: localized?.alt || photo.alt,
      additionalAlts: localized?.additionalAlts,
    };
  };

  const getPhotoFrames = (photo: ShowroomGalleryPhoto) => {
    const photoCopy = getPhotoCopy(photo);
    const resolveViewLabel = (
      viewType: 'detail' | 'flatLay' | 'model' | 'set' | 'pair' | 'lifestyle' | 'drape'
    ) => {
      if (viewType === 'model') return copy.viewLabels.model;
      if (viewType === 'flatLay') return copy.viewLabels.flatLay;
      if (viewType === 'set') return copy.viewLabels.set || copy.viewLabels.detail;
      if (viewType === 'pair') return copy.viewLabels.pair || copy.viewLabels.detail;
      if (viewType === 'lifestyle') return copy.viewLabels.lifestyle || 'Lifestyle';
      if (viewType === 'drape') return copy.viewLabels.drape || 'Drape';
      return copy.viewLabels.detail;
    };
    const primary = {
      imageUrl: photo.imageUrl,
      alt: photoCopy.alt,
      label: photo.primaryViewType
        ? resolveViewLabel(photo.primaryViewType)
        : catalogKind === 'jewellery'
          ? copy.viewLabels.detail
          : copy.viewLabels.model,
      width: photo.width || 1254,
      height: photo.height || 1254,
    };
    const extras = (photo.additionalImages || []).map((extra, idx) => ({
      imageUrl: extra.imageUrl,
      alt: photoCopy.additionalAlts?.[idx] || extra.alt,
      label: resolveViewLabel(extra.viewType),
      width: extra.width || 1254,
      height: extra.height || 1254,
    }));
    return [primary, ...extras];
  };

  const featuredBannerCopy =
    featuredBanner?.copyKey === 'featuredOxidized' && copy.featuredOxidized
      ? copy.featuredOxidized
      : copy.featuredJamdani;

  const isCatalogGallery = photos.some((p) => Boolean(p.referenceCode));
  const hasCategoryFilters = photos.some((p) => Boolean(p.filterGroup));
  const hasSectionGroups = photos.some((p) => Boolean(p.sectionGroup));
  const INITIAL_VISIBLE_COUNT = 8;
  const AD_SECTION_ORDER: AdJewellerySectionGroup[] = [
    'necklace-sets',
    'statement-earrings',
    'everyday',
    'inspiration',
  ];

  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const filterBarRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasLightboxOpenRef = useRef(false);
  const swipeStartXRef = useRef<number | null>(null);
  const lightboxSwipeStartXRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeFrameIndex, setActiveFrameIndex] = useState<number>(0);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState<boolean>(false);
  const [isBannerLightboxOpen, setIsBannerLightboxOpen] = useState<boolean>(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [activeFilter, setActiveFilter] = useState<'all' | KurtiFilterGroup>('all');
  const [cardFrameMap, setCardFrameMap] = useState<Record<string, number>>({});

  const filteredPhotos =
    hasCategoryFilters && activeFilter !== 'all'
      ? photos.filter((p) => p.filterGroup === activeFilter)
      : photos;

  const resolvedProductType: 'saree' | 'kurti' | 'jewellery' =
    catalogKind === 'kurti'
      ? 'kurti'
      : catalogKind === 'jewellery'
        ? 'jewellery'
        : 'saree';

  const buildPhotoEnquiryMessage = (photo: ShowroomGalleryPhoto) => {
    const photoCopy = getPhotoCopy(photo);
    return buildGalleryDesignEnquiryMessage({
      routePath,
      photoId: photo.id,
      language,
      productName: photo.referenceCode ? photoCopy.title : undefined,
      referenceCode: photo.referenceCode,
      imageUrl: photo.referenceCode ? photo.imageUrl : undefined,
      productType: photo.referenceCode ? resolvedProductType : undefined,
      isConcept: photo.isConcept,
      useAdTemplate: photo.useAdEnquiryTemplate,
    });
  };

  const getPhotoCtaLabel = (photo: ShowroomGalleryPhoto) => {
    if (photo.isConcept) {
      return copy.enquireSimilarBtn || copy.enquireCardBtn;
    }
    return photo.referenceCode ? copy.enquireCardBtn : copy.enquireDesignBtn;
  };

  const openLightboxForPhoto = (photoIndex: number, frameIdx = 0) => {
    setIsBannerLightboxOpen(false);
    setIsLightboxZoomed(false);
    setActiveIndex(photoIndex);
    setActiveFrameIndex(frameIdx);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    setActiveFrameIndex(0);
    setIsLightboxZoomed(false);
    setIsBannerLightboxOpen(false);
  };

  const stepCardFrame = (photoId: string, total: number, delta: number) => {
    if (total <= 1) return;
    setCardFrameMap((prev) => {
      const current = prev[photoId] || 0;
      const next = (current + delta + total) % total;
      return { ...prev, [photoId]: next };
    });
  };

  // Smooth-scroll and gently highlight an anchor photo when someone clicks back into a shared WhatsApp link (#SJ-KUR-009, #SJ-SAR-019, or #design-...)
  useEffect(() => {
    const hashId = location.hash.replace(/^#/, '');
    const matchIndex = photos.findIndex((p) => p.id === hashId);
    if (!hashId || matchIndex === -1) {
      return undefined;
    }

    if (hasCategoryFilters && activeFilter !== 'all') {
      const target = photos[matchIndex];
      if (target.filterGroup && target.filterGroup !== activeFilter) {
        setActiveFilter('all');
      }
    }

    if (isCatalogGallery && !hasSectionGroups && matchIndex >= visibleCount) {
      setVisibleCount(
        Math.min(
          photos.length,
          Math.ceil((matchIndex + 1) / INITIAL_VISIBLE_COUNT) * INITIAL_VISIBLE_COUNT
        )
      );
    }

    setHighlightedId(hashId);
    const timer = window.setTimeout(() => {
      document
        .getElementById(hashId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location.hash, photos, isCatalogGallery, hasSectionGroups, hasCategoryFilters, activeFilter, visibleCount]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] || null : null;
  const activePhotoCopy = activePhoto ? getPhotoCopy(activePhoto) : null;
  const activePhotoFrames = activePhoto ? getPhotoFrames(activePhoto) : [];
  const hasMultipleDesignFrames = activePhotoFrames.length > 1;
  const isLightboxOpen = isBannerLightboxOpen || activeIndex !== null;

  // Lightbox keyboard controls (Escape, ArrowLeft, ArrowRight) + focus management
  useEffect(() => {
    if (!isLightboxOpen) {
      if (wasLightboxOpenRef.current) {
        wasLightboxOpenRef.current = false;
        previousFocusRef.current?.focus();
        previousFocusRef.current = null;
      }
      return undefined;
    }

    if (!wasLightboxOpenRef.current) {
      wasLightboxOpenRef.current = true;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (isBannerLightboxOpen) {
        return;
      } else if (event.key === 'ArrowRight') {
        setIsLightboxZoomed(false);
        if (hasMultipleDesignFrames) {
          setActiveFrameIndex((prev) => (prev + 1) % activePhotoFrames.length);
        } else if (photos.length > 1) {
          setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
          setActiveFrameIndex(0);
        }
      } else if (event.key === 'ArrowLeft') {
        setIsLightboxZoomed(false);
        if (hasMultipleDesignFrames) {
          setActiveFrameIndex(
            (prev) => (prev - 1 + activePhotoFrames.length) % activePhotoFrames.length
          );
        } else if (photos.length > 1) {
          setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + photos.length) % photos.length
          );
          setActiveFrameIndex(0);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      lightboxCloseBtnRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isLightboxOpen, isBannerLightboxOpen, hasMultipleDesignFrames, activePhotoFrames.length, photos.length]);

  const scrollMobileCarousel = (direction: 'prev' | 'next') => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const step = Math.max(260, Math.round(track.clientWidth * 0.85));
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="showroom-gallery-heading"
      className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {resolvedEyebrow}
            </p>
            <h2
              id="showroom-gallery-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {resolvedHeading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {resolvedIntro}
            </p>
            {isCatalogGallery && (
              <p className="text-xs sm:text-sm text-[#0F2C27]/85 bg-white/80 border-l-2 border-[#C5A059] px-3.5 py-2.5 rounded-r-md leading-relaxed">
                {renderWithSujogCinzel(
                  catalogKind === 'kurti'
                    ? copy.kurtiDigitalShowroomNote
                    : catalogKind === 'jewellery'
                      ? copy.jewelleryDigitalShowroomNote
                      : copy.digitalShowroomNote
                )}
              </p>
            )}
          </div>

          {!isCatalogGallery && photos.length > 1 && (
            <div className="flex items-center gap-2 sm:hidden self-end">
              <button
                type="button"
                onClick={() => scrollMobileCarousel('prev')}
                aria-label={copy.prevAria}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white border border-[#C5A059]/45 text-[#0F2C27] hover:bg-[#F5EFE6] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileCarousel('next')}
                aria-label={copy.nextAria}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white border border-[#C5A059]/45 text-[#0F2C27] hover:bg-[#F5EFE6] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Gallery Presentation Based on Genuine Available Assets */}
        {photos.length === 0 ? (
          <div className="bg-[#0F2C27] text-white rounded-xl border border-[#C5A059]/45 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.curatedBadge}</span>
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                {resolvedFallbackTitle}
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed font-light">
                {resolvedFallbackCopy}
              </p>
            </div>
            <WhatsAppButton
              label={fallbackCtaLabel}
              ariaLabel={`${fallbackCtaLabel} (WhatsApp)`}
              message={fallbackMessage}
              enquiryType={fallbackEnquiryType}
              buttonPlacement="showroom_gallery"
              categoryId={categoryId}
              categoryName={categoryName}
              variant="primary"
              className="w-full md:w-auto px-6 py-3.5 text-sm shrink-0 whitespace-nowrap"
            />
          </div>
        ) : photos.length === 1 ? (
          (() => {
            const photo = photos[0];
            const photoCopy = getPhotoCopy(photo);
            const designMessage = buildGalleryDesignEnquiryMessage({
              routePath,
              photoId: photo.id,
              language,
            });
            const isHighlighted = highlightedId === photo.id;

            return (
              <article
                id={photo.id}
                className={`scroll-mt-28 bg-white rounded-xl border overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch ${
                  isHighlighted
                    ? 'border-[#0F2C27] ring-2 ring-[#C5A059]'
                    : 'border-[#C5A059]/40'
                }`}
              >
                <div className="md:col-span-6 relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden group">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(0)}
                    aria-label={`${copy.viewLarger}: ${photoCopy.title}`}
                    className="block w-full h-full cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
                  >
                    <img
                      src={photo.imageUrl}
                      srcSet={getResponsiveSrcSet(photo.imageUrl)}
                      sizes="(max-width: 767px) 92vw, 540px"
                      alt={photoCopy.alt}
                      width={960}
                      height={717}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        photo.aspect === 'portrait' ? 'object-top' : 'object-center'
                      } group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transition-none`}
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#0F2C27]/85 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                      <Expand className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                      <span>{copy.viewLarger}</span>
                    </span>
                  </button>
                </div>

                <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-center space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                      {copy.singleHighlightEyebrow}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]">
                      {photoCopy.title}
                    </h3>
                    {photoCopy.caption && (
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {photoCopy.caption}
                      </p>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-[#C5A059]/20 pt-3">
                    {copy.singleHighlightHelp}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <WhatsAppButton
                      label={copy.enquireDesignBtn}
                      ariaLabel={`${copy.enquireDesignBtn}: ${photoCopy.title}`}
                      message={designMessage}
                      enquiryType="product_availability"
                      buttonPlacement="showroom_gallery"
                      categoryId={categoryId}
                      categoryName={categoryName}
                      galleryImageId={photo.id}
                      variant="primary"
                      className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap"
                    />
                  </div>
                </div>
              </article>
            );
          })()
        ) : isCatalogGallery ? (
          <div className="space-y-7">
            {/* Optional Featured Collection Banner (e.g. Jamdani Floral 3-Piece Collection above Kurtis gallery) */}
            {featuredBanner && (
              <div className="bg-white rounded-2xl border border-[#C5A059]/45 overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-5 bg-[#FAF7F2] p-3 sm:p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#C5A059]/25">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(null);
                      setIsBannerLightboxOpen(true);
                    }}
                    aria-label={`${copy.viewLarger}: ${featuredBannerCopy.title}`}
                    className="relative block w-full max-w-[360px] aspect-square overflow-hidden rounded-xl border border-[#C5A059]/30 bg-white cursor-zoom-in group focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <img
                      src={featuredBanner.imageUrl}
                      srcSet={getResponsiveSrcSet(featuredBanner.imageUrl)}
                      sizes="(max-width: 767px) 88vw, 360px"
                      alt={featuredBannerCopy.imageAlt}
                      width={featuredBanner.width}
                      height={featuredBanner.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#0F2C27]/85 px-2 py-1 text-[11px] font-semibold text-white">
                      <Expand className="w-3 h-3 text-[#C5A059]" aria-hidden="true" />
                      <span>{copy.viewShort}</span>
                    </span>
                  </button>
                </div>

                <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-center space-y-3.5 bg-gradient-to-br from-white via-white to-[#FAF7F2]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                    {featuredBannerCopy.eyebrow}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#0F2C27] leading-snug">
                    {featuredBannerCopy.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light max-w-xl">
                    {featuredBannerCopy.subtitle}
                  </p>
                  {featuredBanner.targetFilterGroup && hasCategoryFilters ? (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveFilter(featuredBanner.targetFilterGroup!);
                          setVisibleCount(INITIAL_VISIBLE_COUNT);
                          window.requestAnimationFrame(() => {
                            filterBarRef.current?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start',
                            });
                          });
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-white text-xs sm:text-sm font-semibold border border-[#C5A059] transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                      >
                        <span>{featuredBannerCopy.ctaLabel}</span>
                        <ChevronDown className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                      </button>
                    </div>
                  ) : featuredBannerCopy.ctaLabel ? (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveIndex(null);
                          setIsBannerLightboxOpen(true);
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-white text-xs sm:text-sm font-semibold border border-[#C5A059] transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                      >
                        <Expand className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                        <span>{featuredBannerCopy.ctaLabel}</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {/* Optional Localized Category Filter Buttons */}
            {hasCategoryFilters && (
              <div
                ref={filterBarRef}
                role="group"
                aria-label={resolvedHeading}
                className="scroll-mt-28 flex flex-wrap items-center gap-2"
              >
                {(
                  [
                    { key: 'all', label: copy.filters.all, count: photos.length },
                    {
                      key: 'kurtis',
                      label: copy.filters.kurtis,
                      count: photos.filter((p) => p.filterGroup === 'kurtis').length,
                    },
                    {
                      key: 'kurti-pant-sets',
                      label: copy.filters.kurtiPantSets,
                      count: photos.filter((p) => p.filterGroup === 'kurti-pant-sets')
                        .length,
                    },
                    {
                      key: 'three-piece-sets',
                      label: copy.filters.threePieceSets,
                      count: photos.filter((p) => p.filterGroup === 'three-piece-sets')
                        .length,
                    },
                  ] as const
                )
                  .filter((item) => item.key === 'all' || item.count > 0)
                  .map((item) => {
                  const isActive = activeFilter === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActiveFilter(item.key);
                        setVisibleCount(INITIAL_VISIBLE_COUNT);
                      }}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                        isActive
                          ? 'bg-[#0F2C27] text-white border-[#0F2C27]'
                          : 'bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border-[#C5A059]/45'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-[11px] font-medium ${
                          isActive ? 'text-[#E7C678]' : 'text-[#85621E]'
                        }`}
                      >
                        ({item.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {hasSectionGroups ? (
              <div className="space-y-12 sm:space-y-14">
                {AD_SECTION_ORDER.map((sectionKey) => {
                  const sectionItems = photos
                    .map((photo, index) => ({ photo, index }))
                    .filter(({ photo }) => photo.sectionGroup === sectionKey);
                  if (sectionItems.length === 0) return null;

                  const sectionMeta = copy.adSections?.[sectionKey];
                  const isInspirationSection = sectionKey === 'inspiration';
                  const fallbackTitles: Record<AdJewellerySectionGroup, string> = {
                    'necklace-sets': 'Necklace & Earring Sets',
                    'statement-earrings': 'Statement & Drop Earrings',
                    everyday: 'Everyday Jewellery',
                    inspiration: 'Design & Styling Inspiration',
                  };
                  const sectionTitle = sectionMeta?.title || fallbackTitles[sectionKey];
                  const totalAssets = sectionItems.reduce(
                    (sum, { photo }) => sum + 1 + (photo.additionalImages?.length || 0),
                    0
                  );
                  const countText = sectionMeta?.countTemplate
                    ? sectionMeta.countTemplate
                        .replace('{cards}', String(sectionItems.length))
                        .replace('{assets}', String(totalAssets))
                    : `${sectionItems.length} designs`;

                  return (
                    <div
                      key={sectionKey}
                      id={`ad-section-${sectionKey}`}
                      data-ad-section={sectionKey}
                      className="scroll-mt-28 space-y-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#C5A059]/35 pb-3">
                        <div className="space-y-1 max-w-3xl">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                            {countText}
                          </p>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]">
                            {sectionTitle}
                          </h3>
                          {sectionMeta?.subtitle && (
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                              {sectionMeta.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      {isInspirationSection && (
                        <div
                          role="note"
                          data-concept-disclaimer="true"
                          className="rounded-xl border border-[#C5A059]/60 border-l-4 border-l-[#C5A059] bg-[#F5EFE6] px-4 py-3.5 sm:px-5 sm:py-4 space-y-1"
                        >
                          <p className="text-xs sm:text-sm font-bold text-[#0F2C27]">
                            {copy.conceptDisclaimerTitle ||
                              'Illustrative Design Concepts — Not Confirmed Stock'}
                          </p>
                          <p className="text-xs sm:text-sm text-[#0F2C27]/85 leading-relaxed">
                            {copy.conceptDisclaimerBody ||
                              'The designs in this section (SJ-ADJ-020 to SJ-ADJ-031) are illustrative design concepts for styling inspiration only and are not confirmed available boutique inventory. Tap "Enquire About Similar Designs" on any look to ask Sutapa for actual product photographs and prices of similar available jewellery.'}
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch">
                        {sectionItems.map(({ photo, index }) => {
                          const photoCopy = getPhotoCopy(photo);
                          const frames = getPhotoFrames(photo);
                          const currentFrameIdx = cardFrameMap[photo.id] || 0;
                          const currentFrame = frames[currentFrameIdx] || frames[0];
                          const hasMultiple = frames.length > 1;
                          const designMessage = buildPhotoEnquiryMessage(photo);
                          const isHighlighted = highlightedId === photo.id;
                          const ctaLabel = getPhotoCtaLabel(photo);

                          return (
                            <article
                              key={photo.id}
                              id={photo.id}
                              data-reference-code={photo.referenceCode}
                              data-concept={photo.isConcept ? 'true' : 'false'}
                              className={`scroll-mt-28 bg-white rounded-xl border overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md ${
                                isHighlighted
                                  ? 'border-[#0F2C27] ring-2 ring-[#C5A059]'
                                  : 'border-[#C5A059]/35'
                              }`}
                            >
                              {/* Zero floating overlays over artwork so embedded golden SUJOG emblem, reference code, and ILLUSTRATIVE CONCEPT label remain 100% unobstructed */}
                              <div
                                className="relative aspect-square w-full bg-[#06221C] border-b border-[#C5A059]/25 overflow-hidden group"
                                onTouchStart={(e) => {
                                  if (!hasMultiple) return;
                                  swipeStartXRef.current = e.touches[0]?.clientX ?? null;
                                }}
                                onTouchEnd={(e) => {
                                  if (!hasMultiple || swipeStartXRef.current === null)
                                    return;
                                  const deltaX =
                                    (e.changedTouches[0]?.clientX ??
                                      swipeStartXRef.current) - swipeStartXRef.current;
                                  swipeStartXRef.current = null;
                                  if (Math.abs(deltaX) > 36) {
                                    stepCardFrame(
                                      photo.id,
                                      frames.length,
                                      deltaX < 0 ? 1 : -1
                                    );
                                  }
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    openLightboxForPhoto(index, currentFrameIdx)
                                  }
                                  aria-label={`${copy.viewLarger}: ${photoCopy.title} (${photo.referenceCode})`}
                                  className="block w-full h-full cursor-zoom-in overflow-hidden bg-[#06221C] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
                                >
                                  <img
                                    src={currentFrame.imageUrl}
                                    srcSet={getResponsiveSrcSetWith1200(
                                      currentFrame.imageUrl
                                    )}
                                    sizes="(max-width: 767px) 46vw, (max-width: 1023px) 46vw, 270px"
                                    alt={currentFrame.alt}
                                    width={currentFrame.width}
                                    height={currentFrame.height}
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transition-none"
                                  />
                                </button>
                              </div>

                              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                                <div className="space-y-1.5 min-w-0">
                                  {( (photo.referenceCode && !hasEmbeddedBatchCode(photo.referenceCode)) || photo.isConcept ) && (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      {photo.referenceCode && !hasEmbeddedBatchCode(photo.referenceCode) && (
                                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                                          {photo.referenceCode}
                                        </p>
                                      )}
                                      {photo.isConcept && (
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#85621E] bg-[#F5EFE6] border border-[#C5A059]/45 px-1.5 py-0.5 rounded">
                                          {copy.conceptBadge || 'Concept'}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                  {photo.referenceCode && hasEmbeddedBatchCode(photo.referenceCode) && (
                                    <span className="sr-only">{photo.referenceCode}</span>
                                  )}

                                  <h4 className="font-serif text-[13px] sm:text-base font-bold text-[#0F2C27] leading-snug">
                                    {photoCopy.title}
                                  </h4>
                                  {photoCopy.caption && (
                                    <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed">
                                      {photoCopy.caption}
                                    </p>
                                  )}
                                  {photoCopy.pairing && (
                                    <p className="text-[11px] sm:text-xs text-[#0F2C27]/85 leading-snug pt-1 border-t border-[#C5A059]/20">
                                      <span className="font-semibold text-[#85621E]">
                                        {copy.pairingLabel}:{' '}
                                      </span>
                                      {photoCopy.pairing}
                                    </p>
                                  )}
                                  {photoCopy.occasion && (
                                    <p
                                      className={`text-[11px] sm:text-xs text-[#0F2C27]/80 leading-snug ${
                                        photoCopy.pairing
                                          ? ''
                                          : 'pt-1 border-t border-[#C5A059]/20'
                                      }`}
                                    >
                                      <span className="font-semibold text-[#85621E]">
                                        {copy.occasionLabel}:{' '}
                                      </span>
                                      {photoCopy.occasion}
                                    </p>
                                  )}
                                </div>

                                <div className="space-y-2 mt-auto">
                                  {hasMultiple && (
                                    <div
                                      className="flex flex-wrap items-center gap-1.5"
                                      role="group"
                                      aria-label={`${photoCopy.title} views`}
                                    >
                                      {frames.map((frame, fIdx) => {
                                        const isActiveFrame = fIdx === currentFrameIdx;
                                        return (
                                          <button
                                            key={frame.imageUrl}
                                            type="button"
                                            aria-pressed={isActiveFrame}
                                            onClick={() =>
                                              setCardFrameMap((prev) => ({
                                                ...prev,
                                                [photo.id]: fIdx,
                                              }))
                                            }
                                            className={`px-2 py-0.5 rounded text-[10px] font-semibold border transition-colors cursor-pointer ${
                                              isActiveFrame
                                                ? 'bg-[#0F2C27] text-[#E7C678] border-[#0F2C27]'
                                                : 'bg-[#FAF7F2] text-[#0F2C27] border-[#C5A059]/45 hover:bg-[#F5EFE6]'
                                            }`}
                                          >
                                            {frame.label}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}

                                  <WhatsAppButton
                                    label={ctaLabel}
                                    ariaLabel={`${ctaLabel}: ${photoCopy.title} (${photo.referenceCode})`}
                                    message={designMessage}
                                    enquiryType="product_availability"
                                    buttonPlacement="showroom_gallery"
                                    categoryId={categoryId}
                                    categoryName={categoryName}
                                    productId={photo.referenceCode}
                                    productName={photoCopy.title}
                                    productCode={photo.referenceCode}
                                    galleryImageId={photo.id}
                                    variant="card"
                                    className="w-full px-2 sm:px-3 py-2 text-[11px] sm:text-xs leading-tight text-center whitespace-normal"
                                    iconClassName="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                                  />
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                <div
                  className={`grid gap-3 sm:gap-5 lg:gap-6 items-stretch ${
                    catalogKind === 'jewellery'
                      ? 'grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                  }`}
                >
                  {photos.map((photo, index) => {
                    const photoCopy = getPhotoCopy(photo);
                    const frames = getPhotoFrames(photo);
                    const currentFrameIdx = cardFrameMap[photo.id] || 0;
                    const currentFrame = frames[currentFrameIdx] || frames[0];
                    const hasMultiple = frames.length > 1;
                    const designMessage = buildPhotoEnquiryMessage(photo);
                    const isHighlighted = highlightedId === photo.id;

                    const matchesFilter =
                      !hasCategoryFilters ||
                      activeFilter === 'all' ||
                      photo.filterGroup === activeFilter;
                    const filteredIndex = matchesFilter
                      ? filteredPhotos.findIndex((p) => p.id === photo.id)
                      : -1;
                    const isCollapsed = !matchesFilter || filteredIndex >= visibleCount;

                    return (
                      <article
                        key={photo.id}
                        id={photo.id}
                        data-filter-group={photo.filterGroup || undefined}
                        className={`scroll-mt-28 bg-white rounded-xl border overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md ${
                          isCollapsed ? 'hidden' : ''
                        } ${
                          isHighlighted
                            ? 'border-[#0F2C27] ring-2 ring-[#C5A059]'
                            : 'border-[#C5A059]/35'
                        }`}
                      >
                        <div
                          className="relative aspect-square w-full bg-[#FAF7F2] p-1.5 sm:p-2 border-b border-[#C5A059]/25 overflow-hidden group"
                          onTouchStart={(e) => {
                            if (!hasMultiple) return;
                            swipeStartXRef.current = e.touches[0]?.clientX ?? null;
                          }}
                          onTouchEnd={(e) => {
                            if (!hasMultiple || swipeStartXRef.current === null) return;
                            const deltaX =
                              (e.changedTouches[0]?.clientX ?? swipeStartXRef.current) -
                              swipeStartXRef.current;
                            swipeStartXRef.current = null;
                            if (Math.abs(deltaX) > 36) {
                              stepCardFrame(photo.id, frames.length, deltaX < 0 ? 1 : -1);
                            }
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => openLightboxForPhoto(index, currentFrameIdx)}
                            aria-label={`${copy.viewLarger}: ${photoCopy.title} (${photo.referenceCode})`}
                            className="block w-full h-full cursor-zoom-in rounded-lg overflow-hidden bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
                          >
                            <img
                              src={
                                photo.aspect === 'portrait'
                                  ? getOptimizedProductImageUrl(currentFrame.imageUrl, 800)
                                  : currentFrame.imageUrl
                              }
                              srcSet={
                                photo.aspect === 'portrait'
                                  ? getPortraitProductSrcSet(currentFrame.imageUrl)
                                  : getResponsiveSrcSet(currentFrame.imageUrl)
                              }
                              sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 270px"
                              alt={currentFrame.alt}
                              width={currentFrame.width}
                              height={currentFrame.height}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none"
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#0F2C27]/85 px-2 py-1 text-[10px] sm:text-[11px] font-semibold text-white shadow-xs">
                              <Expand className="w-3 h-3 text-[#C5A059]" aria-hidden="true" />
                              <span className="hidden sm:inline">{copy.viewShort}</span>
                            </span>
                          </button>

                          {hasMultiple && (
                            <>
                              <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#0F2C27]/90 border border-[#C5A059]/60 px-1.5 sm:px-2 py-0.5 text-[10px] font-semibold text-white">
                                <Images className="w-3 h-3 text-[#E7C678]" aria-hidden="true" />
                                <span>
                                  {copy.photoCountTemplate.replace(
                                    '{count}',
                                    String(frames.length)
                                  )}
                                </span>
                              </span>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  stepCardFrame(photo.id, frames.length, -1);
                                }}
                                aria-label={`${copy.prevAria}: ${photoCopy.title}`}
                                className="absolute left-2 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] rounded-full bg-[#0F2C27]/75 hover:bg-[#0F2C27] text-white inline-flex items-center justify-center cursor-pointer transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                              >
                                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  stepCardFrame(photo.id, frames.length, 1);
                                }}
                                aria-label={`${copy.nextAria}: ${photoCopy.title}`}
                                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] rounded-full bg-[#0F2C27]/75 hover:bg-[#0F2C27] text-white inline-flex items-center justify-center cursor-pointer transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                              >
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                              </button>

                              <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-[#0F2C27]/70 px-1.5 py-1">
                                {frames.map((_, dotIdx) => (
                                  <span
                                    key={dotIdx}
                                    className={`block h-1.5 rounded-full transition-all ${
                                      dotIdx === currentFrameIdx
                                        ? 'w-3 bg-[#E7C678]'
                                        : 'w-1.5 bg-white/60'
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          )}
                        </div>

                        <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                          <div className="space-y-1.5 min-w-0">
                            {photo.referenceCode && (
                              hasEmbeddedBatchCode(photo.referenceCode) ? (
                                <span className="sr-only">{photo.referenceCode}</span>
                              ) : (
                                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                                  {photo.referenceCode}
                                </p>
                              )
                            )}
                            <h3 className="font-serif text-[13px] sm:text-base font-bold text-[#0F2C27] leading-snug">
                              {photoCopy.title}
                            </h3>
                            {photoCopy.caption && (
                              <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed">
                                {photoCopy.caption}
                              </p>
                            )}
                            {photoCopy.pairing && (
                              <p className="text-[11px] sm:text-xs text-[#0F2C27]/85 leading-snug pt-1 border-t border-[#C5A059]/20">
                                <span className="font-semibold text-[#85621E]">
                                  {copy.pairingLabel}:{' '}
                                </span>
                                {photoCopy.pairing}
                              </p>
                            )}
                            {photoCopy.occasion && (
                              <p
                                className={`text-[11px] sm:text-xs text-[#0F2C27]/80 leading-snug ${
                                  photoCopy.pairing
                                    ? ''
                                    : 'pt-1 border-t border-[#C5A059]/20'
                                }`}
                              >
                                <span className="font-semibold text-[#85621E]">
                                  {copy.occasionLabel}:{' '}
                                </span>
                                {photoCopy.occasion}
                              </p>
                            )}
                          </div>

                          <WhatsAppButton
                            label={copy.enquireCardBtn}
                            ariaLabel={`${copy.enquireCardBtn}: ${photoCopy.title} (${photo.referenceCode})`}
                            message={designMessage}
                            enquiryType="product_availability"
                            buttonPlacement="showroom_gallery"
                            categoryId={categoryId}
                            categoryName={categoryName}
                            productId={photo.referenceCode}
                            productName={photoCopy.title}
                            productCode={photo.referenceCode}
                            galleryImageId={photo.id}
                            variant="card"
                            className="w-full px-2 sm:px-3 py-2 text-[11px] sm:text-xs leading-tight text-center whitespace-normal"
                            iconClassName="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                          />
                        </div>
                      </article>
                    );
                  })}
                </div>

                {filteredPhotos.length > INITIAL_VISIBLE_COUNT && (
                  <div className="flex flex-col items-center gap-3 pt-1">
                    <p className="text-xs sm:text-sm text-gray-600 font-medium">
                      {copy.showingCountTemplate
                        .replace(
                          '{shown}',
                          String(Math.min(visibleCount, filteredPhotos.length))
                        )
                        .replace('{total}', String(filteredPhotos.length))}
                    </p>
                    {visibleCount < filteredPhotos.length && (
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((prev) =>
                            Math.min(filteredPhotos.length, prev + INITIAL_VISIBLE_COUNT)
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-white text-sm font-semibold border border-[#C5A059] shadow-sm transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                      >
                        <span>
                          {catalogKind === 'kurti'
                            ? copy.exploreMoreKurtisBtn
                            : copy.exploreMoreSareesBtn}
                        </span>
                        <ChevronDown
                          className="w-4 h-4 text-[#C5A059]"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <div
            ref={scrollTrackRef}
            className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0"
          >
            {photos.map((photo, index) => {
              const photoCopy = getPhotoCopy(photo);
              const designMessage = buildPhotoEnquiryMessage(photo);
              const isHighlighted = highlightedId === photo.id;

              return (
                <article
                  key={photo.id}
                  id={photo.id}
                  className={`scroll-mt-28 snap-start shrink-0 w-[82vw] max-w-[330px] md:w-auto md:max-w-none bg-white rounded-xl border overflow-hidden flex flex-col justify-between ${
                    isHighlighted
                      ? 'border-[#0F2C27] ring-2 ring-[#C5A059]'
                      : 'border-[#C5A059]/35'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EFE6] group">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`${copy.viewLarger}: ${photoCopy.title}`}
                      className="block w-full h-full cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
                    >
                      <img
                        src={photo.imageUrl}
                        srcSet={getResponsiveSrcSet(photo.imageUrl)}
                        sizes="(max-width: 767px) 82vw, 360px"
                        alt={photoCopy.alt}
                        width={960}
                        height={717}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          photo.aspect === 'portrait'
                            ? 'object-top'
                            : 'object-center'
                        } group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#0F2C27]/85 px-2 py-1 text-[11px] font-semibold text-white">
                        <Expand className="w-3 h-3 text-[#C5A059]" aria-hidden="true" />
                        <span>{copy.viewShort}</span>
                      </span>
                    </button>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-[#0F2C27] leading-snug">
                        {photoCopy.title}
                      </h3>
                      {photoCopy.caption && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {photoCopy.caption}
                        </p>
                      )}
                    </div>

                    <WhatsAppButton
                      label={copy.enquireDesignBtn}
                      ariaLabel={`${copy.enquireDesignBtn}: ${photoCopy.title}`}
                      message={designMessage}
                      enquiryType="product_availability"
                      buttonPlacement="showroom_gallery"
                      categoryId={categoryId}
                      categoryName={categoryName}
                      galleryImageId={photo.id}
                      variant="card"
                      className="w-full px-3.5 py-2.5 text-xs whitespace-nowrap"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Click-to-Enlarge Lightbox Modal (Banner or Design Gallery) */}
      {isBannerLightboxOpen && featuredBanner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#C5A059]/60 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-[#0F2C27] text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                  <span className="font-cinzel">SUJOG</span> {copy.lightboxSubtitle}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-serif text-base sm:text-lg font-bold text-white truncate"
                >
                  {featuredBannerCopy.title}
                </h3>
              </div>

              <button
                ref={lightboxCloseBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={copy.lightboxCloseAria}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#FAF7F2] flex items-center justify-center max-h-[65vh] overflow-hidden p-2 sm:p-4">
              <img
                src={featuredBanner.imageUrl}
                srcSet={getResponsiveSrcSet(featuredBanner.imageUrl)}
                sizes="(max-width: 767px) 94vw, 720px"
                alt={featuredBannerCopy.imageAlt}
                width={featuredBanner.width}
                height={featuredBanner.height}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto max-w-full object-contain rounded-md"
              />
            </div>

            <div className="p-4 sm:p-6 bg-[#FAF7F2] border-t border-[#C5A059]/30">
              <p className="text-sm text-[#0F2C27]">
                {featuredBannerCopy.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {!isBannerLightboxOpen && activePhoto && activePhotoCopy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#C5A059]/60 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-[#0F2C27] text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                  <span className="font-cinzel">SUJOG</span> {copy.lightboxSubtitle}
                  {activePhoto.referenceCode ? ` · ${activePhoto.referenceCode}` : ''}
                  {hasMultipleDesignFrames
                    ? ` · ${activeFrameIndex + 1} / ${activePhotoFrames.length} · ${
                        (activePhotoFrames[activeFrameIndex] || activePhotoFrames[0]).label
                      }`
                    : ''}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-serif text-base sm:text-lg font-bold text-white truncate"
                >
                  {activePhotoCopy.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-pressed={isLightboxZoomed}
                  aria-label={
                    isLightboxZoomed ? copy.zoomOutAria : copy.zoomInAria
                  }
                  onClick={() => setIsLightboxZoomed((prev) => !prev)}
                  className="min-h-[44px] px-2.5 sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer border border-white/20"
                >
                  {isLightboxZoomed ? (
                    <ZoomOut className="w-4 h-4 text-[#E7C678]" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="w-4 h-4 text-[#E7C678]" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isLightboxZoomed ? copy.zoomOutLabel : copy.zoomInLabel}
                  </span>
                </button>

                <button
                  ref={lightboxCloseBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={copy.lightboxCloseAria}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={`relative bg-[#FAF7F2] max-h-[60vh] min-h-[260px] sm:min-h-[340px] p-2 sm:p-4 ${
                isLightboxZoomed
                  ? 'overflow-auto'
                  : 'flex items-center justify-center overflow-hidden'
              }`}
              onTouchStart={(e) => {
                if (isLightboxZoomed) return;
                lightboxSwipeStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (isLightboxZoomed || lightboxSwipeStartXRef.current === null) {
                  lightboxSwipeStartXRef.current = null;
                  return;
                }
                const deltaX =
                  (e.changedTouches[0]?.clientX ?? lightboxSwipeStartXRef.current) -
                  lightboxSwipeStartXRef.current;
                lightboxSwipeStartXRef.current = null;
                if (Math.abs(deltaX) <= 36) return;
                setIsLightboxZoomed(false);
                if (hasMultipleDesignFrames) {
                  setActiveFrameIndex((prev) =>
                    (prev + (deltaX < 0 ? 1 : -1) + activePhotoFrames.length) %
                    activePhotoFrames.length
                  );
                } else if (photos.length > 1 && activeIndex !== null) {
                  setActiveIndex(
                    (activeIndex + (deltaX < 0 ? 1 : -1) + photos.length) % photos.length
                  );
                  setActiveFrameIndex(0);
                }
              }}
            >
              {(() => {
                const displayFrame =
                  activePhotoFrames[activeFrameIndex] || activePhotoFrames[0];
                return (
                  <img
                    src={
                      activePhoto.aspect === 'portrait'
                        ? getOptimizedProductImageUrl(displayFrame.imageUrl, 1122)
                        : displayFrame.imageUrl
                    }
                    srcSet={
                      activePhoto.aspect === 'portrait'
                        ? getPortraitProductSrcSet(displayFrame.imageUrl)
                        : activePhoto.sectionGroup
                          ? getResponsiveSrcSetWith1200(displayFrame.imageUrl)
                          : undefined
                    }
                    sizes={
                      activePhoto.aspect === 'portrait' || activePhoto.sectionGroup
                        ? '(max-width: 767px) 94vw, 720px'
                        : undefined
                    }
                    alt={displayFrame.alt}
                    width={displayFrame.width}
                    height={displayFrame.height}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onClick={() => setIsLightboxZoomed((prev) => !prev)}
                    className={
                      isLightboxZoomed
                        ? 'mx-auto block w-[180%] sm:w-[155%] max-w-none h-auto object-contain rounded-md cursor-zoom-out'
                        : 'max-h-[55vh] w-auto max-w-full object-contain rounded-md cursor-zoom-in'
                    }
                  />
                );
              })()}

              {!isLightboxZoomed &&
                (hasMultipleDesignFrames || photos.length > 1) &&
                activeIndex !== null && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsLightboxZoomed(false);
                        if (hasMultipleDesignFrames) {
                          setActiveFrameIndex(
                            (prev) =>
                              (prev - 1 + activePhotoFrames.length) %
                              activePhotoFrames.length
                          );
                        } else {
                          setActiveIndex(
                            (activeIndex - 1 + photos.length) % photos.length
                          );
                          setActiveFrameIndex(0);
                        }
                      }}
                      aria-label={copy.prevAria}
                      className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#0F2C27]/80 hover:bg-[#0F2C27] text-white inline-flex items-center justify-center cursor-pointer shadow-md"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsLightboxZoomed(false);
                        if (hasMultipleDesignFrames) {
                          setActiveFrameIndex(
                            (prev) => (prev + 1) % activePhotoFrames.length
                          );
                        } else {
                          setActiveIndex((activeIndex + 1) % photos.length);
                          setActiveFrameIndex(0);
                        }
                      }}
                      aria-label={copy.nextAria}
                      className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#0F2C27]/80 hover:bg-[#0F2C27] text-white inline-flex items-center justify-center cursor-pointer shadow-md"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
            </div>

            {hasMultipleDesignFrames && (
              <div className="bg-white border-t border-[#C5A059]/25 px-4 py-2.5 flex items-center justify-center gap-2.5">
                {activePhotoFrames.map((frame, fIdx) => (
                  <button
                    key={frame.imageUrl}
                    type="button"
                    aria-label={`${frame.label} (${fIdx + 1}/${activePhotoFrames.length})`}
                    aria-current={fIdx === activeFrameIndex ? 'true' : undefined}
                    onClick={() => {
                      setIsLightboxZoomed(false);
                      setActiveFrameIndex(fIdx);
                    }}
                    className={`w-14 h-14 rounded-md overflow-hidden border-2 bg-[#FAF7F2] p-0.5 cursor-pointer transition-colors ${
                      fIdx === activeFrameIndex
                        ? 'border-[#0F2C27] ring-1 ring-[#C5A059]'
                        : 'border-[#C5A059]/30 hover:border-[#C5A059]'
                    }`}
                  >
                    <img
                      src={frame.imageUrl}
                      srcSet={getResponsiveSrcSet(frame.imageUrl)}
                      sizes="56px"
                      alt={frame.alt}
                      width={56}
                      height={56}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="p-4 sm:p-6 bg-[#FAF7F2] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#C5A059]/30">
              <div className="space-y-1 min-w-0">
                {activePhotoCopy.caption && (
                  <p className="text-sm text-[#0F2C27] font-medium">
                    {activePhotoCopy.caption}
                  </p>
                )}
                {activePhotoCopy.pairing && (
                  <p className="text-xs text-[#0F2C27]/85">
                    <span className="font-semibold text-[#85621E]">
                      {copy.pairingLabel}:{' '}
                    </span>
                    {activePhotoCopy.pairing}
                  </p>
                )}
                {activePhotoCopy.occasion && (
                  <p className="text-xs text-[#0F2C27]/85">
                    <span className="font-semibold text-[#85621E]">
                      {copy.occasionLabel}:{' '}
                    </span>
                    {activePhotoCopy.occasion}
                  </p>
                )}
                <p className="text-xs text-gray-600">
                  {activePhoto.isConcept
                    ? copy.conceptDisclaimerBody || copy.lightboxNote
                    : copy.lightboxNote}
                </p>
              </div>

              <WhatsAppButton
                label={getPhotoCtaLabel(activePhoto)}
                ariaLabel={`${getPhotoCtaLabel(activePhoto)}: ${activePhotoCopy.title}`}
                message={buildPhotoEnquiryMessage(activePhoto)}
                enquiryType="product_availability"
                buttonPlacement="gallery_lightbox"
                categoryId={categoryId}
                categoryName={categoryName}
                productId={activePhoto.referenceCode}
                productName={activePhotoCopy.title}
                productCode={activePhoto.referenceCode}
                galleryImageId={activePhoto.id}
                variant="primary"
                className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap shrink-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
