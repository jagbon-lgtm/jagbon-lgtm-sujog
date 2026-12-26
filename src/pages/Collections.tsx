import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Store, MapPin, Phone, Sparkles, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ArrowRight } from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { JewelleryCollectionsTrio } from '../components/JewelleryCollectionsTrio';
import { ShippingInfoCard } from '../components/ShippingInfoCard';
import { getRouteSEO } from '../seo/seoConfig';
import {
  buildProductEnquiryMessage,
  cleanCategoryName,
  getCategoryWhatsAppTemplate,
  getLocalizedWhatsAppMessages,
  getProductAnchorId,
  getProductAnchorUrl,
} from '../utils/whatsapp';
import {
  Ga4EcommerceItem,
  trackConversionEvent,
} from '../utils/conversionEvents';
import { subscribeConsentChange } from '../analytics/consent';
import { isAnalyticsCollectionActive } from '../analytics/ga4Adapter';
import {
  getOptimizedProductImageUrl,
  getPortraitProductSrcSet,
  getResponsiveSrcSetWith1200,
} from '../utils/responsiveImages';
import type { ProductGalleryViewType, ProductItem } from '../types';
import { CLOUDINARY_MEDIA } from '../data/cloudinaryMedia';

function renderWithSujogCinzel(text: string): React.ReactNode {
  if (!text.includes('SUJOG')) return text;
  const parts = text.split('SUJOG');
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && <span className="font-cinzel">SUJOG</span>}
    </React.Fragment>
  ));
}

