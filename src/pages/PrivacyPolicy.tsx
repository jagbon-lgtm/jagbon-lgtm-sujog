import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { siteConfig } from '../config';
import { useLanguage } from '../i18n';
import { getRouteSEO } from '../seo/seoConfig';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface PrivacyPolicyProps {
  onOpenPrivacy: () => void;
}

function renderWithSujogCinzel(text: string): React.ReactNode {
  if (!text.includes('SUJOG')) return text;
  const parts = text.split('SUJOG');
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && <span className="font-cinzel font-semibold">SUJOG</span>}
    </React.Fragment>
  ));
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onOpenPrivacy }) => {
  const location = useLocation();
  const { t, localizeHref } = useLanguage();
  const copy = t.privacyPolicyPage;
  const routeSeo = getRouteSEO(location.pathname) || getRouteSEO('/privacy-policy');
  const contactTarget = localizeHref('/contact-us');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* Header / Hero */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-10 md:py-14 border-b border-[#C5A059]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Breadcrumbs
            items={routeSeo?.breadcrumbs || []}
            className="mb-4"
          />
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] mb-2">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2C27] tracking-tight">
            {copy.h1}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed">
            {renderWithSujogCinzel(copy.intro)}
          </p>
          <AlpanaDivider variant="simple" />
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-6">
        {copy.sections.map((section) => (
          <section
            key={section.id}
            aria-labelledby={`privacy-section-${section.id}`}
            className="bg-white rounded-2xl border border-[#C5A059]/35 p-5 sm:p-7 space-y-3"
          >
            <h2
              id={`privacy-section-${section.id}`}
              className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]"
            >
              {renderWithSujogCinzel(section.heading)}
            </h2>
            {section.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-[15px] text-gray-700 leading-relaxed"
              >
                {renderWithSujogCinzel(paragraph)}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 leading-relaxed">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx}>{renderWithSujogCinzel(bullet)}</li>
                ))}
              </ul>
            )}
            {section.id === 'analytics' && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#FAF7F2] border border-[#C5A059]/50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>{copy.manageConsentBtn}</span>
                </button>
              </div>
            )}
          </section>
        ))}

        {/* Contact Card */}
        <section
          aria-labelledby="privacy-contact-heading"
          className="bg-[#0F2C27] text-[#FAF7F2] rounded-2xl border border-[#C5A059]/45 p-5 sm:p-7 space-y-4"
        >
          <h2
            id="privacy-contact-heading"
            className="font-serif text-xl sm:text-2xl font-bold text-[#FAF7F2]"
          >
            {copy.contactHeading}
          </h2>
          <p className="text-sm text-gray-200 leading-relaxed">
            {renderWithSujogCinzel(copy.contactBody)}
          </p>
          <div className="space-y-2 text-sm text-gray-100">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline decoration-[#C5A059] underline-offset-4 hover:text-[#C5A059] font-medium"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{siteConfig.address.fullText}</span>
            </p>
          </div>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              to={contactTarget.to}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] text-xs sm:text-sm font-bold transition-colors"
            >
              {copy.contactPageCta}
            </Link>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/15 text-white border border-white/30 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {copy.manageConsentBtn}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
