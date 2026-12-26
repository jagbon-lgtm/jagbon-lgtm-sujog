import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n';
import { BreadcrumbItem } from '../seo/seoConfig';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
  className?: string;
}

function renderWithSujogCinzel(text: string): React.ReactNode {
  const parts = text.split(/\b(SUJOG)\b/);
  return parts.map((part, idx) =>
    part === 'SUJOG' ? (
      <span key={idx} className="font-cinzel">
        SUJOG
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  variant = 'light',
  className = '',
}) => {
  const { t } = useLanguage();
  if (!items || items.length < 2) return null;

  const isDark = variant === 'dark';

  return (
    <nav
      aria-label={t.chrome.common.breadcrumbAria}
      className={`flex justify-center ${className}`}
    >
      <ol
        className={`inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium ${
          isDark ? 'text-gray-200' : 'text-gray-600'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 ${
                    isDark ? 'text-[#C5A059]/80' : 'text-[#85621E]'
                  }`}
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={
                    isDark
                      ? 'text-[#C5A059] font-semibold'
                      : 'text-[#0F2C27] font-semibold'
                  }
                >
                  {renderWithSujogCinzel(item.name)}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`transition-colors ${
                    isDark
                      ? 'hover:text-[#C5A059]'
                      : 'hover:text-[#6B1224]'
                  }`}
                >
                  {renderWithSujogCinzel(item.name)}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
