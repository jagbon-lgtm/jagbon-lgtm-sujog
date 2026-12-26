import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Eye,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  getResolvedGoogleBusinessProfileUrl,
  getResolvedGoogleReviewUrl,
  getResolvedGoogleReviewsReadUrl,
} from '../config';
import { useLanguage } from '../i18n';
import { trackConversionEvent } from '../utils/conversionEvents';
import { AlpanaDivider } from './AlpanaDivider';

function renderWithSujogCinzel(text: string): React.ReactNode {
  if (!text.includes('SUJOG')) return text;
  const parts = text.split('SUJOG');
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="font-cinzel font-bold">SUJOG</span>
      )}
    </React.Fragment>
  ));
}

const PILLAR_ICONS = [Sparkles, Store, HeartHandshake, MessageCircle, Eye] as const;

export const WhyChooseSujogSection: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();
  const sec = t.home.whyChoose;
  const mapsProfileUrl = getResolvedGoogleBusinessProfileUrl();
  const readReviewsUrl = getResolvedGoogleReviewsReadUrl();
  const writeReviewUrl = getResolvedGoogleReviewUrl();

  return (
    <section
      aria-labelledby="why-choose-sujog-heading"
      className="py-6 md:py-9 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-[#C5A059]/30 p-4 sm:p-7 text-center space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {sec.eyebrowPrefix ? `${sec.eyebrowPrefix} ` : ''}
              <span className="font-cinzel">SUJOG</span>
              {sec.eyebrowSuffix ? ` ${sec.eyebrowSuffix}` : ''}
            </p>
            <h2
              id="why-choose-sujog-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
            >
              {sec.heading}
            </h2>
          </div>

          <ul className="bg-[#FAF7F2] md:bg-transparent rounded-lg border border-[#C5A059]/30 md:border-0 divide-y divide-[#C5A059]/20 md:divide-y-0 md:flex md:flex-wrap md:justify-center md:gap-3 text-left">
            {sec.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || Sparkles;
              return (
                <li
                  key={pillar.title}
                  className="md:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)] md:bg-[#FAF7F2] md:rounded-lg md:border md:border-[#C5A059]/30 px-3.5 py-2.5 md:p-4 flex items-start gap-3"
                >
                  <span className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-white border border-[#C5A059]/35 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#0F2C27]" aria-hidden="true" />
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#0F2C27] leading-snug">
                      {renderWithSujogCinzel(pillar.title)}
                    </h3>
                    <p className="text-xs text-gray-700 leading-snug md:leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="pt-3 border-t border-[#C5A059]/25 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs sm:text-sm">
            <span className="font-medium text-gray-600">
              {sec.trustLinks.verifiedPrefix}
            </span>

            {mapsProfileUrl && (
              <a
                href={mapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('google_maps_profile_click', {
                    page_path: location.pathname,
                    button_placement: 'boutique_location',
                    link_destination: 'google_maps_profile',
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                <span>{renderWithSujogCinzel(sec.trustLinks.viewOnGoogleMaps)}</span>
                <ExternalLink className="w-3 h-3 text-[#85621E] shrink-0" aria-hidden="true" />
              </a>
            )}

            {readReviewsUrl && (
              <a
                href={readReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('google_maps_profile_click', {
                    page_path: location.pathname,
                    button_placement: 'boutique_location',
                    link_destination: 'google_maps_profile',
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors"
              >
                <span>{sec.trustLinks.readGoogleReviews}</span>
                <ExternalLink className="w-3 h-3 text-[#85621E] shrink-0" aria-hidden="true" />
              </a>
            )}

            {writeReviewUrl && (
              <a
                href={writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('google_review_click', {
                    page_path: location.pathname,
                    button_placement: 'google_review_card',
                    link_destination: 'google_review',
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors"
              >
                <span>{sec.trustLinks.shareExperienceLink}</span>
                <ExternalLink className="w-3 h-3 text-[#85621E] shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const BrandStorySection: React.FC = () => {
  const { t, localizeHref } = useLanguage();
  const sec = t.home.brandStory;
  const inspirationTarget = localizeHref('/our-inspiration');

  return (
    <section
      aria-labelledby="brand-philosophy-heading"
      className="py-6 md:py-9 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-[#C5A059]/30 p-4 sm:p-7 md:p-8 text-center space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {sec.eyebrow}
            </p>
            <h2
              id="brand-philosophy-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {sec.headingPrefix ? `${sec.headingPrefix} ` : ''}
              <span className="font-cinzel">SUJOG</span>
              {sec.headingSuffix ? ` ${sec.headingSuffix}` : ''}
            </h2>
          </div>

          <AlpanaDivider variant="ornate" />

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl mx-auto font-light">
            {sec.summaryLeadPrefix}{' '}
            <strong className="text-[#0F2C27] font-cinzel font-bold">SUJOG</strong>{' '}
            {sec.summaryLeadMid}{' '}
            <span className="font-cinzel font-semibold text-[#0F2C27]">SUJOG</span>{' '}
            {sec.summaryLeadEnd}
          </p>

          <p className="text-xs uppercase tracking-widest font-medium text-gray-600">
            {sec.categoryLine}
          </p>

          {/* Native accessible disclosure keeps full approved story in prerendered HTML while trimming default scroll height */}
          <details className="group max-w-3xl mx-auto rounded-lg border border-[#C5A059]/35 bg-[#FAF7F2] text-left">
            <summary className="list-none [&::-webkit-details-marker]:hidden min-h-[44px] px-4 sm:px-5 py-3 flex items-center justify-between gap-3 cursor-pointer text-sm font-semibold text-[#0F2C27] hover:bg-[#F5EFE6] rounded-lg transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]">
              <span>
                {sec.readMorePrefix ? `${sec.readMorePrefix} ` : ''}
                <span className="font-cinzel">SUJOG</span>
                {sec.readMoreSuffix ? ` ${sec.readMoreSuffix}` : ''}
              </span>
              <ChevronDown
                className="w-4 h-4 text-[#85621E] shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-[#C5A059]/25 space-y-4">
              <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                {sec.storyParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === sec.storyParagraphs.length - 1
                        ? 'font-medium text-[#0F2C27]'
                        : undefined
                    }
                  >
                    {renderWithSujogCinzel(paragraph)}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {sec.featureCards.map((card) => (
                  <div
                    key={card.title}
                    className="bg-white p-3.5 rounded-lg border border-[#C5A059]/30"
                  >
                    <p className="font-serif text-sm font-semibold text-[#0F2C27]">
                      {card.title}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">{card.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </details>

          <div className="pt-0.5">
            <Link
              to={inspirationTarget.to}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 transition-colors"
            >
              <span>{sec.inspirationLink}</span>
              <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const BrandPhilosophySection: React.FC = () => {
  return (
    <>
      <WhyChooseSujogSection />
      <BrandStorySection />
    </>
  );
};