export const Collections: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const colCopy = t.collections;
  const common = t.chrome.common;
  const whatsappMessages = getLocalizedWhatsAppMessages(language);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const viewedCategoriesRef = useRef<Set<string>>(new Set());
  const [consentRevision, setConsentRevision] = useState(0);

  const accessoryCategory = siteConfig.collections.find(
    (c) => c.id === 'matching-ornaments'
  );
  const accessoryItems = accessoryCategory?.items ?? [];
  const [activeAccessoryIndex, setActiveAccessoryIndex] = useState<number | null>(null);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [productCardFrameMap, setProductCardFrameMap] = useState<Record<string, number>>({});
  const [activePortraitProduct, setActivePortraitProduct] = useState<{
    item: ProductItem;
    categoryId: string;
    categoryName: string;
    frameIndex: number;
  } | null>(null);
  const [isPortraitZoomed, setIsPortraitZoomed] = useState(false);
  const portraitTriggerRef = useRef<HTMLButtonElement | null>(null);
  const portraitCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const accessoryTriggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastAccessoryTriggerIndexRef = useRef<number | null>(null);
  const lightboxDialogRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const resolveGalleryViewLabel = (viewType: ProductGalleryViewType): string => {
    const labels = t.chrome.videos.latestArrivals.viewLabels;
    if (viewType === 'model') return labels?.model || 'Model';
    if (viewType === 'flatLay') return labels?.flatLay || 'Flat-Lay';
    if (viewType === 'detail') return labels?.detail || 'Detail';
    if (viewType === 'lifestyle') return labels?.lifestyle || 'Lifestyle';
    if (viewType === 'drape') return labels?.drape || 'Drape';
    return 'Photo';
  };

  const getPortraitFrames = (item: ProductItem) => {
    const prodLoc = colCopy.products[item.id];
    const primaryAlt =
      prodLoc?.imageAlt || item.imageAlt || `${prodLoc?.title || item.title} — SUJOG Boutique`;
    const frames = [
      {
        imageUrl: item.imageUrl || '',
        alt: primaryAlt,
        label: resolveGalleryViewLabel('model'),
        viewType: 'model' as ProductGalleryViewType,
        width: item.width || 1122,
        height: item.height || 1402,
      },
      ...(item.additionalImages || []).map((extra, idx) => ({
        imageUrl: extra.imageUrl,
        alt: prodLoc?.additionalAlts?.[idx] || extra.alt,
        label: resolveGalleryViewLabel(extra.viewType),
        viewType: extra.viewType,
        width: extra.width || 1122,
        height: extra.height || 1402,
      })),
    ];
    return frames;
  };

  const closePortraitLightbox = useCallback(() => {
    setIsPortraitZoomed(false);
    setActivePortraitProduct(null);
    const triggerEl = portraitTriggerRef.current;
    if (triggerEl) {
      window.setTimeout(() => triggerEl.focus(), 0);
    }
  }, []);

  useEffect(() => {
    if (!activePortraitProduct) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => portraitCloseBtnRef.current?.focus(), 0);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePortraitLightbox();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const total = 1 + (activePortraitProduct.item.additionalImages?.length || 0);
        if (total <= 1) return;
        e.preventDefault();
        setIsPortraitZoomed(false);
        setActivePortraitProduct((prev) => {
          if (!prev) return prev;
          const delta = e.key === 'ArrowLeft' ? -1 : 1;
          return { ...prev, frameIndex: (prev.frameIndex + delta + total) % total };
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activePortraitProduct, closePortraitLightbox]);

  const openAccessoryLightbox = useCallback((index: number) => {
    lastAccessoryTriggerIndexRef.current = index;
    setIsImageZoomed(false);
    setActiveAccessoryIndex(index);
  }, []);

  const closeAccessoryLightbox = useCallback(() => {
    setIsImageZoomed(false);
    setActiveAccessoryIndex(null);
    const triggerIdx = lastAccessoryTriggerIndexRef.current;
    if (triggerIdx !== null) {
      window.setTimeout(() => {
        accessoryTriggerRefs.current[triggerIdx]?.focus();
      }, 0);
    }
  }, []);

  const showPrevAccessory = useCallback(() => {
    if (accessoryItems.length === 0) return;
    setIsImageZoomed(false);
    setActiveAccessoryIndex((prev) =>
      prev === null ? 0 : (prev - 1 + accessoryItems.length) % accessoryItems.length
    );
  }, [accessoryItems.length]);

  const showNextAccessory = useCallback(() => {
    if (accessoryItems.length === 0) return;
    setIsImageZoomed(false);
    setActiveAccessoryIndex((prev) =>
      prev === null ? 0 : (prev + 1) % accessoryItems.length
    );
  }, [accessoryItems.length]);

  const handleLightboxTouchStart = useCallback(
    (event: React.TouchEvent<HTMLDivElement>) => {
      if (isImageZoomed || event.touches.length !== 1) {
        touchStartXRef.current = null;
        touchStartYRef.current = null;
        return;
      }
      touchStartXRef.current = event.touches[0].clientX;
      touchStartYRef.current = event.touches[0].clientY;
    },
    [isImageZoomed]
  );

  const handleLightboxTouchEnd = useCallback(
    (event: React.TouchEvent<HTMLDivElement>) => {
      if (
        isImageZoomed ||
        touchStartXRef.current === null ||
        touchStartYRef.current === null ||
        event.changedTouches.length !== 1
      ) {
        return;
      }
      const dx = event.changedTouches[0].clientX - touchStartXRef.current;
      const dy = event.changedTouches[0].clientY - touchStartYRef.current;
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) {
          showNextAccessory();
        } else {
          showPrevAccessory();
        }
      }
    },
    [isImageZoomed, showNextAccessory, showPrevAccessory]
  );

  useEffect(() => {
    if (activeAccessoryIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      lightboxCloseBtnRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeAccessoryLightbox();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevAccessory();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNextAccessory();
        return;
      }
      if (event.key === 'Tab' && lightboxDialogRef.current) {
        const focusable = lightboxDialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeAccessoryIndex, closeAccessoryLightbox, showNextAccessory, showPrevAccessory]);

  const routeSeo = getRouteSEO(location.pathname) || getRouteSEO('/collections');
  const visitUsTarget = localizeHref('/visit-us');
  const contactUsTarget = localizeHref('/contact-us');

  // Scroll smoothly to category or product anchor (#bengali-sarees or #product-...)
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.replace(/^#/, ''));
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location.hash, location.key]);

  useEffect(() => {
    return subscribeConsentChange((status) => {
      if (status === 'declined') {
        viewedCategoriesRef.current.clear();
      }
      setConsentRevision((prev) => prev + 1);
    });
  }, []);

  // Track genuine category list exposure via IntersectionObserver once per category
  // per page visit, only when analytics consent & runtime allowlist are active.
  useEffect(() => {
    if (typeof window === 'undefined' || !isAnalyticsCollectionActive()) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!isAnalyticsCollectionActive()) return;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const categoryId = entry.target.getAttribute('data-category-id');
          if (!categoryId || viewedCategoriesRef.current.has(categoryId)) {
            continue;
          }

          const category = siteConfig.collections.find((c) => c.id === categoryId);
          if (!category) continue;

          viewedCategoriesRef.current.add(categoryId);
          observer.unobserve(entry.target);

          const cleanName = cleanCategoryName(category.title);
          const analyticsCategoryId =
            category.id === 'traditional-indian-sarees'
              ? 'traditional_indian_sarees'
              : category.id;
          const gaItems: Ga4EcommerceItem[] = category.items.map((item, idx) => ({
            item_id: item.id,
            item_name: item.title,
            item_category: cleanName,
            item_list_id: analyticsCategoryId,
            item_list_name: cleanName,
            index: idx + 1,
          }));

          trackConversionEvent('view_item_list', {
            page_path: location.pathname,
            category_id: analyticsCategoryId,
            category_name: cleanName,
            item_list_id: analyticsCategoryId,
            item_list_name: cleanName,
            items: gaItems,
          });
        }
      },
      { threshold: 0.15 }
    );

    for (const category of siteConfig.collections) {
      if (viewedCategoriesRef.current.has(category.id)) continue;
      const el = sectionRefs.current[category.id];
      if (el) {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [consentRevision, location.pathname]);

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* ==========================================
          COLLECTIONS HERO SECTION
          ========================================== */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-14 md:py-20 border-b border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Breadcrumbs
            items={routeSeo?.breadcrumbs || []}
            className="mb-4"
          />

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] inline-block px-3 py-1 bg-white rounded-full border border-[#C5A059]/30 shadow-2xs mb-3">
            {colCopy.hero.badge}
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2C27] tracking-tight">
            {colCopy.hero.h1Prefix ? `${colCopy.hero.h1Prefix} ` : ''}
            <span className="font-cinzel">SUJOG</span>{' '}
            {colCopy.hero.h1Suffix}
          </h1>

          <AlpanaDivider variant="ornate" />

          <p className="mt-4 text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
            {renderWithSujogCinzel(colCopy.hero.subtitle)}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5 text-xs text-[#0F2C27] font-semibold">
            <a href="#traditional-indian-sarees" className="px-3.5 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs whitespace-nowrap">
              {colCopy.hero.pills.traditionalSarees}
            </a>
            <a href="#daily-wear-kurtis" className="px-3.5 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs whitespace-nowrap">
              {colCopy.hero.pills.dailyKurtis}
            </a>
            <a href="#festive-wear" className="px-3.5 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs whitespace-nowrap">
              {colCopy.hero.pills.festiveWear}
            </a>
            <a href="#artificial-jewellery" className="px-3.5 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs whitespace-nowrap">
              {colCopy.hero.pills.adJewellery}
            </a>
            <a href="#matching-ornaments" className="px-3.5 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs whitespace-nowrap">
              {colCopy.hero.pills.matchingOrnaments}
            </a>
            <a href="#new-arrivals" className="px-3.5 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs whitespace-nowrap">
              {colCopy.hero.pills.newArrivals}
            </a>
          </div>
        </div>
      </section>

      {/* ==========================================
          COLLECTION CATEGORIES (6 SECTIONS)
          ========================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
        {siteConfig.collections.map((category) => {
          const isAccessoriesSection = category.id === 'matching-ornaments';
          const catLoc = colCopy.categories[category.id];
          const displayCategoryTitle = catLoc?.title || category.title;
          const displayCategoryDesc = catLoc?.description || category.description;

          const categoryTemplate = getCategoryWhatsAppTemplate(
            category.id,
            displayCategoryTitle,
            language
          );
          const categoryButtonLabel =
            catLoc?.buttonLabel || categoryTemplate.buttonLabel;
          const cleanName = cleanCategoryName(displayCategoryTitle);
          const analyticsCategoryId =
            category.id === 'traditional-indian-sarees'
              ? 'traditional_indian_sarees'
              : category.id;

          const dedicatedPageLinks =
            category.id === 'traditional-indian-sarees'
              ? [
                  {
                    ...localizeHref('/traditional-indian-sarees'),
                    label: colCopy.dedicatedLinks.sareesGuide,
                  },
                  {
                    ...localizeHref('/bengali-sarees'),
                    label: colCopy.dedicatedLinks.bengaliSarees,
                  },
                  {
                    ...localizeHref('/saree-jewellery-matching-guide'),
                    label: colCopy.dedicatedLinks.sareeJewelleryGuide,
                  },
                ]
              : category.id === 'daily-wear-kurtis'
                ? [
                    {
                      ...localizeHref('/kurtis'),
                      label: colCopy.dedicatedLinks.kurtisGuide,
                    },
                    {
                      ...localizeHref('/cotton-kurtis'),
                      label: colCopy.dedicatedLinks.cottonKurtis,
                    },
                    {
                      ...localizeHref('/saree-jewellery-matching-guide#kurti-jewellery'),
                      label: colCopy.dedicatedLinks.sareeJewelleryGuide,
                    },
                  ]
                : category.id === 'artificial-jewellery'
                  ? [
                      {
                        ...localizeHref('/american-diamond-jewellery'),
                        label: colCopy.dedicatedLinks.adJewelleryGuide,
                      },
                      {
                        ...localizeHref('/gold-plated-jewellery'),
                        label: colCopy.dedicatedLinks.goldPlatedJewelleryGuide,
                      },
                      {
                        ...localizeHref('/oxidized-jewellery'),
                        label: colCopy.dedicatedLinks.oxidizedJewelleryGuide,
                      },
                      {
                        ...localizeHref('/saree-jewellery-matching-guide'),
                        label: colCopy.dedicatedLinks.sareeJewelleryGuide,
                      },
                    ]
                  : category.id === 'festive-wear'
                    ? [
                        {
                          ...localizeHref('/festive-sarees'),
                          label: colCopy.dedicatedLinks.festiveSarees,
                        },
                        {
                          ...localizeHref('/wedding-guest-sarees'),
                          label: colCopy.dedicatedLinks.weddingGuestSarees,
                        },
                      ]
                    : [];

          return (
            <section
              key={category.id}
              id={category.id}
              data-category-id={category.id}
              ref={(el) => {
                sectionRefs.current[category.id] = el;
              }}
              className="scroll-mt-32 bg-white rounded-2xl p-6 sm:p-10 border border-[#C5A059]/30 shadow-sm relative overflow-hidden"
            >
              {category.id === 'traditional-indian-sarees' && (
                <span id="bengali-sarees" aria-hidden="true" className="scroll-mt-32" />
              )}

              {/* Category Header — stacked whenever dedicated guide links are present so titles stay full-width and CTAs wrap cleanly without clipping */}
              <div
                className={
                  dedicatedPageLinks.length > 0
                    ? 'flex flex-col gap-5 pb-6 border-b border-[#C5A059]/20'
                    : 'flex flex-col lg:flex-row lg:items-end justify-between pb-6 border-b border-[#C5A059]/20 gap-4'
                }
              >
                <div className="min-w-0 max-w-3xl">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1224] break-words">
                    {displayCategoryTitle}
                  </h2>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {renderWithSujogCinzel(displayCategoryDesc)}
                  </p>
                </div>

                {/* Action buttons for entire section (WhatsApp primary) */}
                <div
                  className={
                    dedicatedPageLinks.length > 0
                      ? 'flex flex-wrap items-center gap-2.5 sm:gap-3 w-full min-w-0'
                      : 'flex flex-wrap items-center gap-2.5 sm:gap-3 min-w-0 max-w-full lg:shrink-0'
                  }
                >
                  <WhatsAppButton
                    label={categoryButtonLabel}
                    ariaLabel={`${categoryButtonLabel} — ${cleanName}`}
                    message={categoryTemplate.message}
                    enquiryType={categoryTemplate.enquiryType}
                    buttonPlacement="category_header"
                    categoryId={analyticsCategoryId}
                    categoryName={cleanName}
                    variant="primary"
                    className="px-4 py-2.5 text-xs min-h-[44px]"
                  />

                  {dedicatedPageLinks.map((guideLink) => (
                    <Link
                      key={guideLink.to}
                      to={guideLink.to}
                      className="inline-flex items-center min-h-[44px] max-w-full bg-white hover:bg-[#FAF7F2] text-[#0F2C27] border border-[#C5A059]/50 px-4 py-2.5 rounded-md text-xs font-semibold transition-colors shadow-2xs"
                    >
                      <span>{guideLink.label}</span>
                    </Link>
                  ))}

                  <Link
                    to={visitUsTarget.to}
                    onClick={() =>
                      trackConversionEvent('visit_store_click', {
                        page_path: location.pathname,
                        button_placement: 'category_header',
                        category_id: analyticsCategoryId,
                        category_name: cleanName,
                        link_destination: 'visit_store',
                      })
                    }
                    className="inline-flex items-center space-x-2 min-h-[44px] bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#6B1224] border border-[#6B1224]/30 px-4 py-2.5 rounded-md text-xs font-semibold transition-colors shadow-2xs cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <Store className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                    <span>{colCopy.visitStoreBtn}</span>
                  </Link>
                </div>
              </div>

              {/* Prominent Trendy AD Jewellery Spotlight inside Section 4 */}
              {category.id === 'artificial-jewellery' && (
                <div
                  id="trendy-ad-jewellery"
                  className="scroll-mt-32 mt-6 bg-[#FAF7F2] rounded-xl border border-[#C5A059]/45 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-4 bg-white flex items-center justify-center p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-[#C5A059]/35">
                    <div className="w-full max-w-[300px] aspect-square overflow-hidden rounded-xl bg-white border border-[#C5A059]/25">
                      <img
                        src={CLOUDINARY_MEDIA.adj006RedNecklaceModel}
                        srcSet={getResponsiveSrcSetWith1200(
                          CLOUDINARY_MEDIA.adj006RedNecklaceModel
                        )}
                        sizes="(max-width: 1023px) 300px, 280px"
                        alt="Red AD Necklace Set Model View (SJ-ADJ-006) — Trendy American Diamond fashion jewellery at SUJOG Boutique"
                        width={1254}
                        height={1254}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-center space-y-3.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                      {colCopy.adSpotlight.eyebrow}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]">
                      {colCopy.adSpotlight.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      {colCopy.adSpotlight.descriptionPrefix
                        ? `${colCopy.adSpotlight.descriptionPrefix} `
                        : ''}
                      <span className="font-cinzel font-semibold text-[#0F2C27]">
                        SUJOG
                      </span>{' '}
                      {colCopy.adSpotlight.descriptionSuffix}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <WhatsAppButton
                        label={colCopy.adSpotlight.ctaLabel}
                        ariaLabel={`${colCopy.adSpotlight.ctaLabel} — SUJOG Boutique`}
                        message={whatsappMessages.adJewellery}
                        enquiryType="ad_jewellery"
                        buttonPlacement="category_header"
                        categoryId="trendy-ad-jewellery"
                        categoryName="Trendy AD Jewellery"
                        variant="primary"
                        className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Prominent 3-Card Visual Jewellery Showroom Trio */}
              {category.id === 'artificial-jewellery' && (
                <JewelleryCollectionsTrio
                  embedded
                  sectionId="collections-jewellery-trio"
                />
              )}

              {/* Product Grid (Section 5 splits into 4 main cards + prominent 3-card Bangle Collection) */}
              {isAccessoriesSection ? (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6 mt-8">
                    {category.items.slice(0, 4).map((item, itemIdx) => {
                      const prodLoc = colCopy.products[item.id];
                      const prodTitle = prodLoc?.title || item.title;
                      const prodTagline = prodLoc?.tagline || item.tagline;
                      const prodDescription = prodLoc?.description || item.description;
                      const prodBadge = prodLoc?.badge || item.badge;
                      const prodStylingNote = prodLoc?.stylingNote;
                      const prodOccasionNote = prodLoc?.occasionNote;
                      const prodAlt =
                        prodLoc?.imageAlt ||
                        item.imageAlt ||
                        `${prodTitle} (${prodTagline}) — SUJOG Boutique`;
                      const anchorId = getProductAnchorId(item.title);
                      const productUrl = getProductAnchorUrl(item.title, language);
                      const productMessage = buildProductEnquiryMessage(
                        item,
                        category.id,
                        language,
                        prodTitle
                      );

                      return (
                        <article
                          key={item.id}
                          id={anchorId}
                          className="scroll-mt-32 bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#C5A059]/35 hover:border-[#0F2C27]/45 transition-all duration-300 flex flex-col group shadow-2xs hover:shadow-md"
                        >
                          {item.imageUrl && (
                            <button
                              type="button"
                              ref={(el) => {
                                accessoryTriggerRefs.current[itemIdx] = el;
                              }}
                              onClick={() => openAccessoryLightbox(itemIdx)}
                              aria-label={`${colCopy.enlargePhotoAria || 'View full image'} — ${prodTitle}${item.productCode ? ` (${item.productCode})` : ''}`}
                              className="relative block aspect-square w-full overflow-hidden bg-white p-1.5 sm:p-2 border-b border-[#C5A059]/25 cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F2C27]"
                            >
                              <img
                                src={item.imageUrl}
                                srcSet={getResponsiveSrcSetWith1200(item.imageUrl)}
                                sizes="(max-width: 1023px) 46vw, 290px"
                                alt={prodAlt}
                                width={1254}
                                height={1254}
                                className="w-full h-full object-contain object-center rounded-lg group-hover:scale-[1.03] transition-transform duration-500 motion-reduce:transition-none"
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                              />
                            </button>
                          )}

                          <div className="p-3 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] sm:text-[11px] font-semibold text-[#85621E] uppercase tracking-wider block">
                                {prodBadge || prodTagline}
                              </span>
                              <h3 className="font-serif text-sm sm:text-base lg:text-lg font-bold text-[#0F2C27] leading-snug mt-1.5 group-hover:text-[#6B1224] transition-colors">
                                {prodTitle}
                              </h3>
                              <p className="mt-1.5 text-[11px] sm:text-xs text-gray-700 leading-relaxed">
                                {prodDescription}
                              </p>
                              {(prodStylingNote || prodOccasionNote) && (
                                <div className="mt-2 pt-2 border-t border-[#C5A059]/20 space-y-1 text-[11px] sm:text-xs text-[#0F2C27]/85 leading-relaxed">
                                  {prodStylingNote && (
                                    <p>
                                      <span className="font-semibold text-[#85621E]">
                                        {colCopy.accessoriesStylingLabel || 'Styling'}:
                                      </span>{' '}
                                      {prodStylingNote}
                                    </p>
                                  )}
                                  {prodOccasionNote && (
                                    <p>
                                      <span className="font-semibold text-[#0F2C27]">
                                        {colCopy.accessoriesOccasionLabel || 'Occasion'}:
                                      </span>{' '}
                                      {prodOccasionNote}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="mt-3.5 sm:mt-5 pt-3 border-t border-[#C5A059]/20 space-y-1.5 sm:space-y-2">
                              <WhatsAppButton
                                label={colCopy.checkPriceAvailabilityBtn}
                                ariaLabel={`${colCopy.checkPriceAvailabilityBtn} — ${prodTitle}${item.productCode ? ` (${item.productCode})` : ''}`}
                                message={productMessage}
                                enquiryType="product_availability"
                                buttonPlacement="product_card"
                                productId={item.id}
                                productName={item.title}
                                productCode={item.productCode}
                                categoryId={analyticsCategoryId}
                                categoryName={cleanName}
                                productUrl={productUrl}
                                variant="card"
                                className="w-full px-2 sm:px-3 py-2 text-[11px] sm:text-xs text-center leading-tight"
                                iconClassName="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                              />
                              <div className="flex justify-center">
                                <Link
                                  to={visitUsTarget.to}
                                  onClick={() => {
                                    trackConversionEvent('visit_store_click', {
                                      page_path: location.pathname,
                                      button_placement: 'product_card',
                                      product_id: item.id,
                                      product_name: item.title,
                                      category_id: analyticsCategoryId,
                                      category_name: cleanName,
                                      link_destination: 'visit_store',
                                    });
                                  }}
                                  className="inline-flex items-center space-x-1 sm:space-x-1.5 min-h-[36px] px-2 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#6B1224] hover:text-[#800020] rounded-md transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] text-center"
                                >
                                  <Store className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                                  <span>{colCopy.visitStoreTryBtn}</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Prominent Subsection: THE BANGLE COLLECTION */}
                  {category.items.length > 4 && (
                    <div
                      id="the-bangle-collection"
                      className="scroll-mt-32 mt-10 sm:mt-14 rounded-2xl border border-[#C5A059]/45 bg-gradient-to-b from-[#0F2C27]/[0.06] via-[#FAF7F2] to-[#FAF7F2] p-4 sm:p-7 lg:p-9 shadow-xs"
                    >
                      <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#85621E]">
                          {colCopy.bangleCollectionEyebrow || 'Curated Accent Trio'}
                        </p>
                        <div className="mt-2 flex items-center justify-center gap-3 sm:gap-4">
                          <span className="hidden sm:block h-px w-10 bg-[#C5A059]/60" aria-hidden="true" />
                          <h3 className="font-cinzel text-xl sm:text-2xl lg:text-[26px] font-bold uppercase tracking-[0.12em] text-[#0F2C27]">
                            {colCopy.bangleCollectionHeading || 'The Bangle Collection'}
                          </h3>
                          <span className="hidden sm:block h-px w-10 bg-[#C5A059]/60" aria-hidden="true" />
                        </div>
                        {colCopy.bangleCollectionSubtitle && (
                          <p className="mt-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                            {colCopy.bangleCollectionSubtitle}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-7 mt-7 sm:mt-8">
                        {category.items.slice(4).map((item, bIdx) => {
                          const itemIdx = 4 + bIdx;
                          const prodLoc = colCopy.products[item.id];
                          const prodTitle = prodLoc?.title || item.title;
                          const prodTagline = prodLoc?.tagline || item.tagline;
                          const prodDescription = prodLoc?.description || item.description;
                          const prodBadge = prodLoc?.badge || item.badge;
                          const prodStylingNote = prodLoc?.stylingNote;
                          const prodOccasionNote = prodLoc?.occasionNote;
                          const prodAlt =
                            prodLoc?.imageAlt ||
                            item.imageAlt ||
                            `${prodTitle} (${prodTagline}) — SUJOG Boutique`;
                          const anchorId = getProductAnchorId(item.title);
                          const productUrl = getProductAnchorUrl(item.title, language);
                          const productMessage = buildProductEnquiryMessage(
                            item,
                            category.id,
                            language,
                            prodTitle
                          );
                          const isThirdBalanced = bIdx === 2;

                          return (
                            <article
                              key={item.id}
                              id={anchorId}
                              className={`scroll-mt-32 bg-white rounded-2xl overflow-hidden border border-[#C5A059]/45 hover:border-[#0F2C27]/55 transition-all duration-300 flex flex-col group shadow-2xs hover:shadow-md ${
                                isThirdBalanced
                                  ? 'col-span-2 lg:col-span-1 max-w-[270px] sm:max-w-[350px] lg:max-w-none w-full mx-auto'
                                  : ''
                              }`}
                            >
                              {item.imageUrl && (
                                <button
                                  type="button"
                                  ref={(el) => {
                                    accessoryTriggerRefs.current[itemIdx] = el;
                                  }}
                                  onClick={() => openAccessoryLightbox(itemIdx)}
                                  aria-label={`${colCopy.enlargePhotoAria || 'View full image'} — ${prodTitle}${item.productCode ? ` (${item.productCode})` : ''}`}
                                  className="relative block aspect-square w-full overflow-hidden bg-white p-1.5 sm:p-2.5 border-b border-[#C5A059]/30 cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F2C27]"
                                >
                                  <img
                                    src={item.imageUrl}
                                    srcSet={getResponsiveSrcSetWith1200(item.imageUrl)}
                                    sizes="(max-width: 1023px) 46vw, 370px"
                                    alt={prodAlt}
                                    width={1254}
                                    height={1254}
                                    className="w-full h-full object-contain object-center rounded-lg group-hover:scale-[1.03] transition-transform duration-500 motion-reduce:transition-none"
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                  />
                                </button>
                              )}

                              <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between bg-[#FAF7F2]/60">
                                <div>
                                  <span className="text-[10px] sm:text-[11px] font-semibold text-[#85621E] uppercase tracking-wider block">
                                    {prodBadge || prodTagline}
                                  </span>
                                  <h4 className="font-serif text-sm sm:text-lg font-bold text-[#0F2C27] leading-snug mt-1.5 group-hover:text-[#6B1224] transition-colors">
                                    {prodTitle}
                                  </h4>
                                  <p className="mt-1.5 text-[11px] sm:text-xs text-gray-700 leading-relaxed">
                                    {prodDescription}
                                  </p>
                                  {(prodStylingNote || prodOccasionNote) && (
                                    <div className="mt-2.5 pt-2.5 border-t border-[#C5A059]/25 space-y-1 text-[11px] sm:text-xs text-[#0F2C27]/85 leading-relaxed">
                                      {prodStylingNote && (
                                        <p>
                                          <span className="font-semibold text-[#85621E]">
                                            {colCopy.accessoriesStylingLabel || 'Styling'}:
                                          </span>{' '}
                                          {prodStylingNote}
                                        </p>
                                      )}
                                      {prodOccasionNote && (
                                        <p>
                                          <span className="font-semibold text-[#0F2C27]">
                                            {colCopy.accessoriesOccasionLabel || 'Occasion'}:
                                          </span>{' '}
                                          {prodOccasionNote}
                                        </p>
                                      )}
                                    </div>
                                  )}
                                </div>

                                <div className="mt-4 pt-3 border-t border-[#C5A059]/25 space-y-1.5 sm:space-y-2">
                                  <WhatsAppButton
                                    label={colCopy.checkPriceAvailabilityBtn}
                                    ariaLabel={`${colCopy.checkPriceAvailabilityBtn} — ${prodTitle}${item.productCode ? ` (${item.productCode})` : ''}`}
                                    message={productMessage}
                                    enquiryType="product_availability"
                                    buttonPlacement="product_card"
                                    productId={item.id}
                                    productName={item.title}
                                    productCode={item.productCode}
                                    categoryId={analyticsCategoryId}
                                    categoryName={cleanName}
                                    productUrl={productUrl}
                                    variant="card"
                                    className="w-full px-2 sm:px-3 py-2 text-[11px] sm:text-xs text-center leading-tight"
                                    iconClassName="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                                  />
                                  <div className="flex justify-center">
                                    <Link
                                      to={visitUsTarget.to}
                                      onClick={() => {
                                        trackConversionEvent('visit_store_click', {
                                          page_path: location.pathname,
                                          button_placement: 'product_card',
                                          product_id: item.id,
                                          product_name: item.title,
                                          category_id: analyticsCategoryId,
                                          category_name: cleanName,
                                          link_destination: 'visit_store',
                                        });
                                      }}
                                      className="inline-flex items-center space-x-1 sm:space-x-1.5 min-h-[36px] px-2 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#6B1224] hover:text-[#800020] rounded-md transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] text-center"
                                    >
                                      <Store className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                                      <span>{colCopy.visitStoreTryBtn}</span>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Discreet Illustrative Note */}
                  <div className="mt-8 pt-4 border-t border-dashed border-[#C5A059]/30 text-center">
                    <p className="text-xs text-[#0F2C27]/80 italic max-w-2xl mx-auto leading-relaxed">
                      {colCopy.accessoriesIllustrativeNote || colCopy.showroomNote}
                    </p>
                  </div>

                  {/* Cross-Selling Internal Recommendations */}
                  {colCopy.accessoriesCrossSellLinks && (
                    <div className="mt-6 pt-5 border-t border-[#C5A059]/25">
                      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#85621E] mb-3.5">
                        {colCopy.accessoriesCrossSellHeading || 'Complete Your Look With'}
                      </p>
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
                        {[
                          {
                            href: localizeHref('/traditional-indian-sarees'),
                            label: colCopy.accessoriesCrossSellLinks.traditionalSarees,
                          },
                          {
                            href: localizeHref('/bengali-sarees'),
                            label: colCopy.accessoriesCrossSellLinks.bengaliSarees,
                          },
                          {
                            href: localizeHref('/festive-sarees'),
                            label: colCopy.accessoriesCrossSellLinks.festiveSarees,
                          },
                          {
                            href: localizeHref('/american-diamond-jewellery'),
                            label: colCopy.accessoriesCrossSellLinks.adJewellery,
                          },
                          ...(colCopy.accessoriesCrossSellLinks.goldPlatedJewellery
                            ? [
                                {
                                  href: localizeHref('/gold-plated-jewellery'),
                                  label:
                                    colCopy.accessoriesCrossSellLinks
                                      .goldPlatedJewellery,
                                },
                              ]
                            : []),
                          ...(colCopy.accessoriesCrossSellLinks.oxidizedJewellery
                            ? [
                                {
                                  href: localizeHref('/oxidized-jewellery'),
                                  label:
                                    colCopy.accessoriesCrossSellLinks
                                      .oxidizedJewellery,
                                },
                              ]
                            : []),
                        ].map((linkItem) => (
                          <Link
                            key={linkItem.href.to}
                            to={linkItem.href.to}
                            className="inline-flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/40 transition-colors text-xs sm:text-sm font-semibold group focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                          >
                            <span className="truncate">{linkItem.label}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#85621E] group-hover:text-[#C5A059] shrink-0 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                    {category.items.map((item) => {
                      const prodLoc = colCopy.products[item.id];
                      const prodTitle = prodLoc?.title || item.title;
                      const prodTagline = prodLoc?.tagline || item.tagline;
                      const prodDescription = prodLoc?.description || item.description;
                      const prodBadge = prodLoc?.badge || item.badge;
                      const prodAlt =
                        prodLoc?.imageAlt ||
                        item.imageAlt ||
                        `${prodTitle} (${prodTagline}) — SUJOG Boutique`;

                      const isPortrait = item.aspect === 'portrait';
                      const portraitFrames = isPortrait ? getPortraitFrames(item) : [];
                      const activeFrameIdx = isPortrait
                        ? Math.min(productCardFrameMap[item.id] ?? 0, portraitFrames.length - 1)
                        : 0;
                      const currentPortraitFrame = isPortrait
                        ? portraitFrames[activeFrameIdx]
                        : null;
                      const sizingNote = prodLoc?.sizingNote ?? item.sizingNote;
                      const anchorId = getProductAnchorId(item.title);
                      const productUrl = getProductAnchorUrl(item.title, language);
                      const productMessage = buildProductEnquiryMessage(
                        item,
                        category.id,
                        language,
                        prodTitle
                      );
                      const isTaantSaree = item.productCode === 'SJ-TNT-001';

                      return (
                        <article
                          key={item.id}
                          id={anchorId}
                          data-product-code={item.productCode || undefined}
                          className="scroll-mt-32 bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#C5A059]/30 hover:border-[#6B1224]/50 transition-all duration-300 flex flex-col group shadow-2xs hover:shadow-md"
                        >
                          {item.imageUrl ? (
                            isPortrait && currentPortraitFrame ? (
                              <div className="bg-white p-2 border-b border-[#C5A059]/20">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    portraitTriggerRef.current = e.currentTarget;
                                    setIsPortraitZoomed(false);
                                    setActivePortraitProduct({
                                      item,
                                      categoryId: analyticsCategoryId,
                                      categoryName: cleanName,
                                      frameIndex: activeFrameIdx,
                                    });
                                  }}
                                  aria-label={`${colCopy.enlargePhotoAria || 'Enlarge photo'}: ${prodTitle}`}
                                  className="relative block w-full aspect-[4/5] overflow-hidden rounded-lg bg-[#FAF7F2] cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                                >
                                  <img
                                    src={getOptimizedProductImageUrl(currentPortraitFrame.imageUrl, 800)}
                                    srcSet={getPortraitProductSrcSet(currentPortraitFrame.imageUrl)}
                                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 290px"
                                    alt={currentPortraitFrame.alt}
                                    width={currentPortraitFrame.width}
                                    height={currentPortraitFrame.height}
                                    className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transition-none"
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                  />
                                </button>
                                {portraitFrames.length > 1 && (
                                  <div className="mt-2 pt-2 border-t border-[#C5A059]/20 flex flex-wrap gap-1">
                                    {portraitFrames.map((frame, idx) => {
                                      const isSelected = idx === activeFrameIdx;
                                      return (
                                        <button
                                          key={`${item.id}-${frame.viewType}-${idx}`}
                                          type="button"
                                          aria-pressed={isSelected}
                                          onClick={() =>
                                            setProductCardFrameMap((prev) => ({
                                              ...prev,
                                              [item.id]: idx,
                                            }))
                                          }
                                          className={`min-h-[28px] px-2 py-0.5 rounded-sm text-[10px] font-semibold transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                                            isSelected
                                              ? 'bg-[#0F2C27] text-[#FAF7F2] border border-[#0F2C27]'
                                              : 'bg-[#FAF7F2] text-[#0F2C27] border border-[#C5A059]/45 hover:border-[#0F2C27]'
                                          }`}
                                        >
                                          {frame.label}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="relative aspect-square w-full overflow-hidden bg-white p-2 border-b border-[#C5A059]/20">
                                <img
                                  src={item.imageUrl}
                                  srcSet={getResponsiveSrcSetWith1200(item.imageUrl)}
                                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 290px"
                                  alt={prodAlt}
                                  width={1254}
                                  height={1254}
                                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none"
                                  loading="lazy"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                />
                                {prodBadge && (
                                  <span className="absolute top-3 left-3 bg-[#6B1224] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-sm uppercase tracking-wider border border-[#C5A059]/30">
                                    {prodBadge}
                                  </span>
                                )}
                              </div>
                            )
                          ) : (
                            <div className="bg-[#0F2C27] px-5 py-4 border-b border-[#C5A059]/35 flex items-center justify-between gap-2">
                              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                                {prodBadge || prodTagline}
                              </span>
                              <Sparkles
                                className="w-4 h-4 text-[#C5A059] shrink-0"
                                aria-hidden="true"
                              />
                            </div>
                          )}

                          <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <span className="text-[11px] font-semibold text-[#85621E] uppercase tracking-wider block">
                                {prodTagline}
                              </span>
                              <h3 className="font-serif text-lg font-bold text-[#6B1224] mt-1 group-hover:text-[#800020] transition-colors">
                                {prodTitle}
                              </h3>
                              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                                {prodDescription}
                              </p>
                              {sizingNote && (
                                <p className="mt-2 text-[11px] text-[#0F2C27] bg-white border border-[#C5A059]/35 rounded-md px-2.5 py-1.5 leading-snug">
                                  <span className="font-semibold">
                                    {t.chrome.videos.latestArrivals.coupleSizingLabel || 'Sizing'}:
                                  </span>{' '}
                                  {sizingNote}
                                </p>
                              )}
                              {isTaantSaree && (
                                <Link
                                  to={localizeHref('/traditional-indian-sarees#SJ-TNT-001').to}
                                  className="inline-flex items-center gap-1 mt-2 text-[11px] font-semibold text-[#6B1224] hover:underline"
                                >
                                  <span>
                                    {t.chrome.videos.latestArrivals.viewInSareesLabel ||
                                      'View in Traditional Sarees'}
                                  </span>
                                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                </Link>
                              )}
                            </div>

                            <div className="mt-5 pt-3 border-t border-[#C5A059]/20 space-y-2">
                              <WhatsAppButton
                                label={colCopy.checkPriceAvailabilityBtn}
                                ariaLabel={`${colCopy.checkPriceAvailabilityBtn} — ${prodTitle}`}
                                message={productMessage}
                                enquiryType="product_availability"
                                buttonPlacement="product_card"
                                productId={item.id}
                                productName={item.title}
                                productCode={item.productCode}
                                categoryId={analyticsCategoryId}
                                categoryName={cleanName}
                                productUrl={productUrl}
                                variant="card"
                                className="w-full px-3 py-2.5 text-xs"
                              />

                              <div className="flex justify-center">
                                <Link
                                  to={visitUsTarget.to}
                                  onClick={() => {
                                    trackConversionEvent('visit_store_click', {
                                      page_path: location.pathname,
                                      button_placement: 'product_card',
                                      product_id: item.id,
                                      product_name: item.title,
                                      category_id: analyticsCategoryId,
                                      category_name: cleanName,
                                      link_destination: 'visit_store',
                                    });
                                  }}
                                  className="inline-flex items-center space-x-1.5 min-h-[36px] px-3 py-1 text-xs font-semibold text-[#6B1224] hover:text-[#800020] rounded-md transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                                >
                                  <Store className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
                                  <span>{colCopy.visitStoreTryBtn}</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Bottom Section Note */}
                  <div className="mt-8 pt-4 border-t border-dashed border-[#C5A059]/30 text-center">
                    <p className="text-xs text-gray-600 italic">
                      {colCopy.showroomNote}
                    </p>
                  </div>
                </>
              )}
            </section>
          );
        })}
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <ShippingInfoCard />
      </div>

      {/* ==========================================
          FINAL CALL-TO-ACTION SECTION
          ========================================== */}
      <section className="bg-gradient-to-r from-[#6B1224] to-[#800020] text-white py-16 md:py-20 my-12 border-y-4 border-[#C5A059]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="font-bengali text-2xl text-[#FAF7F2]">
            “{siteConfig.bengaliTagline}”
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white">
            {colCopy.bottomCta.heading}
          </h2>

          <p className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto leading-relaxed font-light">
            {colCopy.bottomCta.subtitlePrefix
              ? `${colCopy.bottomCta.subtitlePrefix} `
              : ''}
            <span className="font-cinzel font-semibold">SUJOG</span>{' '}
            {colCopy.bottomCta.subtitleSuffix}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getResolvedGoogleMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('directions_click', {
                  page_path: location.pathname,
                  button_placement: 'collections_cta',
                  link_destination: 'maps',
                })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 min-h-[44px] bg-[#C5A059] hover:bg-[#b58f45] text-[#1C1A17] font-semibold px-8 py-3.5 rounded-md text-sm shadow-md transition-all cursor-pointer"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{common.directionsBtn}</span>
            </a>

            <Link
              to={contactUsTarget.to}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-transparent hover:bg-white/10 text-white border-2 border-white/80 px-8 py-3.5 rounded-md text-sm font-semibold transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
              <span>{colCopy.bottomCta.contactUsBtn}</span>
            </Link>
          </div>

          <p className="text-xs text-white/90 pt-2">
            {colCopy.bottomCta.addressCountry}
          </p>
        </div>
      </section>

      {/* ==========================================
          ACCESSIBLE MATCHING ACCESSORIES LIGHTBOX
          ========================================== */}
      {activeAccessoryIndex !== null &&
        accessoryItems[activeAccessoryIndex] &&
        (() => {
          const activeItem = accessoryItems[activeAccessoryIndex];
          const activeLoc = colCopy.products[activeItem.id];
          const activeTitle = activeLoc?.title || activeItem.title;
          const activeTagline = activeLoc?.tagline || activeItem.tagline;
          const activeDescription = activeLoc?.description || activeItem.description;
          const activeBadge = activeLoc?.badge || activeItem.badge;
          const activeStylingNote = activeLoc?.stylingNote;
          const activeOccasionNote = activeLoc?.occasionNote;
          const activeAlt =
            activeLoc?.imageAlt ||
            activeItem.imageAlt ||
            `${activeTitle} (${activeTagline}) — SUJOG Boutique`;
          const activeCategoryLoc = colCopy.categories['matching-ornaments'];
          const activeCategoryTitle =
            activeCategoryLoc?.title || accessoryCategory?.title || 'Matching Accessories';
          const activeCategoryCleanName = cleanCategoryName(activeCategoryTitle);
          const activeProductUrl = getProductAnchorUrl(activeItem.title, language);
          const activeMessage = buildProductEnquiryMessage(
            activeItem,
            'matching-ornaments',
            language,
            activeTitle
          );

          return (
            <div
              className="fixed inset-0 z-50 bg-[#071613]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeAccessoryLightbox();
                }
              }}
            >
              <div
                ref={lightboxDialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="accessory-lightbox-title"
                className="relative bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/60 shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
              >
                <button
                  type="button"
                  ref={lightboxCloseBtnRef}
                  onClick={closeAccessoryLightbox}
                  aria-label={colCopy.closeLightboxAria || 'Close image preview'}
                  className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0F2C27] hover:bg-[#18443C] text-[#FAF7F2] border border-[#C5A059]/60 shadow-md transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* Uncropped square photo column with zoom & touch swipe — controls live below image so logo & code remain unobstructed */}
                <div
                  className="md:col-span-7 bg-white p-4 sm:p-5 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#C5A059]/30 select-none"
                  onTouchStart={handleLightboxTouchStart}
                  onTouchEnd={handleLightboxTouchEnd}
                >
                  <div
                    className={`w-full max-w-[480px] aspect-square rounded-lg border border-[#C5A059]/15 bg-white ${
                      isImageZoomed
                        ? 'overflow-auto cursor-zoom-out'
                        : 'overflow-hidden flex items-center justify-center cursor-zoom-in'
                    }`}
                    onClick={() => setIsImageZoomed((prev) => !prev)}
                  >
                    {activeItem.imageUrl && (
                      <img
                        src={activeItem.imageUrl}
                        srcSet={getResponsiveSrcSetWith1200(activeItem.imageUrl)}
                        sizes="(max-width: 767px) 92vw, 480px"
                        alt={activeAlt}
                        width={1254}
                        height={1254}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className={
                          isImageZoomed
                            ? 'w-[185%] h-[185%] max-w-none object-contain rounded-lg transition-transform duration-300 motion-reduce:transition-none'
                            : 'w-full h-full object-contain object-center rounded-lg transition-transform duration-300 motion-reduce:transition-none'
                        }
                      />
                    )}
                  </div>

                  <div className="mt-4 w-full max-w-[480px] flex items-center justify-between gap-2 pt-3 border-t border-[#C5A059]/25">
                    <button
                      type="button"
                      onClick={showPrevAccessory}
                      aria-label={colCopy.prevPhotoAria || 'Previous accessory image'}
                      className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#0F2C27]/80">
                        {activeAccessoryIndex + 1} / {accessoryItems.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsImageZoomed((prev) => !prev)}
                        aria-label={
                          isImageZoomed
                            ? colCopy.zoomOutAria || 'Zoom out image'
                            : colCopy.zoomInAria || 'Zoom in image'
                        }
                        aria-pressed={isImageZoomed}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                      >
                        {isImageZoomed ? (
                          <ZoomOut className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ZoomIn className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={showNextAccessory}
                      aria-label={colCopy.nextPhotoAria || 'Next accessory image'}
                      className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>

                  {colCopy.swipeHint && (
                    <p className="mt-2 text-[11px] text-[#0F2C27]/60 text-center">
                      {colCopy.swipeHint}
                    </p>
                  )}
                </div>

                {/* Details & WhatsApp CTA column */}
                <div className="md:col-span-5 p-5 sm:p-7 md:pt-14 flex flex-col justify-center space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeItem.productCode && (
                      <span className="inline-block px-2.5 py-0.5 rounded bg-[#0F2C27] text-[#C5A059] text-[11px] font-semibold tracking-wider">
                        {activeItem.productCode}
                      </span>
                    )}
                    {activeBadge && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#85621E]">
                        {activeBadge}
                      </span>
                    )}
                  </div>

                  <h3
                    id="accessory-lightbox-title"
                    className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27] leading-snug"
                  >
                    {activeTitle}
                  </h3>

                  <p className="text-sm text-gray-700 leading-relaxed">
                    {activeDescription}
                  </p>

                  {(activeStylingNote || activeOccasionNote) && (
                    <div className="pt-3 border-t border-[#C5A059]/25 space-y-1.5 text-xs sm:text-sm text-[#0F2C27]/85 leading-relaxed">
                      {activeStylingNote && (
                        <p>
                          <span className="font-semibold text-[#85621E]">
                            {colCopy.accessoriesStylingLabel || 'Styling'}:
                          </span>{' '}
                          {activeStylingNote}
                        </p>
                      )}
                      {activeOccasionNote && (
                        <p>
                          <span className="font-semibold text-[#0F2C27]">
                            {colCopy.accessoriesOccasionLabel || 'Occasion'}:
                          </span>{' '}
                          {activeOccasionNote}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="pt-2 space-y-2.5">
                    <WhatsAppButton
                      label={colCopy.checkPriceAvailabilityBtn}
                      ariaLabel={`${colCopy.checkPriceAvailabilityBtn} — ${activeTitle}${activeItem.productCode ? ` (${activeItem.productCode})` : ''}`}
                      message={activeMessage}
                      enquiryType="product_availability"
                      buttonPlacement="product_card"
                      productId={activeItem.id}
                      productName={activeItem.title}
                      productCode={activeItem.productCode}
                      categoryId="matching-ornaments"
                      categoryName={activeCategoryCleanName}
                      productUrl={activeProductUrl}
                      variant="primary"
                      className="w-full px-4 py-3 text-sm"
                    />

                    <div className="flex justify-center">
                      <Link
                        to={visitUsTarget.to}
                        onClick={closeAccessoryLightbox}
                        className="inline-flex items-center space-x-1.5 min-h-[40px] px-3 py-1 text-xs font-semibold text-[#6B1224] hover:text-[#800020] rounded-md transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                      >
                        <Store className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
                        <span>{colCopy.visitStoreTryBtn}</span>
                      </Link>
                    </div>
                  </div>

                  {colCopy.accessoriesIllustrativeNote && (
                    <p className="pt-3 border-t border-dashed border-[#C5A059]/30 text-[11px] text-[#0F2C27]/75 italic leading-relaxed">
                      {colCopy.accessoriesIllustrativeNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      {activePortraitProduct && (() => {
        const { item, categoryId, categoryName, frameIndex } = activePortraitProduct;
        const prodLoc = colCopy.products[item.id];
        const prodTitle = prodLoc?.title || item.title;
        const prodTagline = prodLoc?.tagline || item.tagline;
        const prodDescription = prodLoc?.description || item.description;
        const sizingNote = prodLoc?.sizingNote ?? item.sizingNote;
        const frames = getPortraitFrames(item);
        const currentFrame = frames[frameIndex] || frames[0];
        const hasMultiple = frames.length > 1;
        const productUrl = getProductAnchorUrl(item.title, language);
        const productMessage = buildProductEnquiryMessage(
          item,
          categoryId,
          language,
          prodTitle
        );

        return (
          <div
            className="fixed inset-0 z-50 bg-[#071613]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePortraitLightbox();
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="portrait-lightbox-title"
              className="relative bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/60 shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
            >
              <button
                ref={portraitCloseBtnRef}
                type="button"
                onClick={closePortraitLightbox}
                aria-label={colCopy.closeLightboxAria || 'Close image preview'}
                className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0F2C27] hover:bg-[#18443C] text-[#FAF7F2] border border-[#C5A059]/60 shadow-md cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="md:col-span-7 bg-white p-4 sm:p-5 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#C5A059]/30">
                <div
                  className={`w-full max-w-[440px] aspect-[4/5] rounded-lg border border-[#C5A059]/20 bg-[#FAF7F2] ${
                    isPortraitZoomed
                      ? 'overflow-auto cursor-zoom-out'
                      : 'overflow-hidden flex items-center justify-center cursor-zoom-in'
                  }`}
                  onClick={() => setIsPortraitZoomed((prev) => !prev)}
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
                      isPortraitZoomed
                        ? 'w-[175%] h-[175%] max-w-none object-contain'
                        : 'w-full h-full object-contain object-center'
                    }
                  />
                </div>

                <div className="mt-3 w-full max-w-[440px] flex items-center justify-between gap-2 pt-3 border-t border-[#C5A059]/25">
                  <button
                    type="button"
                    disabled={!hasMultiple}
                    onClick={() => {
                      setIsPortraitZoomed(false);
                      setActivePortraitProduct((prev) =>
                        prev
                          ? {
                              ...prev,
                              frameIndex: (prev.frameIndex - 1 + frames.length) % frames.length,
                            }
                          : prev
                      );
                    }}
                    aria-label={colCopy.prevPhotoAria || 'Previous photo'}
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
                      onClick={() => setIsPortraitZoomed((prev) => !prev)}
                      aria-label={
                        isPortraitZoomed
                          ? colCopy.zoomOutAria || 'Zoom out image'
                          : colCopy.zoomInAria || 'Zoom in image'
                      }
                      aria-pressed={isPortraitZoomed}
                      className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      {isPortraitZoomed ? (
                        <ZoomOut className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!hasMultiple}
                    onClick={() => {
                      setIsPortraitZoomed(false);
                      setActivePortraitProduct((prev) =>
                        prev ? { ...prev, frameIndex: (prev.frameIndex + 1) % frames.length } : prev
                      );
                    }}
                    aria-label={colCopy.nextPhotoAria || 'Next photo'}
                    className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#0F2C27] text-[#0F2C27] hover:text-[#FAF7F2] border border-[#C5A059]/45 transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2.5 pr-8 md:pr-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#85621E]">
                    {prodTagline}
                  </p>
                  <h3
                    id="portrait-lightbox-title"
                    className="font-serif text-xl sm:text-2xl font-bold text-[#6B1224] leading-snug"
                  >
                    {prodTitle}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed font-light">
                    {prodDescription}
                  </p>
                  {sizingNote && (
                    <p className="text-xs text-[#0F2C27] bg-white border border-[#C5A059]/35 rounded-md px-3 py-2 leading-snug">
                      <span className="font-semibold">
                        {t.chrome.videos.latestArrivals.coupleSizingLabel || 'Sizing'}:
                      </span>{' '}
                      {sizingNote}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#C5A059]/25">
                  <WhatsAppButton
                    label={colCopy.checkPriceAvailabilityBtn}
                    ariaLabel={`${colCopy.checkPriceAvailabilityBtn} — ${prodTitle}`}
                    message={productMessage}
                    enquiryType="product_availability"
                    buttonPlacement="product_card"
                    productId={item.id}
                    productName={item.title}
                    productCode={item.productCode}
                    categoryId={categoryId}
                    categoryName={categoryName}
                    productUrl={productUrl}
                    variant="primary"
                    className="w-full px-4 py-3 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
