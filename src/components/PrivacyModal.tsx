import React, { useEffect, useRef, useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config';
import { useLanguage } from '../i18n';
import {
  ConsentStatus,
  getStoredConsentStatus,
  setAnalyticsConsent,
  subscribeConsentChange,
  withdrawAnalyticsConsent,
} from '../analytics/consent';
import { evaluateAnalyticsRuntimeConfig } from '../analytics/ga4Config';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const copy = t.chrome.privacyModal;
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>('unset');
  const [canManageConsent, setCanManageConsent] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const syncState = () => {
      const runtime = evaluateAnalyticsRuntimeConfig();
      setCanManageConsent(runtime.shouldShowConsentNotice);
      setConsentStatus(getStoredConsentStatus());
    };

    syncState();
    const unsubscribe = subscribeConsentChange(() => {
      syncState();
    });
    return () => {
      unsubscribe();
    };
  }, [isOpen]);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;

    const triggerEl =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
      triggerEl?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sujog-privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#C5A059]/40 rounded-xl shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/20">
          <div className="flex items-center space-x-2 text-[#6B1224]">
            <ShieldCheck className="w-6 h-6 text-[#85621E]" aria-hidden="true" />
            <h3
              id="sujog-privacy-modal-title"
              className="font-serif text-2xl font-semibold tracking-wide"
            >
              {copy.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-gray-600 hover:text-[#6B1224] transition-colors rounded-lg hover:bg-[#6B1224]/5 cursor-pointer"
            aria-label={copy.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-4 space-y-4 text-[#2D3748] text-sm leading-relaxed">
          <p className="font-medium text-[#6B1224]">
            {copy.introPrefix} <span className="font-cinzel font-bold">{siteConfig.brandName}</span>
            {copy.introSuffix}
          </p>
          <p>{copy.introDetails}</p>

          <div className="bg-white/90 p-4 rounded-lg border border-[#C5A059]/30 space-y-2">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#6B1224]">
              {copy.useHeading}
            </h4>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
              {copy.useBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white/90 p-4 rounded-lg border border-[#C5A059]/30 space-y-2.5">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#0F2C27]">
              {copy.analyticsHeading}
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed">
              {copy.analyticsBodyPrefix} <strong>{copy.analyticsAcceptLabel}</strong>
              {copy.analyticsBodySuffix}
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
              {copy.analyticsBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            {canManageConsent ? (
              <div className="pt-2 border-t border-[#C5A059]/20 space-y-2.5">
                <p className="text-xs font-semibold text-[#0F2C27]">
                  {copy.currentPrefLabel}{' '}
                  <span className="font-normal text-gray-700">
                    {consentStatus === 'accepted'
                      ? copy.statusAccepted
                      : consentStatus === 'declined'
                        ? copy.statusDeclined
                        : copy.statusUnset}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAnalyticsConsent('accepted')}
                    className="min-h-[44px] px-4 py-2 rounded-md text-xs font-semibold bg-[#0F2C27] hover:bg-[#133830] text-[#FAF7F2] border border-[#C5A059]/50 cursor-pointer transition-colors"
                  >
                    {copy.acceptBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => withdrawAnalyticsConsent()}
                    className="min-h-[44px] px-4 py-2 rounded-md text-xs font-semibold bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#6B1224] border border-[#6B1224]/35 cursor-pointer transition-colors"
                  >
                    {consentStatus === 'accepted' ? copy.withdrawBtn : copy.declineBtn}
                  </button>
                </div>
              </div>
            ) : (
              <p className="pt-1 text-xs text-gray-600 italic">
                {copy.inactiveNote}
              </p>
            )}
          </div>

          <div className="bg-white/90 p-4 rounded-lg border border-[#C5A059]/30 space-y-2">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#0F2C27]">
              {copy.youtubeHeading}
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed">
              {copy.youtubeIntroPrefix ? `${copy.youtubeIntroPrefix} ` : ''}
              <strong>{copy.youtubeIntroMiddle}</strong>{' '}
              {copy.youtubeIntroSuffix}
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
              {copy.youtubeBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-gray-600">
            {copy.footerNotePrefix}{' '}
            <span className="text-[#6B1224] font-medium">{siteConfig.email}</span>{' '}
            {copy.footerNoteMiddle} {copy.footerNoteSuffix}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-[#C5A059]/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 bg-[#6B1224] hover:bg-[#800020] text-white text-sm font-medium rounded-md transition-all shadow-xs cursor-pointer"
          >
            {copy.understandClose}
          </button>
        </div>
      </div>
    </div>
  );
};
