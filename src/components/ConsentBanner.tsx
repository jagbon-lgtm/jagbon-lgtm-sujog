import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getStoredConsentStatus,
  setAnalyticsConsent,
  subscribeConsentChange,
} from '../analytics/consent';
import { evaluateAnalyticsRuntimeConfig } from '../analytics/ga4Config';
import { useLanguage } from '../i18n';

interface ConsentBannerProps {
  onOpenPrivacy?: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = () => {
  const { t, localizeHref } = useLanguage();
  const privacyPolicyTarget = localizeHref('/privacy-policy');
  const copy = t.chrome.consentBanner;
  const [isVisible, setIsVisible] = useState(false);
  const [isEditingField, setIsEditingField] = useState(false);

  useEffect(() => {
    const syncBannerVisibility = () => {
      const runtime = evaluateAnalyticsRuntimeConfig();
      const status = getStoredConsentStatus();
      setIsVisible(runtime.shouldShowConsentNotice && status === 'unset');
    };

    syncBannerVisibility();
    const unsubscribe = subscribeConsentChange(() => {
      syncBannerVisibility();
    });

    const isFormInput = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const handleFocusIn = (e: FocusEvent) => {
      if (isFormInput(e.target)) {
        setIsEditingField(true);
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        if (!isFormInput(document.activeElement)) {
          setIsEditingField(false);
        }
      }, 60);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);

    return () => {
      unsubscribe();
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  if (!isVisible || isEditingField) {
    return null;
  }

  return (
    <aside
      aria-label={copy.ariaLabel}
      className="bg-[#FAF7F2] text-[#2D3748] border-b border-[#C5A059]/60 shadow-2xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-6">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#0F2C27] tracking-wide md:hidden">
            {copy.mobileHeading}
          </p>
          <p className="mt-0.5 md:mt-0 text-xs text-gray-700 leading-relaxed">
            {copy.descriptionPrefix}{' '}
            <span className="font-cinzel font-semibold text-[#0F2C27]">SUJOG</span>{' '}
            {copy.descriptionSuffix}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAnalyticsConsent('accepted')}
            className="min-h-[44px] md:min-h-[40px] flex-1 sm:flex-initial px-3.5 py-2 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#FAF7F2] border border-[#C5A059]/50 text-xs font-semibold transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] whitespace-nowrap"
          >
            {copy.accept}
          </button>

          <button
            type="button"
            onClick={() => setAnalyticsConsent('declined')}
            className="min-h-[44px] md:min-h-[40px] flex-1 sm:flex-initial px-3.5 py-2 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#0F2C27]/35 text-xs font-semibold transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0F2C27] whitespace-nowrap"
          >
            {copy.decline}
          </button>

          <Link
            to={privacyPolicyTarget.to}
            className="inline-flex items-center min-h-[44px] md:min-h-[40px] px-2.5 py-2 text-xs font-medium text-[#6B1224] hover:text-[#800020] underline underline-offset-2 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-md whitespace-nowrap"
          >
            {copy.privacyPolicy}
          </Link>
        </div>
      </div>
    </aside>
  );
};
