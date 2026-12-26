import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { LANGUAGE_HREFLANG, useLanguage } from '../i18n';
import { trackConversionEvent } from '../utils/conversionEvents';

interface LanguageSelectorProps {
  variant?: 'topbar' | 'drawer' | 'header';
  onSelectLanguage?: () => void;
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'topbar',
  onSelectLanguage,
  className = '',
}) => {
  const location = useLocation();
  const { language, t, getSwitchTargets, preloadLanguage } = useLanguage();
  const targets = getSwitchTargets(location.pathname);

  const isDrawer = variant === 'drawer';
  const isHeader = variant === 'header';

  return (
    <nav
      aria-label={t.chrome.languageSelector.ariaLabel}
      className={`inline-flex items-center flex-wrap ${
        isDrawer ? 'gap-x-2 gap-y-1' : 'gap-x-1.5 sm:gap-x-1.5'
      } ${className}`}
    >
      <Globe
        className={`shrink-0 ${
          isDrawer
            ? 'w-4 h-4 text-[#0F2C27]'
            : isHeader
              ? 'w-3.5 h-3.5 text-[#85621E]'
              : 'w-3.5 h-3.5 text-[#C5A059]'
        }`}
        aria-hidden="true"
      />
      <div className="inline-flex items-center flex-wrap">
        {targets.map((target, idx) => {
          const fallbackTitle =
            target.fallsBackToHome &&
            (target.lang === 'hi' || target.lang === 'bn')
              ? t.chrome.languageSelector.homeFallbackTitle[target.lang]
              : t.chrome.languageSelector.switchToAria[target.lang];
          const targetTo =
            !target.fallsBackToHome && (location.search || location.hash)
              ? `${target.to}${location.search}${location.hash}`
              : target.to;

          return (
            <React.Fragment key={target.lang}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={
                    isDrawer
                      ? 'mx-1.5 text-xs text-gray-400 select-none'
                      : isHeader
                        ? 'mx-1 text-[10px] text-[#C5A059]/70 select-none'
                        : 'mx-1 sm:mx-1.5 text-[10px] sm:text-xs text-[#C5A059]/60 select-none'
                  }
                >
                  |
                </span>
              )}
              <Link
                to={targetTo}
                hrefLang={LANGUAGE_HREFLANG[target.lang]}
                lang={target.lang}
                aria-label={fallbackTitle}
                title={fallbackTitle}
                aria-current={target.isActive ? 'page' : undefined}
                onMouseEnter={() => preloadLanguage(target.lang)}
                onFocus={() => preloadLanguage(target.lang)}
                onClick={() => {
                  if (target.lang !== language) {
                    trackConversionEvent('language_switch', {
                      page_path: location.pathname,
                      page_language: language,
                      previous_language: language,
                      selected_language: target.lang,
                      button_placement: 'language_selector',
                    });
                  }
                  if (onSelectLanguage) {
                    onSelectLanguage();
                  }
                }}
                className={
                  isDrawer
                    ? `inline-flex items-center min-h-[36px] px-1.5 text-xs sm:text-sm font-medium transition-colors rounded ${
                        target.isActive
                          ? 'text-[#0F2C27] font-bold underline decoration-2 decoration-[#C5A059] underline-offset-4'
                          : 'text-gray-700 hover:text-[#0F2C27]'
                      }`
                    : isHeader
                      ? `inline-flex items-center min-h-[28px] px-0.5 text-[11px] tracking-normal transition-colors rounded whitespace-nowrap ${
                          target.isActive
                            ? 'text-[#0F2C27] font-bold underline decoration-2 decoration-[#C5A059] underline-offset-4'
                            : 'text-gray-600 hover:text-[#0F2C27]'
                        }`
                      : `inline-flex items-center min-h-[26px] px-0.5 text-[11px] sm:text-xs tracking-normal transition-colors rounded ${
                          target.isActive
                            ? 'text-[#F3D89B] font-bold underline decoration-[#C5A059] underline-offset-4'
                            : 'text-white/85 hover:text-white'
                        }`
                }
              >
                {target.label}
              </Link>
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
