import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, ShoppingBag } from 'lucide-react';
import { siteConfig } from '../config';
import { useLanguage } from '../i18n';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';

export const NotFound: React.FC = () => {
  const { language, t, localizeHref } = useLanguage();
  const copy = t.notFound;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const collectionsTarget = localizeHref('/collections');
  const homeTarget = localizeHref('/');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl border border-[#C5A059]/40 shadow-sm p-8 sm:p-12 text-center space-y-5">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] inline-block px-3.5 py-1 bg-[#FAF7F2] rounded-full border border-[#C5A059]/30">
          {copy.badge}
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2C27] tracking-tight">
          {copy.heading}
        </h1>

        <AlpanaDivider variant="ornate" className="my-4" />

        <p className="text-base sm:text-lg text-gray-700 font-light max-w-xl mx-auto leading-relaxed">
          {copy.bodyPrefix}{' '}
          <span className="font-cinzel font-bold text-[#0F2C27]">{siteConfig.brandName}</span>{' '}
          {copy.bodySuffix}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
          <Link
            to={collectionsTarget.to}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-6 py-3 rounded-md text-sm font-semibold shadow-xs border border-[#C5A059]/50 transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
            <span>{copy.exploreBtn}</span>
          </Link>

          <Link
            to={homeTarget.to}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white hover:bg-[#FAF7F2] text-[#0F2C27] border-2 border-[#0F2C27] px-6 py-3 rounded-md text-sm font-semibold shadow-2xs transition-all"
          >
            <HomeIcon className="w-4 h-4 text-[#85621E]" />
            <span>{copy.homeBtn}</span>
          </Link>

          <WhatsAppButton
            label={copy.whatsappBtn}
            ariaLabel={copy.whatsappAria}
            message={localizedMessages.notFound}
            enquiryType="general"
            buttonPlacement="not_found"
            variant="secondary"
            className="w-full sm:w-auto px-6 py-3 text-sm"
          />
        </div>
      </div>
    </section>
  );
};
