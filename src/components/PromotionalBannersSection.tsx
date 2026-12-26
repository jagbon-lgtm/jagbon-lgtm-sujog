import React from 'react';
import { PROMOTIONAL_CAMPAIGNS } from '../config/promotions';
import { useActivePromotions } from '../config/useActivePromotions';
import { useLanguage } from '../i18n';
import {
  getHeroResponsiveSrcSet,
  getOptimizedHeroBannerUrl,
} from '../utils/responsiveImages';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Dedicated homepage promotional banner showcase — strictly separate from the
 * 8-slide hero carousel.
 * - SUJOG-WS-001 (Winter Sale): automatically hidden from 2027-02-01T00:00:00+05:30 IST.
 * - SUJOG-SHP-002 (Free Shipping): evergreen, never inherits the Winter Sale expiry.
 */
export const PromotionalBannersSection: React.FC = () => {
  const { language, t } = useLanguage();
  const { winterSaleActive, freeShippingActive } = useActivePromotions();

  if (!winterSaleActive && !freeShippingActive) {
    return null;
  }

  const copy = t.home.hero.promoBanners;
  const winterSale = PROMOTIONAL_CAMPAIGNS['winter-sale'];
  const freeShipping = PROMOTIONAL_CAMPAIGNS['free-shipping'];

  const winterWaHref = buildWhatsAppUrl({
    language,
    enquiryType: winterSale.enquiryType,
    buttonPlacement: 'winter_sale_notice',
    categoryId: winterSale.categoryId,
    categoryName: 'Winter Sale Sarees',
    customMessage: copy.winterSale.whatsappMessage,
  });

  const shippingWaHref = buildWhatsAppUrl({
    language,
    enquiryType: freeShipping.enquiryType,
    buttonPlacement: 'shipping_info_card',
    categoryId: freeShipping.categoryId,
    categoryName: 'Shipping Policy',
    customMessage: copy.freeShipping.whatsappMessage,
  });

  return (
    <section
      aria-label={copy.sectionAria}
      data-section="promotional-banners"
      className="py-6 sm:py-8 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        {/* Winter Sale — SUJOG-WS-001 (auto-expires 1 Feb 2027 IST) */}
        {winterSaleActive && (
          <article
            data-promo-banner={winterSale.batchCode}
            data-promotion-id="winter-sale"
            className="bg-white rounded-xl overflow-hidden border border-[#C5A059]/45 shadow-xs"
          >
            <div className="relative w-full aspect-[8/3] bg-[#F5EFE6] overflow-hidden">
              <img
                src={getOptimizedHeroBannerUrl(winterSale.imageUrl, 1440)}
                srcSet={getHeroResponsiveSrcSet(winterSale.imageUrl)}
                sizes="(max-width: 1152px) 100vw, 1152px"
                alt={copy.winterSale.alt}
                width={winterSale.width}
                height={winterSale.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="bg-[#0F2C27] text-[#FAF7F2] px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D5A8]">
                  {copy.winterSale.eyebrow}
                </p>
                <p className="font-serif text-base sm:text-lg font-bold text-[#FAF7F2] leading-snug">
                  {copy.winterSale.title}
                </p>
                <p className="text-xs sm:text-sm text-[#FAF7F2]/90 leading-relaxed">
                  {copy.winterSale.description}{' '}
                  <span className="text-[#E8D5A8] font-semibold">
                    {copy.winterSale.validity}
                  </span>
                </p>
              </div>

              <a
                href={winterWaHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.winterSale.linkAria}
                onClick={() =>
                  trackConversionEvent('whatsapp_click', {
                    page_language: language,
                    button_placement: 'winter_sale_notice',
                    enquiry_type: winterSale.enquiryType,
                    gallery_image_id: winterSale.batchCode,
                    product_category: winterSale.productCategory,
                    category_id: winterSale.categoryId,
                    link_destination: 'whatsapp',
                  })
                }
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2C27] focus-visible:ring-[#E8D5A8]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{copy.winterSale.ctaLabel}</span>
              </a>
            </div>
          </article>
        )}

        {/* Free Shipping — SUJOG-SHP-002 (Evergreen, never expires with Winter Sale) */}
        {freeShippingActive && (
          <article
            data-promo-banner={freeShipping.batchCode}
            data-promotion-id="free-shipping"
            className="bg-white rounded-xl overflow-hidden border border-[#C5A059]/45 shadow-xs"
          >
            <div className="relative w-full aspect-[8/3] bg-[#F5EFE6] overflow-hidden">
              <img
                src={getOptimizedHeroBannerUrl(freeShipping.imageUrl, 1440)}
                srcSet={getHeroResponsiveSrcSet(freeShipping.imageUrl)}
                sizes="(max-width: 1152px) 100vw, 1152px"
                alt={copy.freeShipping.alt}
                width={freeShipping.width}
                height={freeShipping.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="bg-white text-[#0F2C27] border-t border-[#C5A059]/25 px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                  {copy.freeShipping.eyebrow}
                </p>
                <p className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                  {copy.freeShipping.title}
                </p>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {copy.freeShipping.description}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {copy.freeShipping.note}
                </p>
              </div>

              <a
                href={shippingWaHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.freeShipping.linkAria}
                onClick={() =>
                  trackConversionEvent('whatsapp_click', {
                    page_language: language,
                    button_placement: 'shipping_info_card',
                    enquiry_type: freeShipping.enquiryType,
                    gallery_image_id: freeShipping.batchCode,
                    product_category: freeShipping.productCategory,
                    category_id: freeShipping.categoryId,
                    link_destination: 'whatsapp',
                  })
                }
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#FAF7F2] text-xs sm:text-sm font-semibold border border-[#C5A059]/55 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{copy.freeShipping.ctaLabel}</span>
              </a>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};
