import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  ChevronRight,
  Store,
  Send,
  Compass,
} from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { HomepageHeroCarousel } from '../components/HomepageHeroCarousel';
import { SujogExpress } from '../components/SujogExpress';
import { ShopByCategorySection } from '../components/ShopByCategorySection';
import { PromotionalBannersSection } from '../components/PromotionalBannersSection';
import { JewelleryCollectionsTrio } from '../components/JewelleryCollectionsTrio';
import { NewArrivalsGallerySection } from '../components/NewArrivalsGallerySection';
import { LatestArrivalsSection } from '../components/LatestArrivalsSection';
import { ShopByBudgetSection } from '../components/ShopByBudgetSection';
import { ShopByOccasionSection } from '../components/ShopByOccasionSection';
import { StyleWithSutapaSection } from '../components/StyleWithSutapaSection';
import {
  WhyChooseSujogSection,
  BrandStorySection,
} from '../components/BrandPhilosophySection';
import { CustomerReviewsSection } from '../components/CustomerReviewsSection';
import { BoutiqueAppointmentAction } from '../components/BoutiqueAppointmentAction';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import {
  getResponsiveSrcSetWith1200,
} from '../utils/responsiveImages';
import {
  BOUTIQUE_HOMEPAGE_PHOTOS,
  FOUNDER_BOUTIQUE_PHOTO,
} from '../data/boutiqueAssets';
import { useActivePromotions } from '../config/useActivePromotions';

