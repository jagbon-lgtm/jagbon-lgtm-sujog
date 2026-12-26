import React from 'react';
import { Tag } from 'lucide-react';
import { PROMOTIONAL_CAMPAIGNS } from '../config/promotions';
import { useActivePromotions } from '../config/useActivePromotions';
import { useLanguage } from '../i18n';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WinterSaleNoticeProps {
  className?: string;
}

/**
 * Compact, static-in-layout Winter Sale notice for saree category pages.
 * Controlled strictly by PROMOTIONAL_CAMPAIGNS['winter-sale'] and automatically
 * renders null once expired (2027-02-01T00:00:00+05:30).
 */
export const WinterSaleNotice: React.FC<WinterSaleNoticeProps> = ({
  className = '',
}) => {
  const { language, t } = useLanguage();
  const { winterSaleActive } = useActivePromotions();

  if (!winterSaleActive) {
    return null;
  }

  const copy = t.winterSaleNotice;
  const campaign = PROMOTIONAL_CAMPAIGNS['winter-sale'];

  const message =
    language === 'hi'
      ? `नमस्ते सुतपा जी, मुझे SUJOG Winter Sale (${campaign.batchCode}) में चुनिंदा साड़ियों पर फ्लैट 30% छूट के बारे में जानना है। कृपया पात्र डिज़ाइन, उपलब्धता और कीमतें साझा करें।`
      : language === 'bn'
        ? `নমস্কার সুতপাদি, SUJOG Winter Sale (${campaign.batchCode})-এ নির্বাচিত শাড়িগুলোতে ফ্ল্যাট ৩০% ছাড় সম্পর্কে জানতে চাই। অনুগ্রহ করে অফারভুক্ত ডিজাইন, উপলব্ধতা ও দাম জানাবেন।`
        : `Hello Sutapa, I would like to enquire about the SUJOG Winter Sale (${campaign.batchCode}) — Flat 30% OFF on selected sarees only. Could you please share eligible designs, availability and prices?`;

  const href = buildWhatsAppUrl({
    language,
    enquiryType: 'homepage',
    buttonPlacement: 'winter_sale_notice',
    categoryId: campaign.categoryId,
    categoryName: 'Winter Sale Sarees',
    customMessage: message,
  });

  return (
    <section
      aria-label={copy.heading}
      data-promotion-id="winter-sale"
      data-batch-code={campaign.batchCode}
      className={`bg-[#0F2C27] text-[#FAF7F2] border-y border-[#C5A059]/45 ${className}`.trim()}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-9 h-9 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/60 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
            <Tag className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1">
            <p className="text-sm sm:text-base font-serif font-bold text-[#FAF7F2] leading-snug">
              <span className="font-cinzel tracking-wide">SUJOG</span>{' '}
              {copy.headingSuffix}
            </p>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/95 font-medium leading-snug">
              {copy.offerLine}{' '}
              <span className="text-[#C5A059] font-semibold">
                {copy.validityLine}
              </span>
            </p>
            <p className="text-xs text-gray-200 leading-relaxed">
              {copy.contactLine} {copy.shippingNote}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_click', {
                page_language: language,
                button_placement: 'winter_sale_notice',
                enquiry_type: 'homepage',
                category_id: campaign.categoryId,
                link_destination: 'whatsapp',
              })
            }
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{copy.ctaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
