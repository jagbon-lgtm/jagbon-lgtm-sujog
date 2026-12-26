import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Store,
} from 'lucide-react';
import { getResolvedGoogleMapsDirectionsUrl, siteConfig } from '../config';
import { useLanguage } from '../i18n';
import { getRouteSEO } from '../seo/seoConfig';
import { trackConversionEvent } from '../utils/conversionEvents';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { BoutiqueAppointmentAction } from '../components/BoutiqueAppointmentAction';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShippingInfoCard } from '../components/ShippingInfoCard';
import { WhatsAppButton } from '../components/WhatsAppButton';

function renderWithSujogCinzel(
  text: string,
  extraClassName = ''
): React.ReactNode {
  if (!text.includes('SUJOG')) return text;
  const parts = text.split(/\b(SUJOG)\b/);
  return parts.map((part, idx) =>
    part === 'SUJOG' ? (
      <span key={idx} className={`font-cinzel ${extraClassName}`.trim()}>
        SUJOG
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const DelhiNcrShoppingDelivery: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const copy = t.delhiNcrGuide;
  const common = t.chrome.common;
  const messages = getLocalizedWhatsAppMessages(language);

  const routeSeo =
    getRouteSEO(location.pathname) ||
    getRouteSEO('/delhi-ncr-shopping-delivery');
  const resolvedDirectionsUrl = getResolvedGoogleMapsDirectionsUrl();
  const visitUsTarget = localizeHref('/visit-us');
  const contactUsTarget = localizeHref('/contact-us');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D3748]">
      {/* ==========================================
          HERO HEADER
          ========================================== */}
      <section className="relative bg-[#0F2C27] text-[#FAF7F2] border-b-4 border-[#C5A059] py-12 md:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.14),transparent_55%)] pointer-events-none"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          {routeSeo && routeSeo.breadcrumbs.length >= 2 && (
            <Breadcrumbs items={routeSeo.breadcrumbs} variant="dark" />
          )}

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
            {renderWithSujogCinzel(copy.eyebrow)}
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl mx-auto">
            {renderWithSujogCinzel(copy.h1)}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-gray-200 leading-relaxed max-w-3xl mx-auto">
            {renderWithSujogCinzel(copy.subtitle)}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <WhatsAppButton
              label={copy.digitalShowroom.primaryCta}
              ariaLabel={`${copy.digitalShowroom.primaryCta} — SUJOG Boutique`}
              message={messages.delhiNcrShopping}
              enquiryType="delhi_ncr_shopping"
              buttonPlacement="delhi_ncr_guide"
              variant="primary"
              className="w-full sm:w-auto px-6 py-3 text-sm"
            />
            <Link
              to={visitUsTarget.to}
              onClick={() =>
                trackConversionEvent('visit_store_click', {
                  page_path: location.pathname,
                  button_placement: 'delhi_ncr_guide',
                  link_destination: 'visit_store',
                })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-white/10 hover:bg-white/15 text-white border border-[#C5A059]/60 text-sm font-semibold transition-colors"
            >
              <Store className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
              <span>{copy.digitalShowroom.visitCta}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION A: SHOP WITH SUJOG FROM ANYWHERE IN DELHI-NCR
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-showroom-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.digitalShowroom.eyebrow)}
            </p>
            <h2
              id="delhi-ncr-showroom-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.digitalShowroom.heading)}
            </h2>
          </div>

          <AlpanaDivider variant="subtle" />

          <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl mx-auto">
            {copy.digitalShowroom.paragraphs.map((paragraph, index) => (
              <p key={index}>{renderWithSujogCinzel(paragraph)}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION B: EXPLORE OUR COLLECTIONS (9 CRAWLABLE LINKS)
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-collections-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.collections.eyebrow)}
            </p>
            <h2
              id="delhi-ncr-collections-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.collections.heading)}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {renderWithSujogCinzel(copy.collections.subtitle)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {copy.collections.items.map((item) => {
              const target = localizeHref(item.href);
              return (
                <Link
                  key={item.href}
                  to={target.to}
                  className="group bg-white rounded-xl border border-[#C5A059]/35 hover:border-[#85621E] p-5 flex flex-col justify-between gap-3 transition-colors shadow-2xs"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] group-hover:text-[#6B1224] transition-colors">
                      {renderWithSujogCinzel(item.label)}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      {renderWithSujogCinzel(item.description)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#85621E] group-hover:text-[#0F2C27] transition-colors">
                    <span>{renderWithSujogCinzel(item.label)}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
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
          SECTION C: VISIT OUR BOUTIQUE (IN-STORE CATCHMENT)
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-visit-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/45 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {renderWithSujogCinzel(copy.visitBoutique.eyebrow)}
              </p>
              <h2
                id="delhi-ncr-visit-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {renderWithSujogCinzel(copy.visitBoutique.heading)}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {renderWithSujogCinzel(copy.visitBoutique.body)}
              </p>
              <p className="text-xs sm:text-sm text-[#0F2C27] font-medium leading-relaxed border-l-2 border-[#C5A059] pl-3.5 py-0.5">
                {renderWithSujogCinzel(copy.visitBoutique.catchmentNote)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white rounded-xl border border-[#C5A059]/30 p-4 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#85621E] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.visitBoutique.addressLabel}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[#0F2C27] font-medium leading-relaxed">
                    {siteConfig.address.fullText}
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#C5A059]/30 p-4 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#85621E] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.visitBoutique.hoursLabel}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[#0F2C27] font-semibold">
                    {copy.visitBoutique.hoursDays}
                  </p>
                  <p className="text-xs text-gray-700 tabular-nums">
                    {copy.visitBoutique.hoursMorning}
                  </p>
                  <p className="text-xs text-gray-700 tabular-nums">
                    {copy.visitBoutique.hoursEvening}
                  </p>
                  <p className="text-xs font-medium text-[#6B1224]">
                    {copy.visitBoutique.closedNote}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={resolvedDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('directions_click', {
                      page_path: location.pathname,
                      button_placement: 'delhi_ncr_guide',
                      link_destination: 'maps',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-sm font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.visitBoutique.directionsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  to={visitUsTarget.to}
                  onClick={() =>
                    trackConversionEvent('visit_store_click', {
                      page_path: location.pathname,
                      button_placement: 'delhi_ncr_guide',
                      link_destination: 'visit_store',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 text-sm font-semibold transition-colors"
                >
                  <Store className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                  <span>{copy.visitBoutique.visitPageBtn}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <BoutiqueAppointmentAction
                variant="card"
                label={copy.visitBoutique.whatsappBtn}
                buttonPlacement="delhi_ncr_guide"
              />
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                onClick={() =>
                  trackConversionEvent('phone_click', {
                    page_path: location.pathname,
                    button_placement: 'delhi_ncr_guide',
                    link_destination: 'telephone',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/50 text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
                <span>
                  {common.callUsBtn}: {siteConfig.phone}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION D: SHOP REMOTELY ACROSS DELHI-NCR
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-remote-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.remoteMarkets.eyebrow)}
            </p>
            <h2
              id="delhi-ncr-remote-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.remoteMarkets.heading)}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {renderWithSujogCinzel(copy.remoteMarkets.intro)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.remoteMarkets.groups.map((group) => (
              <div
                key={group.title}
                className="bg-white rounded-xl border border-[#C5A059]/35 p-5 sm:p-6 space-y-2"
              >
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]">
                  {renderWithSujogCinzel(group.title)}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {renderWithSujogCinzel(group.description)}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-[#0F2C27] bg-white rounded-xl border border-[#C5A059]/40 px-4 py-3 text-center max-w-3xl mx-auto leading-relaxed">
            {renderWithSujogCinzel(copy.remoteMarkets.disclaimer)}
          </p>

          <div className="flex justify-center">
            <WhatsAppButton
              label={copy.remoteMarkets.whatsappBtn}
              ariaLabel={`${copy.remoteMarkets.whatsappBtn} — SUJOG Boutique`}
              message={messages.delhiNcrShopping}
              enquiryType="delhi_ncr_shopping"
              buttonPlacement="delhi_ncr_guide"
              variant="primary"
              className="px-6 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION E: HOW WHATSAPP-ASSISTED SHOPPING WORKS
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-steps-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.howItWorks.eyebrow)}
            </p>
            <h2
              id="delhi-ncr-steps-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.howItWorks.heading)}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {renderWithSujogCinzel(copy.howItWorks.subtitle)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {copy.howItWorks.steps.map((step) => (
              <div
                key={step.number}
                className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 p-5 space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0F2C27] text-[#C5A059] font-serif text-base font-bold">
                  {step.number}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                  {renderWithSujogCinzel(step.title)}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {renderWithSujogCinzel(step.description)}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-gray-600 text-center max-w-3xl mx-auto leading-relaxed flex items-center justify-center gap-2">
            <MessageCircle
              className="w-4 h-4 text-[#85621E] shrink-0"
              aria-hidden="true"
            />
            <span>{renderWithSujogCinzel(copy.howItWorks.note)}</span>
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION F: SHIPPING INFORMATION
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-shipping-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.shippingSection.eyebrow)}
            </p>
            <h2
              id="delhi-ncr-shipping-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.shippingSection.heading)}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {renderWithSujogCinzel(copy.shippingSection.subtitle)}
            </p>
          </div>

          <ShippingInfoCard hideGuideLink />
        </div>
      </section>

      {/* ==========================================
          SECTION G: STYLING ASSISTANCE
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-styling-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{renderWithSujogCinzel(copy.styling.eyebrow)}</span>
            </p>
            <h2
              id="delhi-ncr-styling-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.styling.heading)}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {renderWithSujogCinzel(copy.styling.body)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.styling.links.map((item) => {
              const target = localizeHref(item.href);
              return (
                <Link
                  key={item.href}
                  to={target.to}
                  className="group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#85621E] p-5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] group-hover:text-[#6B1224] transition-colors">
                      {renderWithSujogCinzel(item.label)}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      {renderWithSujogCinzel(item.description)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#85621E] group-hover:text-[#0F2C27] transition-colors">
                    <span>{renderWithSujogCinzel(item.label)}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex justify-center">
            <WhatsAppButton
              label={copy.styling.whatsappBtn}
              ariaLabel={`${copy.styling.whatsappBtn} — SUJOG Boutique`}
              message={messages.stylingAssistance}
              enquiryType="styling"
              buttonPlacement="delhi_ncr_guide"
              variant="secondary"
              className="px-6 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION H: FREQUENTLY ASKED QUESTIONS (SYNCED WITH FAQPAGE JSON-LD)
          ========================================== */}
      <section
        aria-labelledby="delhi-ncr-faq-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {renderWithSujogCinzel(copy.faqs.eyebrow)}
            </p>
            <h2
              id="delhi-ncr-faq-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(copy.faqs.heading)}
            </h2>
          </div>

          <div className="space-y-3">
            {copy.faqs.items.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-white rounded-xl border border-[#C5A059]/35 open:border-[#85621E]/70 transition-colors"
              >
                <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-[#0F2C27] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-xl">
                  <span>{renderWithSujogCinzel(faq.question)}</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#85621E] shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-4 pt-3 text-sm text-gray-700 leading-relaxed border-t border-[#C5A059]/15 mt-1">
                  {renderWithSujogCinzel(faq.answer)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          FINAL CONVERSION CTA
          ========================================== */}
      <section className="py-12 md:py-16 bg-[#0F2C27] text-[#FAF7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
            {renderWithSujogCinzel(copy.finalCta.eyebrow)}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            {renderWithSujogCinzel(copy.finalCta.heading)}
          </h2>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-2xl mx-auto">
            {renderWithSujogCinzel(copy.finalCta.subtitle)}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <WhatsAppButton
              label={copy.finalCta.whatsappBtn}
              ariaLabel={`${copy.finalCta.whatsappBtn} — SUJOG Boutique`}
              message={messages.delhiNcrShopping}
              enquiryType="delhi_ncr_shopping"
              buttonPlacement="delhi_ncr_guide"
              variant="primary"
              className="w-full sm:w-auto px-6 py-3 text-sm"
            />
            <Link
              to={visitUsTarget.to}
              onClick={() =>
                trackConversionEvent('visit_store_click', {
                  page_path: location.pathname,
                  button_placement: 'delhi_ncr_guide',
                  link_destination: 'visit_store',
                })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-sm font-bold transition-colors"
            >
              <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.finalCta.visitBtn}</span>
            </Link>
            <Link
              to={contactUsTarget.to}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-white/10 hover:bg-white/15 text-white border border-white/25 text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
              <span>{copy.finalCta.contactBtn}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
