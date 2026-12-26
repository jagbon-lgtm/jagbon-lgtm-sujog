import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MapPin, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { COMMERCIAL_POLICIES, formatInrThreshold } from '../config/commercialPolicies';
import { useLanguage } from '../i18n';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ShippingInfoCardProps {
  /** Compact spacing variant for tighter containers such as ContactUs */
  variant?: 'default' | 'compact';
  /** Suppress the Delhi-NCR guide link when rendered on the guide page itself */
  hideGuideLink?: boolean;
  className?: string;
}

export const ShippingInfoCard: React.FC<ShippingInfoCardProps> = ({
  variant = 'default',
  hideGuideLink = false,
  className = '',
}) => {
  const { language, t, localizeHref } = useLanguage();
  const copy = t.shippingInfo;
  const messages = getLocalizedWhatsAppMessages(language);
  const guideTarget = localizeHref('/delhi-ncr-shopping-delivery');

  const delhiThreshold = formatInrThreshold(
    COMMERCIAL_POLICIES.shipping.freeShippingThresholdsInr.delhiNcr
  );
  const restOfIndiaThreshold = formatInrThreshold(
    COMMERCIAL_POLICIES.shipping.freeShippingThresholdsInr.restOfIndia
  );

  const domesticHref = buildWhatsAppUrl({
    language,
    enquiryType: 'delivery_enquiry',
    buttonPlacement: 'shipping_info_card',
    customMessage: messages.deliveryEnquiry,
  });

  const internationalHref = buildWhatsAppUrl({
    language,
    enquiryType: 'international_delivery_enquiry',
    buttonPlacement: 'shipping_info_card',
    customMessage: messages.internationalDeliveryEnquiry,
  });

  const isCompact = variant === 'compact';

  return (
    <aside
      aria-label={copy.heading}
      className={`rounded-2xl border border-[#C5A059]/45 bg-[#FAF7F2] shadow-2xs overflow-hidden ${className}`.trim()}
    >
      {/* Top Emerald Accent Header */}
      <div
        className={`bg-[#0F2C27] text-[#FAF7F2] ${
          isCompact ? 'px-4 py-3.5 sm:px-5' : 'px-5 py-4 sm:px-6 sm:py-5'
        } flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-b border-[#C5A059]/40`}
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <span className="w-9 h-9 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/55 text-[#C5A059] flex items-center justify-center shrink-0">
            <Truck className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3
              className={`font-serif font-bold text-[#FAF7F2] leading-snug ${
                isCompact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {copy.heading}
            </h3>
            <p className="text-xs sm:text-sm text-[#C5A059] font-medium">
              {copy.subheading}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div
        className={`${
          isCompact ? 'p-4 sm:p-5 space-y-3.5' : 'p-5 sm:p-6 space-y-4'
        }`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Delhi-NCR */}
          <div className="bg-white rounded-xl border border-[#C5A059]/30 p-3.5 sm:p-4 flex items-start gap-3">
            <MapPin
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#85621E] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#85621E]">
                {copy.delhiNcrLabel}
              </p>
              <p className="text-sm text-[#0F2C27] font-semibold leading-snug">
                {copy.delhiNcrText.replace('{amount}', delhiThreshold)}
              </p>
            </div>
          </div>

          {/* Rest of India */}
          <div className="bg-white rounded-xl border border-[#C5A059]/30 p-3.5 sm:p-4 flex items-start gap-3">
            <Truck
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#85621E] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#85621E]">
                {copy.restOfIndiaLabel}
              </p>
              <p className="text-sm text-[#0F2C27] font-semibold leading-snug">
                {copy.restOfIndiaText.replace('{amount}', restOfIndiaThreshold)}
              </p>
            </div>
          </div>
        </div>

        {/* Eligibility & Payment Notes */}
        <div className="space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>{copy.discountNote}</p>

          <div className="flex flex-wrap items-start gap-x-5 gap-y-1.5 pt-1 text-xs text-[#0F2C27]">
            <span className="inline-flex items-start gap-1.5">
              <Smartphone
                className="w-3.5 h-3.5 text-[#85621E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{copy.paymentNote}</span>
            </span>
            <span className="inline-flex items-start gap-1.5">
              <Globe
                className="w-3.5 h-3.5 text-[#85621E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{copy.internationalNote}</span>
            </span>
          </div>

          <p className="inline-flex items-start gap-1.5 text-xs text-gray-600">
            <ShieldCheck
              className="w-3.5 h-3.5 text-[#85621E] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{copy.dispatchNote}</span>
          </p>
        </div>

        {/* Actions */}
        <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
          <a
            href={domesticHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_click', {
                page_language: language,
                button_placement: 'shipping_info_card',
                enquiry_type: 'delivery_enquiry',
                link_destination: 'whatsapp',
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{copy.primaryCta}</span>
          </a>

          <a
            href={internationalHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_click', {
                page_language: language,
                button_placement: 'shipping_info_card',
                enquiry_type: 'international_delivery_enquiry',
                link_destination: 'whatsapp',
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[40px] px-2 py-1 text-xs font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
          >
            <Globe className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
            <span>{copy.internationalCta}</span>
          </a>

          {!hideGuideLink && copy.guideLink && (
            <Link
              to={guideTarget.to}
              className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[40px] px-2 py-1 text-xs font-semibold text-[#0F2C27] hover:text-[#6B1224] underline decoration-[#C5A059] underline-offset-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
            >
              <span>{copy.guideLink}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
};
