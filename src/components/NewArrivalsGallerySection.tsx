import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  VERIFIED_LATEST_ARRIVALS,
  VerifiedArrivalItem,
} from '../data/homepageDiscovery';
import type { ProductGalleryViewType } from '../types';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import { buildNewArrivalEnquiryMessage } from '../utils/whatsapp';
import {
  getOptimizedProductImageUrl,
  getPortraitProductSrcSet,
} from '../utils/responsiveImages';
import type { ButtonPlacement } from '../utils/conversionEvents';

export interface NewArrivalsGallerySectionProps {
  arrivals?: readonly VerifiedArrivalItem[];
  sectionId?: string;
  headingId?: string;
  backgroundClass?: string;
  buttonPlacement?: ButtonPlacement;
  showExploreAllCta?: boolean;
  exploreAllHref?: string;
}

export const NewArrivalsGallerySection: React.FC<NewArrivalsGallerySectionProps> = ({
  arrivals = VERIFIED_LATEST_ARRIVALS,
  sectionId,
  headingId = 'new-arrivals-grid-heading',
  backgroundClass = 'bg-[#FAF7F2]',
  buttonPlacement = 'latest_arrivals',
  showExploreAllCta = false,
  exploreAllHref = '/unique-collection#new-arrivals',
}) => {
  const { language, t, localizeHref } = useLanguage();
  const copy = t.chrome.videos.latestArrivals;
  const cardCopy = t.chrome.videos.videoCard;

  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  // Per-product active gallery view index (zero placeholders for single-image designs)
  const [activeFrameMap, setActiveFrameMap] = useState<Record<string, number>>({});
  const [lightboxState, setLightboxState] = useState<{
    item: VerifiedArrivalItem;
    frameIndex: number;
  } | null>(null);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false);

  const visibleArrivals = arrivals;
  const exploreAllTarget = localizeHref(exploreAllHref);

  const resolveViewLabel = (viewType: ProductGalleryViewType): string => {
    const labels = copy.viewLabels;
    if (viewType === 'model') return labels?.model || 'Model';
    if (viewType === 'flatLay') return labels?.flatLay || 'Flat-Lay';
    if (viewType === 'detail') return labels?.detail || 'Detail';
    if (viewType === 'lifestyle') return labels?.lifestyle || 'Lifestyle';
    if (viewType === 'drape') return labels?.drape || 'Drape';
    return 'Photo';
  };

  const getLocalizedArrival = (item: VerifiedArrivalItem) => {
    const loc = t.collections.products[item.productCode] || t.collections.products[item.id];
    const title = loc?.title || item.name;
    const collectionLabel = loc?.collectionLabel || item.collectionName;
    const description = loc?.description || item.description;
    const sizingNote = loc?.sizingNote ?? item.sizingNote;
    const frames = item.images.map((img, idx) => ({
      imageUrl: img.imageUrl,
      viewType: img.viewType,
      label: resolveViewLabel(img.viewType),
      alt:
        idx === 0
          ? loc?.imageAlt || img.alt || item.imageAlt
          : loc?.additionalAlts?.[idx - 1] || img.alt || item.imageAlt,
      width: img.width || item.width,
      height: img.height || item.height,
    }));
    return { title, collectionLabel, description, sizingNote, frames };
  };

  const openLightbox = useCallback(
    (item: VerifiedArrivalItem, frameIndex: number, triggerEl: HTMLButtonElement | null) => {
      lightboxTriggerRef.current = triggerEl;
      setIsLightboxZoomed(false);
      setLightboxState({ item, frameIndex });
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setIsLightboxZoomed(false);
    setLightboxState(null);
    const triggerEl = lightboxTriggerRef.current;
    if (triggerEl) {
      window.setTimeout(() => triggerEl.focus(), 0);
    }
  }, []);

  const stepLightboxFrame = useCallback((delta: number) => {
    setIsLightboxZoomed(false);
    setLightboxState((prev) => {
      if (!prev || prev.item.images.length <= 1) return prev;
      const total = prev.item.images.length;
      const nextIdx = (prev.frameIndex + delta + total) % total;
      return { ...prev, frameIndex: nextIdx };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => lightboxCloseBtnRef.current?.focus(), 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightboxFrame(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightboxFrame(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxState, closeLightbox, stepLightboxFrame]);

  if (visibleArrivals.length === 0) return null;

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      data-new-arrivals-gallery="true"
      className={`py-8 md:py-11 ${backgroundClass} border-b border-[#C5A059]/25 scroll-mt-24`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
            {copy.productGalleryEyebrow || copy.eyebrow}
          </p>
          <h2
            id={headingId}
            className="font-serif text-3xl md:text-4xl font-bold text-[#0F2C27] mt-1.5 text-balance"
          >
            {copy.productGalleryHeadingPrefix || copy.headingPrefix}{' '}
            <span className="font-cinzel">SUJOG</span>
            {copy.headingSuffix ? ` ${copy.headingSuffix}` : ''}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-700 font-light leading-relaxed">
            {copy.productGallerySubtitle || copy.subtitle}
          </p>
        </div>

        {/* Clean 3 + 2 centered responsive portrait (4:5) product grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {visibleArrivals.map((item) => {
            const { title, collectionLabel, description, sizingNote, frames } =
              getLocalizedArrival(item);
            const activeIdx = Math.min(
              activeFrameMap[item.id] ?? 0,
              Math.max(frames.length - 1, 0)
            );
            const currentFrame = frames[activeIdx] || frames[0];
            const hasMultiple = frames.length > 1;
            const isCoupleSet = item.productType === 'couple_set';
            const targetLink = localizeHref(item.productUrl);
            const linkLabel =
              item.productType === 'saree'
                ? copy.viewInSareesLabel || 'View in Traditional Sarees'
                : copy.viewInCollectionLabel || 'View in New Arrivals';
            const enquiryMessage = buildNewArrivalEnquiryMessage({
              productName: item.name,
              productCode: item.productCode,
              isCoupleSet,
              language,
            });

            return (
              <article
                key={item.id}
                data-product-code={item.productCode}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-xl overflow-hidden border border-[#C5A059]/35 hover:border-[#6B1224]/50 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col"
              >
                {/* Uncropped 4:5 portrait frame — zero overlay clutter on artwork/logos */}
                <div className="bg-[#FAF7F2] p-2 border-b border-[#C5A059]/20">
                  <button
                    type="button"
                    onClick={(e) => openLightbox(item, activeIdx, e.currentTarget)}
                    aria-label={`${copy.viewLargerAria || 'View larger photo'}: ${title} (${item.productCode})`}
                    className="group relative block w-full aspect-[4/5] overflow-hidden rounded-lg bg-white cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <img
                      src={getOptimizedProductImageUrl(currentFrame.imageUrl, 800)}
                      srcSet={getPortraitProductSrcSet(currentFrame.imageUrl)}
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 350px"
                      alt={currentFrame.alt}
                      width={currentFrame.width}
                      height={currentFrame.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                    <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0F2C27]/85 text-[#FAF7F2] border border-[#C5A059]/50 shadow-xs">
                      <Expand className="w-3.5 h-3.5 text-[#E7C678]" aria-hidden="true" />
                    </span>
                  </button>

                  {/* Multi-view selector buttons sit strictly BELOW the image */}
                  {hasMultiple && (
                    <div className="mt-2 pt-2 border-t border-[#C5A059]/20 flex flex-wrap items-center justify-between gap-1.5">
                      <div
                        role="group"
                        aria-label={`${title} views`}
                        className="flex flex-wrap items-center gap-1.5"
                      >
                        {frames.map((frame, idx) => {
                          const isActive = idx === activeIdx;
                          return (
                            <button
                              key={`${item.id}-${frame.viewType}-${idx}`}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() =>
                                setActiveFrameMap((prev) => ({
                                  ...prev,
                                  [item.id]: idx,
                                }))
                              }
                              className={`min-h-[30px] px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                                isActive
                                  ? 'bg-[#0F2C27] text-[#FAF7F2] border border-[#0F2C27]'
                                  : 'bg-white text-[#0F2C27] border border-[#C5A059]/45 hover:border-[#0F2C27]'
                              }`}
                            >
                              {frame.label}
                            </button>
                          );
                        })}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#85621E] shrink-0">
                        <Images className="w-3 h-3" aria-hidden="true" />
                        <span>
                          {(copy.photoCountTemplate || '{count} photos').replace(
                            '{count}',
                            String(frames.length)
                          )}
                        </span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Product details & conversion actions */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85621E]">
                      {collectionLabel}
                    </p>
                    <p className="text-xs font-medium text-gray-600 tabular-nums">
                      {item.productCode}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] leading-snug">
                      <Link to={targetLink.to} className="hover:underline">
                        {title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-light pt-0.5">
                      {description}
                    </p>
                    {sizingNote && (
                      <p className="text-xs text-[#0F2C27] bg-[#FAF7F2] border border-[#C5A059]/30 rounded-md px-2.5 py-1.5 mt-2 leading-snug">
                        <span className="font-semibold">
                          {copy.coupleSizingLabel || 'Sizing'}:
                        </span>{' '}
                        {sizingNote}
                      </p>
                    )}
                    {typeof item.priceInr === 'number' && (
                      <p className="pt-1 text-sm font-semibold text-[#0F2C27] tabular-nums">
                        ₹{item.priceInr.toLocaleString('en-IN')}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#C5A059]/20">
                    <WhatsAppButton
                      label={copy.enquireBtn || cardCopy.checkAvailabilityBtn}
                      ariaLabel={`${copy.enquireBtn || cardCopy.checkAvailabilityBtn}: ${title} (${item.productCode})`}
                      message={enquiryMessage}
                      enquiryType="product_availability"
                      buttonPlacement={buttonPlacement}
                      productId={item.productCode || item.id}
                      productName={item.name}
                      productCode={item.productCode}
                      categoryId={item.categoryId}
                      categoryName={item.categoryName}
                      productUrl={item.productUrl}
                      variant="card"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm"
                    />

                    <div className="flex justify-center">
                      <Link
                        to={targetLink.to}
                        className="inline-flex items-center gap-1 min-h-[34px] px-2 text-xs font-semibold text-[#6B1224] hover:text-[#800020] hover:underline transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                      >
                        <span>{linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Contextual CTA to Unique Collection New Arrivals gallery (homepage only) */}
        {showExploreAllCta && (
          <div className="flex justify-center pt-1">
            <Link
              to={exploreAllTarget.to}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#E8D5A8] border border-[#C5A059]/55 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
            >
              <span>{copy.exploreAllNewArrivalsBtn || 'Explore All New Arrivals'}</span>
              <ChevronRight className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Approved commercial policy & enquiry note */}
        <p className="text-xs text-gray-600 text-center max-w-3xl mx-auto leading-relaxed pt-1">
          {copy.policyNote ||
            'Availability and prices are confirmed personally on WhatsApp. Free shipping in Delhi-NCR on orders of ₹1,000+ and across the rest of India on orders of ₹5,000+ (after discounts). Shipping charges below these thresholds are confirmed on enquiry. Payment by UPI only (no COD).'}
        </p>
      </div>

      {/* Accessible Portrait Product Gallery Lightbox */}
      {lightboxState && (() => {
        const { item, frameIndex } = lightboxState;
        const { title, collectionLabel, description, sizingNote, frames } =
          getLocalizedArrival(item);
        const currentFrame = frames[frameIndex] || frames[0];
        const hasMultiple = frames.length > 1;
        const isCoupleSet = item.productType === 'couple_set';
        const enquiryMessage = buildNewArrivalEnquiryMessage({
          productName: item.name,
          productCode: item.productCode,
          isCoupleSet,
          language,
        });

        return (
          <div
            className="fixed inset-0 z-50 bg-[#071613]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="arrival-lightbox-title"
              className="relative bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/60 shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
            >
              <button
                ref={lightboxCloseBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={copy.closeLightboxAria || 'Close product photo preview'}
                className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0F2C27] hover:bg-[#18443C] text-[#FAF7F2] border border-[#C5A059]/60 shadow-md cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="md:col-span-7 bg-white p-4 sm:p-5 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#C5A059]/30">
                <div
                  className={`w-full max-w-[440px] aspect-[4/5] rounded-lg border border-[#C5A059]/20 bg-[#FAF7F2] ${
                    isLightboxZoomed
                      ? 'overflow-auto cursor-zoom-out'
                      : 'overflow-hidden flex items-center justify-center cursor-zoom-in'
                  }`}
                  onClick={() => setIsLightboxZoomed((prev) => !prev)}
                >
                  <img
                    src={getOptimizedProductImageUrl(currentFrame.imageUrl, 1122)}
                    srcSet={getPortraitProductSrcSet(currentFrame.imageUrl)}
                    sizes="(max-width: 767px) 92vw, 440px"
                    alt={currentFrame.alt}
                    width={currentFrame.width}
                    height={currentFrame.height}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={
                      isLightboxZoomed
                        ? 'w-[175%] h-[175%] max-w-none object-contain'
                        : 'w-full h-full object-contain object-center'
                    }
                  />
                </div>

                {/* Controls below image */}
                <div className="mt-3 w-full max-w-[440px] flex items-center justify-between gap-2 pt-3 border-t border-[#C5A059]/25">
                  <button
                    type="button"
                    disabled={!hasMultiple}
                    onClick={() => stepLightboxFrame(-1)}
                    aria-label={copy.prevPhotoAria || 'Previous photo'}
                    className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#0F2C27]/85">
                      {currentFrame.label} · {frameIndex + 1} / {frames.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsLightboxZoomed((prev) => !prev)}
                      aria-label={
                        isLightboxZoomed
                          ? copy.zoomOutAria || 'Zoom out photo'
                          : copy.zoomInAria || 'Zoom in photo'
                      }
                      aria-pressed={isLightboxZoomed}
                      className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      {isLightboxZoomed ? (
                        <ZoomOut className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!hasMultiple}
                    onClick={() => stepLightboxFrame(1)}
                    aria-label={copy.nextPhotoAria || 'Next photo'}
                    className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {hasMultiple && (
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {frames.map((frame, idx) => {
                      const isActive = idx === frameIndex;
                      return (
                        <button
                          key={`lb-thumb-${idx}`}
                          type="button"
                          onClick={() => {
                            setIsLightboxZoomed(false);
                            setLightboxState({ item, frameIndex: idx });
                          }}
                          aria-label={`${frame.label} (${idx + 1}/${frames.length})`}
                          className={`w-12 h-[60px] rounded-md overflow-hidden border-2 bg-[#FAF7F2] cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                            isActive ? 'border-[#0F2C27]' : 'border-[#C5A059]/35 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={getOptimizedProductImageUrl(frame.imageUrl, 400)}
                            alt=""
                            width={1122}
                            height={1402}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2.5 pr-8 md:pr-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#85621E]">
                    {collectionLabel}
                  </p>
                  <p className="text-xs font-medium text-gray-600 tabular-nums">
                    {item.productCode}
                  </p>
                  <h3
                    id="arrival-lightbox-title"
                    className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27] leading-snug"
                  >
                    {title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed font-light">
                    {description}
                  </p>
                  {sizingNote && (
                    <p className="text-xs text-[#0F2C27] bg-white border border-[#C5A059]/35 rounded-md px-3 py-2 leading-snug">
                      <span className="font-semibold">
                        {copy.coupleSizingLabel || 'Sizing'}:
                      </span>{' '}
                      {sizingNote}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-4 border-t border-[#C5A059]/25">
                  <WhatsAppButton
                    label={copy.enquireBtn || cardCopy.checkAvailabilityBtn}
                    ariaLabel={`${copy.enquireBtn || cardCopy.checkAvailabilityBtn}: ${title} (${item.productCode})`}
                    message={enquiryMessage}
                    enquiryType="product_availability"
                    buttonPlacement={buttonPlacement}
                    productId={item.productCode || item.id}
                    productName={item.name}
                    productCode={item.productCode}
                    categoryId={item.categoryId}
                    categoryName={item.categoryName}
                    productUrl={item.productUrl}
                    variant="primary"
                    className="w-full px-4 py-3 text-sm"
                  />
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    {copy.evolvingNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
