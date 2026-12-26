import React from 'react';
import { ExternalLink, MessageSquare } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getResolvedGoogleReviewUrl, siteConfig } from '../config';
import { useLanguage } from '../i18n';
import { ButtonPlacement, trackConversionEvent } from '../utils/conversionEvents';

interface GoogleReviewCtaProps {
  buttonPlacement?: ButtonPlacement;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Optional Google review prompt component using centrally configured official Google Review URL.
 */
export const GoogleReviewCta: React.FC<GoogleReviewCtaProps> = ({
  buttonPlacement = 'google_review_card' as ButtonPlacement,
  variant = 'light',
  className = '',
}) => {
  const location = useLocation();
  const { t } = useLanguage();
  const copy = t.chrome.googleReview;
  const safeReviewUrl = getResolvedGoogleReviewUrl();

  if (!safeReviewUrl) {
    return null;
  }

  const isDark = variant === 'dark';

  return (
    <div
      className={`rounded-xl border p-5 sm:p-6 space-y-3 ${
        isDark
          ? 'bg-white/10 border-[#C5A059]/45 text-white'
          : 'bg-[#FAF7F2] border-[#C5A059]/40 text-[#0F2C27]'
      } ${className}`}
    >
      <div className="space-y-1">
        <p
          className={`text-[11px] font-semibold uppercase tracking-[0.18em] flex items-center gap-1.5 ${
            isDark ? 'text-[#C5A059]' : 'text-[#85621E]'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </p>
        <h3
          className={`font-serif text-lg sm:text-xl font-bold ${
            isDark ? 'text-white' : 'text-[#0F2C27]'
          }`}
        >
          {copy.headingPrefix}{' '}
          <span className="font-cinzel">{siteConfig.brandName}</span>{' '}
          {copy.headingSuffix}
        </h3>
        <p
          className={`text-xs sm:text-sm leading-relaxed ${
            isDark ? 'text-gray-200' : 'text-gray-700'
          }`}
        >
          {copy.bodyPrefix}{' '}
          <span className="font-cinzel font-semibold">{siteConfig.brandName}</span>.
        </p>
      </div>

      <a
        href={safeReviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackConversionEvent('google_review_click', {
            page_path: location.pathname,
            button_placement: buttonPlacement,
            link_destination: 'google_review',
          })
        }
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold border border-[#C5A059]/50 transition-colors"
      >
        <span>{copy.ctaLabel}</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
};
