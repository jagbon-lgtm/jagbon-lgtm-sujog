import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';

/**
 * Compact desktop floating WhatsApp action button.
 * - Sits cleanly in the outer right margin on wide desktops with an expand-on-hover label.
 * - Gracefully hides while the site footer (which carries direct WhatsApp/call/directions links)
 *   is visible, preventing any overlap with footer links or copy.
 */
export const FloatingWhatsApp: React.FC = () => {
  const location = useLocation();
  const { language, t } = useLanguage();
  const copy = t.chrome.floatingWhatsApp;
  const [isObstructed, setIsObstructed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const targets = new Map<Element, boolean>();
    const syncVisibility = () => {
      let anyVisible = false;
      targets.forEach((visible) => {
        if (visible) anyVisible = true;
      });
      setIsObstructed(anyVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          targets.set(entry.target, entry.isIntersecting);
        }
        syncVisibility();
      },
      { threshold: 0.05 }
    );

    const observeMatches = () => {
      const footerEl = document.querySelector('footer');
      if (footerEl && !targets.has(footerEl)) {
        targets.set(footerEl, false);
        observer.observe(footerEl);
      }
    };

    observeMatches();
    const timer = window.setTimeout(observeMatches, 250);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [location.pathname]);

  const href = buildWhatsAppUrl({
    language,
    enquiryType: 'general',
    buttonPlacement: 'floating_desktop',
    customMessage: getLocalizedWhatsAppMessages(language).floatingDesktop,
  });

  const handleClick = () => {
    trackConversionEvent('whatsapp_click', {
      page_path: location.pathname,
      button_placement: 'floating_desktop',
      enquiry_type: 'general',
      link_destination: 'whatsapp',
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      aria-hidden={isObstructed || undefined}
      tabIndex={isObstructed ? -1 : 0}
      title={copy.label}
      data-floating-whatsapp="true"
      onClick={handleClick}
      className={`group hidden md:inline-flex items-center justify-center fixed bottom-5 right-3 xl:right-4 z-40 w-12 h-12 xl:w-14 xl:h-14 rounded-full bg-[#117A3E] hover:bg-[#0D6231] text-white border border-[#C5A059]/75 shadow-lg hover:shadow-xl transition-all duration-200 motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059] ${
        isObstructed
          ? 'opacity-0 pointer-events-none translate-y-3'
          : 'opacity-100 pointer-events-auto translate-y-0'
      }`}
    >
      <WhatsAppIcon className="w-5 h-5 xl:w-6 xl:h-6 shrink-0 text-white" />
      <span className="pointer-events-none absolute right-full mr-2.5 px-3 py-1.5 rounded-full bg-[#0F2C27] text-[#FAF7F2] border border-[#C5A059]/55 text-xs font-semibold tracking-wide whitespace-nowrap shadow-md opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 motion-reduce:transition-none">
        {copy.label}
      </span>
    </a>
  );
};
