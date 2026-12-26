import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Compass,
  MapPin,
  MessageCircle,
  Truck,
} from 'lucide-react';
import {
  HomepageCategoryTile,
  SHOP_BY_CATEGORY_ITEMS,
} from '../data/homepageDiscovery';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import { trackConversionEvent } from '../utils/conversionEvents';
import { ShippingInfoCard } from './ShippingInfoCard';

interface ShopByCategorySectionProps {
  categories?: HomepageCategoryTile[];
}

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

function getImageClass(fit: HomepageCategoryTile['imageFit']): string {
  if (fit === 'cover-top') {
    return 'w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none';
  }
  if (fit === 'cover-center') {
    return 'w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none';
  }
  return 'w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none';
}

function getImageFrameClass(fit: HomepageCategoryTile['imageFit']): string {
  if (fit === 'cover-top' || fit === 'cover-center') {
    return 'relative aspect-square w-full overflow-hidden bg-[#F5EFE6] border-b border-[#C5A059]/25';
  }
  return 'relative aspect-square w-full overflow-hidden bg-white p-2 sm:p-2.5 border-b border-[#C5A059]/20';
}

export const ShopByCategorySection: React.FC<ShopByCategorySectionProps> = ({
  categories = SHOP_BY_CATEGORY_ITEMS,
}) => {
  const { language, t, localizeHref } = useLanguage();
  const sec = t.home.shopByCategory;
  const collectionsTarget = localizeHref('/collections');
  const visitTarget = localizeHref('/visit-us');
  const localizedMessages = getLocalizedWhatsAppMessages(language);
  const latestArrivalsMsg = localizedMessages.latestArrivals;
  const shoppingAssistMsg = localizedMessages.shoppingAssistance;
  const deliveryEnquiryMsg = localizedMessages.deliveryEnquiry;
  const deliveryWhatsAppHref = buildWhatsAppUrl({
    language,
    enquiryType: 'delivery_enquiry',
    buttonPlacement: 'how_to_shop_delivery',
    customMessage: deliveryEnquiryMsg,
  });

  const step1 = sec.shoppingSteps.steps[0];
  const step2 = sec.shoppingSteps.steps[1];
  const step3 = sec.shoppingSteps.steps[2];

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="py-6 md:py-10 bg-white border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4 md:mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {sec.eyebrow}
            </p>
            <h2
              id="shop-by-category-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] mt-1 text-balance"
            >
              {sec.heading}
            </h2>
          </div>

          <Link
            to={collectionsTarget.to}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2C27] hover:text-[#133830] border-b border-[#C5A059] pb-0.5 self-start sm:self-auto transition-colors whitespace-nowrap"
          >
            <span>{sec.exploreCollection}</span>
            <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
          </Link>
        </div>

        {/* Balanced 2x3 (desktop) / 3x2 (mobile) equal-height category cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 items-stretch">
          {categories.map((category) => {
            const tileCopy = sec.tiles[category.id];
            const title = tileCopy?.title || category.title;
            const subtitle = tileCopy?.subtitle || category.subtitle;
            const kickerLabel = tileCopy?.kickerLabel || category.kickerLabel;
            const ctaLabel = tileCopy?.ctaLabel || category.ctaLabel || sec.exploreDefault;
            const imageAlt = tileCopy?.imageAlt || category.imageAlt || title;
            const linkTarget = localizeHref(category.href);
            const fit = category.imageFit || 'contain';

            if (category.variant === 'whatsapp_enquiry') {
              return (
                <article
                  key={category.id}
                  data-future-seo-path={category.futureSeoPath}
                  className="group h-full bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#C5A059]/35 hover:border-[#0F2C27]/45 transition-all duration-200 flex flex-col"
                >
                  <Link
                    to={linkTarget.to}
                    aria-label={`${title} — ${ctaLabel}`}
                    className={`${getImageFrameClass(fit)} block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]`}
                  >
                    {category.imageUrl && (
                      <img
                        src={category.imageUrl}
                        srcSet={getResponsiveSrcSetWith1200(category.imageUrl)}
                        sizes="(max-width: 767px) 46vw, 360px"
                        alt={imageAlt}
                        width={1254}
                        height={1254}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={getImageClass(fit)}
                      />
                    )}
                  </Link>

                  <div className="p-2.5 sm:p-4 flex-1 flex flex-col gap-2">
                    <div className="space-y-1">
                      {kickerLabel && (
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                          {kickerLabel}
                        </p>
                      )}
                      <h3 className="font-serif text-base sm:text-xl font-bold text-[#0F2C27] leading-snug text-balance">
                        {renderWithSujogCinzel(title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 leading-snug sm:leading-relaxed">
                        {renderWithSujogCinzel(subtitle)}
                      </p>
                    </div>

                    <div className="mt-auto pt-2 flex flex-col gap-1.5">
                      <WhatsAppButton
                        label={sec.askOnWhatsApp}
                        ariaLabel={`${sec.askOnWhatsApp} — ${sec.newArrivalsCategoryName}`}
                        message={latestArrivalsMsg}
                        enquiryType="new_arrivals"
                        buttonPlacement="shop_by_category"
                        categoryId="new-arrivals"
                        categoryName={sec.newArrivalsCategoryName}
                        variant="primary"
                        className="w-full min-h-[38px] sm:min-h-[40px] px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-center leading-tight whitespace-normal"
                      />
                      <Link
                        to={linkTarget.to}
                        className="inline-flex items-center justify-center sm:justify-start gap-1 min-h-[30px] text-xs font-semibold text-[#0F2C27] hover:text-[#133830] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
                      >
                        <span>
                          {ctaLabel}
                          {linkTarget.isEnglishOnlyDestination &&
                          !ctaLabel.includes(t.brand.englishNoteTag)
                            ? ` (${t.brand.englishNoteTag})`
                            : ''}
                        </span>
                        <ChevronRight
                          className="w-3.5 h-3.5 text-[#85621E] shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <Link
                key={category.id}
                to={linkTarget.to}
                data-future-seo-path={category.futureSeoPath}
                className="group h-full bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#C5A059]/30 hover:border-[#0F2C27]/50 transition-all duration-200 flex flex-col focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <div className={getImageFrameClass(fit)}>
                  {category.imageUrl && (
                    <img
                      src={category.imageUrl}
                      srcSet={getResponsiveSrcSetWith1200(category.imageUrl)}
                      sizes="(max-width: 767px) 46vw, 360px"
                      alt={imageAlt}
                      width={1254}
                      height={1254}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={getImageClass(fit)}
                    />
                  )}
                </div>

                <div className="p-2.5 sm:p-4 flex-1 flex flex-col gap-2">
                  <div className="space-y-1">
                    {kickerLabel && (
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E]">
                        {kickerLabel}
                      </p>
                    )}
                    <h3 className="font-serif text-base sm:text-xl font-bold text-[#0F2C27] leading-snug text-balance">
                      {renderWithSujogCinzel(title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-snug sm:leading-relaxed">
                      {renderWithSujogCinzel(subtitle)}
                    </p>
                  </div>

                  <span className="mt-auto inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0F2C27] pt-2">
                    <span>
                      {ctaLabel}
                      {linkTarget.isEnglishOnlyDestination &&
                      !ctaLabel.includes(t.brand.englishNoteTag)
                        ? ` (${t.brand.englishNoteTag})`
                        : ''}
                    </span>
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#85621E] shrink-0 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Actionable "How to Shop with SUJOG" guidance band */}
        <div
          id="how-to-shop"
          className="mt-7 sm:mt-9 bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/35 px-4 py-5 sm:px-7 sm:py-6"
        >
          <div className="text-center max-w-2xl mx-auto mb-5">
            <h3 className="font-serif text-xl sm:text-2xl md:text-[28px] font-bold text-[#0F2C27] leading-tight text-balance">
              {renderWithSujogCinzel(sec.shoppingSteps.heading)}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-gray-700">
              {renderWithSujogCinzel(sec.shoppingSteps.subheading)}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 items-stretch">
            {/* Step 1 — Discover */}
            <li className="bg-white rounded-xl border border-[#C5A059]/30 p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#0F2C27] text-[#C5A059] border border-[#C5A059]/50 flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E] tabular-nums">
                    {step1.stepLabel}
                  </p>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                    {renderWithSujogCinzel(step1.title)}
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {renderWithSujogCinzel(step1.description)}
              </p>
              <div className="mt-auto pt-1">
                <Link
                  to={collectionsTarget.to}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-md bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/55 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <span>{step1.ctaLabel}</span>
                  <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                </Link>
              </div>
            </li>

            {/* Step 2 — Connect */}
            <li className="bg-white rounded-xl border border-[#C5A059]/30 p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#0F2C27] text-[#C5A059] border border-[#C5A059]/50 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E] tabular-nums">
                    {step2.stepLabel}
                  </p>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                    {renderWithSujogCinzel(step2.title)}
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {renderWithSujogCinzel(step2.description)}
              </p>
              <div className="mt-auto pt-1">
                <WhatsAppButton
                  label={step2.ctaLabel}
                  ariaLabel={`${step2.ctaLabel} — SUJOG Boutique`}
                  message={shoppingAssistMsg}
                  enquiryType="general"
                  buttonPlacement="how_to_shop"
                  variant="primary"
                  className="min-h-[38px] px-3.5 py-2 text-xs sm:text-sm"
                />
              </div>
            </li>

            {/* Step 3 — Shop Your Way */}
            <li className="bg-white rounded-xl border border-[#C5A059]/30 p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#0F2C27] text-[#C5A059] border border-[#C5A059]/50 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85621E] tabular-nums">
                    {step3.stepLabel}
                  </p>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                    {renderWithSujogCinzel(step3.title)}
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {renderWithSujogCinzel(step3.description)}
              </p>
              <div className="mt-auto pt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                <Link
                  to={visitTarget.to}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border border-[#C5A059]/50 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <span>{step3.ctaLabel}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={deliveryWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('whatsapp_click', {
                      button_placement: 'how_to_shop_delivery',
                      enquiry_type: 'delivery_enquiry',
                      link_destination: 'whatsapp',
                    })
                  }
                  className="inline-flex items-center gap-1 min-h-[32px] text-xs font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
                >
                  <Truck className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                  <span>{step3.secondaryCtaLabel}</span>
                </a>
              </div>
            </li>
          </ol>

          <p className="mt-4 text-center text-xs sm:text-sm text-gray-700 leading-relaxed max-w-3xl mx-auto">
            {renderWithSujogCinzel(sec.shoppingSteps.purchaseNote)}
          </p>
        </div>

        <ShippingInfoCard className="mt-6" />
      </div>
    </section>
  );
};
