import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  ExternalLink,
  Copy,
  Check,
  ChevronRight,
  ChevronDown,
  Compass,
  Sparkles,
  HeartHandshake,
  Store,
} from 'lucide-react';
import {
  getFormattedCopyAddress,
  getResolvedGoogleBusinessProfileUrl,
  getResolvedGoogleMapsDirectionsUrl,
  hasVerifiedGoogleMapsEmbed,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BoutiqueAppointmentAction } from '../components/BoutiqueAppointmentAction';
import { GoogleReviewCta } from '../components/GoogleReviewCta';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ShippingInfoCard } from '../components/ShippingInfoCard';
import { getRouteSEO } from '../seo/seoConfig';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import {
  getResponsiveSrcSet,
  getResponsiveSrcSetWith1200,
} from '../utils/responsiveImages';
import { BOUTIQUE_STREET_SIGN_PHOTO } from '../data/boutiqueAssets';
import { BoutiqueGallery } from '../components/BoutiqueGallery';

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

export const VisitUs: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const visitCopy = t.visitUs;
  const common = t.chrome.common;
  const whatsappMessages = getLocalizedWhatsAppMessages(language);

  const [addressCopied, setAddressCopied] = useState(false);
  const [copyFallbackNotice, setCopyFallbackNotice] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const routeSeo = getRouteSEO(location.pathname) || getRouteSEO('/visit-us');
  const bengaliSareesTarget = localizeHref('/bengali-sarees');
  const cottonKurtisTarget = localizeHref('/cotton-kurtis');
  const collectionsTarget = localizeHref('/collections');
  const delhiNcrGuideTarget = localizeHref('/delhi-ncr-shopping-delivery');
  const contactUsTarget = localizeHref('/contact-us');

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const resolvedDirectionsUrl = getResolvedGoogleMapsDirectionsUrl();
  const resolvedBusinessProfileUrl = getResolvedGoogleBusinessProfileUrl();
  const verifiedEmbedAvailable = hasVerifiedGoogleMapsEmbed();

  const verifiedBoutiquePhotos = siteConfig.boutiquePhotos
    ? Object.entries(siteConfig.boutiquePhotos).filter(
        ([, slot]) => Boolean(slot?.url && slot.url.trim())
      )
    : [];

  const handleCopyAddress = async () => {
    const formattedAddress = getFormattedCopyAddress();
    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(formattedAddress);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = formattedAddress;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        textArea.style.pointerEvents = 'none';
        document.body.appendChild(textArea);
        textArea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        copied = false;
      }
    }

    trackConversionEvent('copy_address_click', {
      page_path: location.pathname,
      button_placement: 'address_card',
      link_destination: 'copy_address',
    });

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    if (copied) {
      setCopyFallbackNotice(false);
      setAddressCopied(true);
    } else {
      setAddressCopied(false);
      setCopyFallbackNotice(true);
    }

    copyTimerRef.current = window.setTimeout(() => {
      setAddressCopied(false);
      setCopyFallbackNotice(false);
    }, 3500);
  };

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* ==========================================
          1. BOUTIQUE INTRODUCTION HERO
          ========================================== */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-10 md:py-16 border-b border-[#C5A059]/25">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Breadcrumbs
            items={routeSeo?.breadcrumbs || []}
            className="mb-4"
          />

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] mb-2">
            {visitCopy.hero.eyebrow}
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2C27] tracking-tight text-balance">
            {visitCopy.hero.h1Prefix ? `${visitCopy.hero.h1Prefix} ` : ''}
            <span className="font-cinzel">SUJOG</span>{' '}
            {visitCopy.hero.h1Suffix}
          </h1>

          <p className="mt-3.5 text-base sm:text-lg text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
            {visitCopy.hero.subtitle}
          </p>

          <AlpanaDivider variant="ornate" />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={resolvedDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('directions_click', {
                  page_path: location.pathname,
                  button_placement: 'visit_page',
                  link_destination: 'maps',
                })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-6 py-3 rounded-md text-sm font-semibold border border-[#C5A059]/55 shadow-sm transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{visitCopy.hero.directionsBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <WhatsAppButton
              label={visitCopy.hero.whatsappDirectionsBtn}
              ariaLabel={`${visitCopy.hero.whatsappDirectionsBtn} — SUJOG Boutique`}
              message={whatsappMessages.directionsAssistance}
              enquiryType="directions_assistance"
              buttonPlacement="visit_page"
              variant="primary"
              className="w-full sm:w-auto px-6 py-3 text-sm whitespace-nowrap"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          2, 3 & 4. ADDRESS CARD, HOURS & DIRECTIONS READINESS
          ========================================== */}
      <section
        aria-labelledby="boutique-address-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Address, Hours & Direct Actions Card */}
            <div className="lg:col-span-6 bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/40 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                    {visitCopy.details.addressEyebrow}
                  </p>
                  <h2
                    id="boutique-address-heading"
                    className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] mt-1"
                  >
                    <span className="font-cinzel">{siteConfig.brandName}</span>{' '}
                    {visitCopy.details.addressHeadingSuffix}
                  </h2>
                </div>

                {/* Structured Clear Address Box */}
                <div className="bg-white rounded-xl border border-[#C5A059]/30 p-5 space-y-4">
                  <address className="not-italic text-sm sm:text-base text-gray-800 leading-relaxed space-y-0.5">
                    <p className="font-bold text-[#0F2C27] text-base sm:text-lg">
                      <span className="font-cinzel">{siteConfig.brandName}</span>{' '}
                      {t.home.hero.eyebrowSuffix}
                    </p>
                    <p className="font-semibold text-[#6B1224]">
                      {visitCopy.details.addressLines.street}
                    </p>
                    <p>{visitCopy.details.addressLines.colony}</p>
                    <p className="font-medium text-[#0F2C27]">
                      {visitCopy.details.addressLines.landmark}
                    </p>
                    <p>{visitCopy.details.addressLines.locality}</p>
                    <p className="text-gray-700">
                      {visitCopy.details.addressLines.cityPinCountry}
                    </p>
                  </address>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-[#C5A059]/55 bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {addressCopied ? (
                        <Check className="w-4 h-4 text-[#117A3E] shrink-0" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {addressCopied
                          ? visitCopy.details.copiedAddressBtn
                          : visitCopy.details.copyAddressBtn}
                      </span>
                    </button>

                    <a
                      href={resolvedDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('directions_click', {
                          page_path: location.pathname,
                          button_placement: 'address_card',
                          link_destination: 'maps',
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] text-xs sm:text-sm font-semibold border border-[#C5A059]/50 transition-colors whitespace-nowrap"
                    >
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{visitCopy.details.directionsBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  {resolvedBusinessProfileUrl && (
                    <div>
                      <a
                        href={resolvedBusinessProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackConversionEvent('google_maps_profile_click', {
                            page_path: location.pathname,
                            button_placement: 'address_card',
                            link_destination: 'google_maps_profile',
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#6B1224] underline decoration-[#C5A059] underline-offset-4 py-1 transition-colors"
                      >
                        <span>
                          {visitCopy.details.viewOnGooglePrefix}{' '}
                          <span className="font-cinzel">{siteConfig.brandName}</span>{' '}
                          {visitCopy.details.viewOnGoogleSuffix}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  {/* Accessible confirmation region */}
                  <div
                    role="status"
                    aria-live="polite"
                    className="min-h-[1.25rem] text-xs font-medium"
                  >
                    {addressCopied && (
                      <span className="text-[#117A3E]">
                        {visitCopy.details.copyConfirmMessage}
                      </span>
                    )}
                    {copyFallbackNotice && (
                      <span className="text-gray-700">
                        {visitCopy.details.copyFallbackNote}
                      </span>
                    )}
                  </div>
                </div>

                {/* Opening Hours Card */}
                <div
                  aria-labelledby="boutique-hours-heading"
                  className="bg-white rounded-xl border border-[#C5A059]/30 p-5 space-y-2.5"
                >
                  <h3
                    id="boutique-hours-heading"
                    className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F2C27] flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                    <span>{visitCopy.details.hoursCardTitle}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm tabular-nums">
                    <div>
                      <p className="font-semibold text-[#0F2C27]">
                        {visitCopy.details.daysValue}
                      </p>
                      <p className="text-gray-700">{visitCopy.details.morningTime}</p>
                      <p className="text-gray-700">{visitCopy.details.eveningTime}</p>
                    </div>
                    <div className="sm:border-l sm:border-[#C5A059]/25 sm:pl-4 flex flex-col justify-center">
                      <p className="font-semibold text-[#6B1224]">
                        {visitCopy.details.closedNote}
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {visitCopy.details.walkInNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Telephone & WhatsApp Assistance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  aria-label={`${visitCopy.details.callBoutiqueBtn} (${siteConfig.phone})`}
                  onClick={() =>
                    trackConversionEvent('phone_click', {
                      page_path: location.pathname,
                      button_placement: 'address_card',
                      link_destination: 'telephone',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/50 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors xl:whitespace-nowrap text-center leading-tight"
                >
                  <Phone className="w-4 h-4 text-[#6B1224] shrink-0" aria-hidden="true" />
                  <span>{visitCopy.details.callBoutiqueBtn}</span>
                </a>

                <a
                  href={buildWhatsAppUrl({
                    language,
                    enquiryType: 'directions_assistance',
                    buttonPlacement: 'address_card',
                    customMessage: whatsappMessages.directionsAssistance,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${visitCopy.details.whatsappAssistBtn} (${siteConfig.whatsapp})`}
                  onClick={() =>
                    trackConversionEvent('whatsapp_click', {
                      page_path: location.pathname,
                      button_placement: 'address_card',
                      enquiry_type: 'directions_assistance',
                      link_destination: 'whatsapp',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#117A3E] hover:bg-[#0e6433] text-white px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors xl:whitespace-nowrap text-center leading-tight"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{visitCopy.details.whatsappAssistBtn}</span>
                </a>
              </div>
            </div>

            {/* Map Panel (Only embeds iframe when exact verified Place ID + embed exist; otherwise clean address-led Directions guide) */}
            <div className="lg:col-span-6 flex flex-col">
              {verifiedEmbedAvailable ? (
                <div className="bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#C5A059]/40 shadow-xs h-full min-h-[420px] flex flex-col">
                  <div className="bg-[#0F2C27] text-white px-5 py-3 text-xs font-medium flex items-center justify-between gap-3">
                    <span>
                      <span className="font-cinzel">SUJOG</span>{' '}
                      {visitCopy.details.verifiedMapPrefix}
                    </span>
                    <a
                      href={resolvedDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('directions_click', {
                          page_path: location.pathname,
                          button_placement: 'visit_page',
                          link_destination: 'maps',
                        })
                      }
                      className="text-[#C5A059] hover:underline inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0"
                    >
                      <span>{visitCopy.details.openInMapsShort}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <iframe
                    title="SUJOG Boutique Location Map"
                    src={siteConfig.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full flex-1 min-h-[360px]"
                  />
                </div>
              ) : (
                <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 shadow-sm h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1.5 border-b border-[#C5A059]/25 pb-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                        {visitCopy.details.landmarkEyebrow}
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                        {visitCopy.details.landmarkHeadingPrefix
                          ? `${visitCopy.details.landmarkHeadingPrefix} `
                          : ''}
                        <span className="font-cinzel text-[#C5A059]">SUJOG</span>{' '}
                        {visitCopy.details.landmarkHeadingMid}
                      </h2>
                      <p className="text-sm text-gray-200 leading-relaxed font-light">
                        {visitCopy.details.landmarkBody}
                      </p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="bg-white/5 border border-[#C5A059]/25 rounded-xl p-4 flex items-start gap-3">
                        <Compass className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1">
                          <p className="font-serif text-base font-bold text-white">
                            {visitCopy.details.landmarkCards[0].title}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                            {visitCopy.details.landmarkCards[0].description}
                          </p>
                        </div>
                      </div>

                      <div className="bg-white/5 border border-[#C5A059]/25 rounded-xl p-4 flex items-start gap-3">
                        <HeartHandshake className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1">
                          <p className="font-serif text-base font-bold text-white">
                            {visitCopy.details.landmarkCards[1].title}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                            {visitCopy.details.landmarkCards[1].description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <a
                      href={resolvedDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('directions_click', {
                          page_path: location.pathname,
                          button_placement: 'visit_page',
                          link_destination: 'maps',
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] px-5 py-3 rounded-md text-sm font-bold transition-colors"
                    >
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{visitCopy.details.openMapsCardBtn}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <WhatsAppButton
                      label={visitCopy.hero.whatsappDirectionsBtn}
                      ariaLabel={`${visitCopy.hero.whatsappDirectionsBtn} — SUJOG Boutique`}
                      message={whatsappMessages.directionsAssistance}
                      enquiryType="directions_assistance"
                      buttonPlacement="visit_page"
                      variant="primary"
                      className="w-full px-5 py-3 text-sm border-[#C5A059]/50"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Street Sign Landmark Photograph beside Directions & Map */}
          <div className="mt-7 bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/40 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="w-full max-w-[280px] aspect-square rounded-xl overflow-hidden border border-[#C5A059]/45 bg-white p-1.5 shadow-xs">
                <img
                  src={BOUTIQUE_STREET_SIGN_PHOTO.imageUrl}
                  srcSet={getResponsiveSrcSetWith1200(
                    BOUTIQUE_STREET_SIGN_PHOTO.imageUrl
                  )}
                  sizes="(max-width: 767px) 84vw, 268px"
                  alt={visitCopy.streetSign.alt}
                  width={BOUTIQUE_STREET_SIGN_PHOTO.width}
                  height={BOUTIQUE_STREET_SIGN_PHOTO.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center rounded-lg"
                />
              </div>
            </div>
            <div className="md:col-span-8 space-y-2 text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {visitCopy.streetSign.eyebrow}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]">
                {visitCopy.streetSign.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light max-w-2xl">
                {renderWithSujogCinzel(visitCopy.streetSign.caption)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          4B. BOUTIQUE PHOTO GALLERY ("A GLIMPSE INSIDE OUR BOUTIQUE")
          ========================================== */}
      <BoutiqueGallery copy={visitCopy.gallery} />

      {/* ==========================================
          5. REQUEST AN APPOINTMENT & PRE-VISIT ENQUIRY
          ========================================== */}
      <section
        aria-labelledby="appointment-previsit-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {visitCopy.preVisit.eyebrow}
            </p>
            <h2
              id="appointment-previsit-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {visitCopy.preVisit.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {visitCopy.preVisit.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <BoutiqueAppointmentAction
              variant="card"
              buttonPlacement="appointment_card"
              className="bg-white h-full flex flex-col justify-between"
            />

            <div className="rounded-xl border border-[#C5A059]/40 bg-white p-4 sm:p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{visitCopy.preVisit.cardEyebrow}</span>
                </p>
                <p className="font-serif text-base sm:text-lg font-bold text-[#0F2C27]">
                  {visitCopy.preVisit.cardTitle}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {visitCopy.preVisit.cardBody}
                </p>
              </div>

              <div className="space-y-2">
                <WhatsAppButton
                  label={visitCopy.preVisit.cardBtn}
                  ariaLabel={`${visitCopy.preVisit.cardBtn} — SUJOG Boutique`}
                  message={whatsappMessages.preVisitCollection}
                  enquiryType="pre_visit_collection"
                  buttonPlacement="pre_visit_strip"
                  variant="primary"
                  className="w-full px-4 py-3 text-sm whitespace-nowrap"
                />
                <p className="text-[11px] text-gray-600 leading-snug">
                  {visitCopy.preVisit.cardNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          6. WHAT YOU CAN EXPLORE AT SUJOG (+ OPTIONAL VERIFIED PHOTO GALLERY)
          ========================================== */}
      <section
        aria-labelledby="explore-at-sujog-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {visitCopy.explore.eyebrow}
            </p>
            <h2
              id="explore-at-sujog-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {visitCopy.explore.headingPrefix
                ? `${visitCopy.explore.headingPrefix} `
                : ''}
              <span className="font-cinzel">SUJOG</span>
              {visitCopy.explore.headingSuffix
                ? ` ${visitCopy.explore.headingSuffix}`
                : ''}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {visitCopy.explore.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visitCopy.explore.cards.map((card) => {
              const target = localizeHref(card.href);
              return (
                <Link
                  key={card.href}
                  to={target.to}
                  className="group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/55 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                      {card.tag}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27]">
                    <span>{card.ctaLabel}</span>
                    <ChevronRight
                      className="w-4 h-4 text-[#85621E] group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Supporting links to specialist category pages */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm">
            <span className="text-gray-600 font-medium">
              {visitCopy.explore.alsoExploreLabel}
            </span>
            <Link
              to={bengaliSareesTarget.to}
              className="inline-flex items-center gap-1 font-semibold text-[#6B1224] hover:text-[#0F2C27] underline decoration-[#C5A059] underline-offset-4 transition-colors"
            >
              <span>{visitCopy.explore.alsoExploreBengali}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <span aria-hidden="true" className="text-[#85621E]">·</span>
            <Link
              to={cottonKurtisTarget.to}
              className="inline-flex items-center gap-1 font-semibold text-[#6B1224] hover:text-[#0F2C27] underline decoration-[#C5A059] underline-offset-4 transition-colors"
            >
              <span>{visitCopy.explore.alsoExploreCotton}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <span aria-hidden="true" className="text-[#85621E]">·</span>
            <Link
              to={collectionsTarget.to}
              className="inline-flex items-center gap-1 font-semibold text-[#6B1224] hover:text-[#0F2C27] underline decoration-[#C5A059] underline-offset-4 transition-colors"
            >
              <span>{visitCopy.explore.alsoExploreFull}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Verified Boutique Photos Gallery (Remains hidden until real boutique photography is configured) */}
          {verifiedBoutiquePhotos.length > 0 && (
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {verifiedBoutiquePhotos.map(([slotKey, slot]) => {
                if (!slot?.url) return null;
                return (
                  <figure
                    key={slotKey}
                    className="rounded-xl overflow-hidden border border-[#C5A059]/35 bg-[#FAF7F2]"
                  >
                    <div className="aspect-4/3 overflow-hidden">
                      <img
                        src={slot.url}
                        srcSet={getResponsiveSrcSet(slot.url)}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                        alt={slot.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="px-4 py-2.5 text-xs font-semibold text-[#0F2C27]">
                      {slot.label}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          7. VISITING SUJOG FROM NEARBY NEIGHBOURHOODS
          ========================================== */}
      <section
        aria-labelledby="nearby-neighbourhoods-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#C5A059]/40 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {visitCopy.nearby.eyebrow}
              </p>
              <h2
                id="nearby-neighbourhoods-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {visitCopy.nearby.headingPrefix
                  ? `${visitCopy.nearby.headingPrefix} `
                  : ''}
                <span className="font-cinzel">SUJOG</span>{' '}
                {visitCopy.nearby.headingSuffix}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {visitCopy.nearby.body}
              </p>
              <div className="pt-1">
                <Link
                  to={delhiNcrGuideTarget.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2C27] hover:text-[#6B1224] underline decoration-[#C5A059] underline-offset-4 transition-colors"
                >
                  <span>{t.shippingInfo.guideLink}</span>
                  <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <WhatsAppButton
                label={visitCopy.nearby.whatsappDirectionsBtn}
                ariaLabel={`${visitCopy.nearby.whatsappDirectionsBtn} — SUJOG Boutique`}
                message={whatsappMessages.directionsAssistance}
                enquiryType="directions_assistance"
                buttonPlacement="visit_page"
                variant="primary"
                className="px-6 py-3 text-sm whitespace-nowrap"
              />
              <a
                href={resolvedDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('directions_click', {
                    page_path: location.pathname,
                    button_placement: 'visit_page',
                    link_destination: 'maps',
                  })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/50 px-6 py-3 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                <span>{common.directionsBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10 bg-white border-b border-[#C5A059]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ShippingInfoCard />
        </div>
      </section>

      {/* ==========================================
          8. LOCATION-SPECIFIC FREQUENTLY ASKED QUESTIONS
          ========================================== */}
      <section
        aria-labelledby="visit-faq-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {visitCopy.faqs.eyebrow}
            </p>
            <h2
              id="visit-faq-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {visitCopy.faqs.headingPrefix
                ? `${visitCopy.faqs.headingPrefix} `
                : ''}
              <span className="font-cinzel">SUJOG</span>
              {visitCopy.faqs.headingSuffix ? ` ${visitCopy.faqs.headingSuffix}` : ''}
            </h2>
            <AlpanaDivider variant="simple" />
          </div>

          <div className="space-y-3">
            {visitCopy.faqs.items.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35"
              >
                <summary className="list-none [&::-webkit-details-marker]:hidden min-h-[44px] px-5 py-4 flex items-center justify-between gap-3 cursor-pointer font-serif text-base sm:text-lg font-bold text-[#0F2C27] hover:bg-[#F5EFE6] rounded-xl transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]">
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
        </div>
      </section>

      {/* ==========================================
          9. DIRECT WHATSAPP, TELEPHONE ASSISTANCE & OPTIONAL GOOGLE REVIEW CTA
          ========================================== */}
      <section
        aria-labelledby="visit-direct-assistance-heading"
        className="py-10 md:py-14 bg-[#FAF7F2]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-[#0F2C27] text-white rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] flex items-center gap-1.5">
                <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{visitCopy.bottomAssist.eyebrow}</span>
              </p>
              <h2
                id="visit-direct-assistance-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-white"
              >
                {visitCopy.bottomAssist.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-200 font-light leading-relaxed">
                {visitCopy.bottomAssist.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <WhatsAppButton
                label={visitCopy.bottomAssist.whatsappBtn}
                ariaLabel={`${visitCopy.bottomAssist.whatsappBtn} (${siteConfig.whatsapp})`}
                message={whatsappMessages.directionsAssistance}
                enquiryType="directions_assistance"
                buttonPlacement="visit_page"
                variant="primary"
                className="w-full px-5 py-3 text-sm"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  aria-label={`${visitCopy.bottomAssist.callBtn} (${siteConfig.phone})`}
                  onClick={() =>
                    trackConversionEvent('phone_click', {
                      page_path: location.pathname,
                      button_placement: 'visit_page',
                      link_destination: 'telephone',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <span>{visitCopy.bottomAssist.callBtn}</span>
                </a>

                <Link
                  to={contactUsTarget.to}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-white/10 hover:bg-white/15 text-white border border-white/25 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{visitCopy.bottomAssist.contactFormBtn}</span>
                  <ChevronRight className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <GoogleReviewCta buttonPlacement="google_review_card" />
        </div>
      </section>
    </div>
  );
};