export const Home: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const homeCopy = t.home;
  const common = t.chrome.common;
  const whatsappMessages = getLocalizedWhatsAppMessages(language);
  const { activeBanners } = useActivePromotions();
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const safeHeroIndex =
    activeBanners.length > 0
      ? Math.min(Math.max(activeHeroIndex, 0), activeBanners.length - 1)
      : 0;
  const activeHeroBanner = activeBanners[safeHeroIndex] ?? activeBanners[0];
  const activeHeroSlideCopy = activeHeroBanner
    ? homeCopy.hero.carousel.slides[activeHeroBanner.id]
    : homeCopy.hero.carousel.slides['SJ-HERO-006'];

  const collectionsTarget = localizeHref('/collections');
  const visitUsTarget = localizeHref('/visit-us');
  const contactUsTarget = localizeHref('/contact-us');
  const inspirationTarget = localizeHref('/our-inspiration');

  useEffect(() => {
    if (
      location.hash === '#style-with-sutapa' ||
      location.hash === '#new-arrivals-grid-heading' ||
      location.hash === '#home-new-arrivals'
    ) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748]">
      {/* ==========================================
          1. PREMIUM HOMEPAGE HERO CAROUSEL & SUJOG EXPRESS (FROZEN)
          ========================================== */}
      <div className="w-full bg-[#FAF7F2]">
        <HomepageHeroCarousel
          banners={activeBanners}
          language={language}
          labels={homeCopy.hero.carousel}
          activeIndex={safeHeroIndex}
          onActiveIndexChange={setActiveHeroIndex}
        />

        {/* Animated SUJOG Express lane directly beneath the carousel so 8:3 banner artwork stays unobstructed */}
        <SujogExpress placement="inline" />
      </div>

      {/* ==========================================
          2. NEW ARRIVALS PRODUCT GALLERY (IMMEDIATELY BELOW HERO & SUJOG EXPRESS)
          ========================================== */}
      <NewArrivalsGallerySection
        sectionId="home-new-arrivals"
        headingId="new-arrivals-grid-heading"
        backgroundClass="bg-[#FAF7F2]"
        buttonPlacement="latest_arrivals"
        showExploreAllCta={true}
        exploreAllHref="/unique-collection#new-arrivals"
      />

      {/* Compact Action & SEO Intro Band */}
      <section
        aria-labelledby="hero-primary-heading"
        className="w-full bg-white border-b border-[#C5A059]/25"
      >
        <div className="py-5 sm:py-6 lg:py-5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2.5 sm:space-y-3 lg:space-y-2">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] sm:tracking-[0.2em] text-[#85621E] uppercase">
              {homeCopy.hero.eyebrowPrefix}{' '}
              <span className="font-cinzel font-bold text-[#0F2C27]">
                SUJOG
              </span>{' '}
              {homeCopy.hero.eyebrowSuffix}
            </p>

            <h1
              id="hero-primary-heading"
              className="font-serif text-[22px] sm:text-3xl lg:text-[32px] font-bold text-[#0F2C27] tracking-tight leading-[1.18] text-balance max-w-3xl mx-auto"
            >
              {homeCopy.hero.h1}
            </h1>

            <p className="text-sm sm:text-base text-gray-700 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed font-light">
              {homeCopy.hero.subtitle}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
              <Link
                to={collectionsTarget.to}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
              >
                <span>{homeCopy.hero.secondaryCta}</span>
                <ChevronRight
                  className="w-4 h-4 text-[#85621E]"
                  aria-hidden="true"
                />
              </Link>

              <WhatsAppButton
                label={homeCopy.hero.enquireWhatsAppCta}
                ariaLabel={`${homeCopy.hero.enquireWhatsAppCta} — SUJOG Boutique`}
                message={activeHeroSlideCopy.whatsappMessage}
                enquiryType="homepage"
                buttonPlacement="hero"
                galleryImageId={activeHeroBanner.id}
                productCategory={activeHeroBanner.productCategory}
                categoryId={activeHeroBanner.categoryId}
                variant="primary"
                className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base whitespace-nowrap"
                iconClassName="w-5 h-5 shrink-0"
              />

              <Link
                to={visitUsTarget.to}
                onClick={() =>
                  trackConversionEvent('visit_store_click', {
                    page_path: location.pathname,
                    button_placement: 'hero',
                    link_destination: 'visit_store',
                  })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#E8D5A8] px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/55 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
              >
                <Store
                  className="w-4 h-4 text-[#C5A059] shrink-0"
                  aria-hidden="true"
                />
                <span>{homeCopy.hero.visitLink}</span>
              </Link>
            </div>

            <p className="text-xs text-gray-600 font-medium pt-0.5 flex items-center justify-center gap-1.5">
              <MapPin
                className="w-3.5 h-3.5 text-[#85621E] shrink-0"
                aria-hidden="true"
              />
              <span>{homeCopy.hero.locationLabel}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          2. SHOP BY CATEGORY (6 SEMANTIC CARDS)
          ========================================== */}
      <ShopByCategorySection />

      {/* ==========================================
          2A. PROMOTIONAL BANNERS (SEPARATE FROM HERO CAROUSEL)
          ========================================== */}
      <PromotionalBannersSection />

      {/* ==========================================
          2B. THREE DISTINCT JEWELLERY COLLECTIONS
          ========================================== */}
      <JewelleryCollectionsTrio sectionId="home-jewellery-collections" />

      {/* ==========================================
          3. LATEST ARRIVALS (REUSABLE / FALLBACK CTA)
          ========================================== */}
      <LatestArrivalsSection />

      {/* ==========================================
          4. SHOP BY BUDGET (HIDDEN UNTIL VERIFIED)
          ========================================== */}
      <ShopByBudgetSection />

      {/* ==========================================
          5. SHOP BY OCCASION (CURATED STYLING)
          ========================================== */}
      <ShopByOccasionSection />

      {/* ==========================================
          6. STYLE WITH SUTAPA (VIDEO & STYLING)
          ========================================== */}
      <StyleWithSutapaSection />

      {/* ==========================================
          7. MEET SUTAPA
          ========================================== */}
      <section
        aria-labelledby="meet-sutapa-heading"
        className="py-6 md:py-9 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 p-4 sm:p-7 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center">
              <div className="md:col-span-4 flex justify-center md:justify-start">
                <div className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-full bg-white p-2 sm:p-2.5 rounded-2xl border border-[#C5A059]/45 shadow-sm">
                  <div className="aspect-square w-full overflow-hidden rounded-xl bg-white">
                    <img
                      src={FOUNDER_BOUTIQUE_PHOTO.imageUrl}
                      srcSet={getResponsiveSrcSetWith1200(
                        FOUNDER_BOUTIQUE_PHOTO.imageUrl
                      )}
                      sizes="(max-width: 639px) 280px, (max-width: 767px) 320px, 340px"
                      alt={t.ourInspiration.founderSection.imageAlt}
                      width={FOUNDER_BOUTIQUE_PHOTO.width}
                      height={FOUNDER_BOUTIQUE_PHOTO.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                  {homeCopy.meetSutapa.eyebrow}
                </p>
                <h2
                  id="meet-sutapa-heading"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
                >
                  {homeCopy.meetSutapa.heading}
                </h2>

                <div className="space-y-2 text-sm sm:text-base text-gray-700 leading-relaxed font-light pt-0.5">
                  {homeCopy.meetSutapa.bioParagraphs.map((paragraph, idx) => (
                    <p key={idx}>
                      {paragraph.includes('SUJOG')
                        ? paragraph.split(/(SUJOG)/g).map((part, partIdx) =>
                            part === 'SUJOG' ? (
                              <span
                                key={partIdx}
                                className="font-cinzel font-semibold text-[#0F2C27]"
                              >
                                SUJOG
                              </span>
                            ) : (
                              <React.Fragment key={partIdx}>{part}</React.Fragment>
                            )
                          )
                        : paragraph}
                    </p>
                  ))}
                </div>

                <div className="pt-0.5">
                  <Link
                    to={inspirationTarget.to}
                    className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors"
                  >
                    <span>
                      {homeCopy.meetSutapa.storyLinkLabel}
                      {inspirationTarget.isEnglishOnlyDestination
                        ? ` (${t.brand.englishNoteTag})`
                        : ''}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          8. WHY CHOOSE SUJOG (COMPACT PILLARS)
          ========================================== */}
      <WhyChooseSujogSection />

      {/* ==========================================
          9. VISIT OUR BOUTIQUE (LOCATION-LED UI)
          ========================================== */}
      <section
        aria-labelledby="visit-boutique-heading"
        className="py-6 md:py-9 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Editorial Two-Photo Showcase: Step Inside SUJOG */}
          <div className="bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/35 p-5 sm:p-7 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-5 space-y-3.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                  {homeCopy.visitBoutique.stepInsideEyebrow}
                </p>
                <h2
                  id="visit-boutique-heading"
                  className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] leading-tight text-balance"
                >
                  {homeCopy.visitBoutique.stepInsideHeadingPrefix
                    ? `${homeCopy.visitBoutique.stepInsideHeadingPrefix} `
                    : ''}
                  <span className="font-cinzel">SUJOG</span>
                  {homeCopy.visitBoutique.stepInsideHeadingSuffix
                    ? ` ${homeCopy.visitBoutique.stepInsideHeadingSuffix}`
                    : ''}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                  {homeCopy.visitBoutique.stepInsideBody}
                </p>
                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <Link
                    to={visitUsTarget.to}
                    onClick={() =>
                      trackConversionEvent('visit_store_click', {
                        page_path: location.pathname,
                        button_placement: 'boutique_location',
                        link_destination: 'visit_store',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-5 py-2.5 rounded-md text-sm font-semibold border border-[#C5A059]/55 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
                  >
                    <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{homeCopy.visitBoutique.visitOurBoutiqueBtn}</span>
                  </Link>

                  <WhatsAppButton
                    label={homeCopy.visitBoutique.enquireWhatsAppBtn}
                    ariaLabel={`${homeCopy.visitBoutique.enquireWhatsAppBtn} — SUJOG Boutique`}
                    message={whatsappMessages.visitStore}
                    enquiryType="directions_assistance"
                    buttonPlacement="boutique_location"
                    variant="primary"
                    className="px-5 py-2.5 text-sm whitespace-nowrap"
                    iconClassName="w-4 h-4 shrink-0"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {[
                  {
                    asset: BOUTIQUE_HOMEPAGE_PHOTOS[0],
                    alt: homeCopy.visitBoutique.wallSignAlt,
                    caption: homeCopy.visitBoutique.wallSignCaption,
                  },
                  {
                    asset: BOUTIQUE_HOMEPAGE_PHOTOS[1],
                    alt: homeCopy.visitBoutique.sareeShowcaseAlt,
                    caption: homeCopy.visitBoutique.sareeShowcaseCaption,
                  },
                ].map(({ asset, alt, caption }) => (
                  <figure
                    key={asset.id}
                    className="bg-white rounded-xl border border-[#C5A059]/35 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="aspect-square w-full bg-[#FAF7F2] p-1.5 sm:p-2 overflow-hidden">
                      <img
                        src={asset.imageUrl}
                        srcSet={getResponsiveSrcSetWith1200(asset.imageUrl)}
                        sizes="(max-width: 639px) 88vw, (max-width: 1023px) 44vw, 310px"
                        alt={alt}
                        width={asset.width}
                        height={asset.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center rounded-lg"
                      />
                    </div>
                    <figcaption className="px-3 py-2 text-[11px] sm:text-xs font-medium text-[#0F2C27] border-t border-[#C5A059]/20 bg-white">
                      {caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-4 sm:p-7 space-y-3.5 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-white rounded-lg border border-[#C5A059]/30 p-3 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2C27] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                    <span>{common.addressLabel}</span>
                  </p>
                  <address className="not-italic text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {homeCopy.visitBoutique.addressLines[0]}
                    <br />
                    {homeCopy.visitBoutique.addressLines[1]}
                    <br />
                    {homeCopy.visitBoutique.addressLines[2]}
                  </address>
                </div>

                <div className="bg-white rounded-lg border border-[#C5A059]/30 p-3 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2C27] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                    <span>{common.hoursLabel}</span>
                  </p>
                  <div className="text-xs sm:text-sm text-gray-700 leading-relaxed tabular-nums space-y-0.5">
                    <p className="font-medium text-[#0F2C27]">
                      {homeCopy.visitBoutique.daysText}
                    </p>
                    <p>{homeCopy.visitBoutique.hoursText}</p>
                    <p className="text-gray-600 pt-0.5">
                      {homeCopy.visitBoutique.closedText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-0.5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={getResolvedGoogleMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('directions_click', {
                      page_path: location.pathname,
                      button_placement: 'boutique_location',
                      link_destination: 'maps',
                    })
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-5 py-2.5 rounded-md text-sm font-semibold border border-[#C5A059]/50 transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{common.directionsBtn}</span>
                </a>

                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  aria-label={`${common.callUsBtn} (${siteConfig.phone})`}
                  onClick={() =>
                    trackConversionEvent('phone_click', {
                      page_path: location.pathname,
                      button_placement: 'boutique_location',
                      link_destination: 'telephone',
                    })
                  }
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 py-2.5 rounded-md text-sm font-semibold border border-[#C5A059]/45 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                  <span>{common.callUsBtn}</span>
                </a>

                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: location.pathname,
                      button_placement: 'boutique_location',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 py-2 px-1 transition-colors"
                >
                  <span>{homeCopy.visitBoutique.fullStorePageLink}</span>
                  <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Neighbourhood Landmark & Pre-Visit Appointment Panel */}
            <div className="lg:col-span-5 bg-[#0F2C27] text-white p-4 sm:p-7 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[#C5A059]/30">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                  {homeCopy.visitBoutique.landmarkEyebrow}
                </p>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-white leading-snug">
                  {homeCopy.visitBoutique.landmarkHeading}
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-light">
                  {homeCopy.visitBoutique.landmarkBody}
                </p>
              </div>

              <div className="space-y-2 border-t border-[#C5A059]/25 pt-3 text-xs text-gray-200">
                <div className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{homeCopy.visitBoutique.bullet1}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Store className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{homeCopy.visitBoutique.bullet2}</span>
                </div>
              </div>

              <BoutiqueAppointmentAction
                label={t.chrome.appointment.planVisitLabel}
                variant="dark"
                buttonPlacement="appointment_card"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          10. OUR STORY AND INSPIRATION
          ========================================== */}
      <BrandStorySection />

      {/* ==========================================
          11. CUSTOMER REVIEWS (HIDDEN UNTIL VERIFIED)
          ========================================== */}
      <CustomerReviewsSection />

      {/* ==========================================
          12. FINAL WHATSAPP CTA SECTION
          ========================================== */}
      <section
        aria-labelledby="homepage-final-cta-heading"
        className="py-7 md:py-10 bg-[#0F2C27] text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3.5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            {homeCopy.finalCta.eyebrowPrefix
              ? `${homeCopy.finalCta.eyebrowPrefix} `
              : ''}
            <span className="font-cinzel">SUJOG</span>{' '}
            {homeCopy.finalCta.eyebrowSuffix}
          </p>

          <h2
            id="homepage-final-cta-heading"
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white text-balance"
          >
            {homeCopy.finalCta.heading}
          </h2>

          <p className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            {homeCopy.finalCta.subtitle}
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <WhatsAppButton
              label={homeCopy.finalCta.whatsappBtn}
              ariaLabel={`${homeCopy.finalCta.whatsappBtn} (WhatsApp)`}
              message={whatsappMessages.homepageFinalCta}
              enquiryType="shopping_assistance"
              buttonPlacement="homepage_final_cta"
              variant="primary"
              className="w-full sm:w-auto px-8 py-3 text-sm sm:text-base border-[#C5A059]/60 whitespace-nowrap"
              iconClassName="w-5 h-5 shrink-0"
            />

            <Link
              to={contactUsTarget.to}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-transparent hover:bg-white/10 text-white px-7 py-3 rounded-md text-sm sm:text-base font-semibold border border-white/40 transition-colors whitespace-nowrap"
            >
              <Send className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>{homeCopy.finalCta.contactFormBtn}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
