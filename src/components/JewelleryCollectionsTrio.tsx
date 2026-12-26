import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n';
import { CLOUDINARY_MEDIA } from '../data/cloudinaryMedia';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';

interface JewelleryCollectionsTrioProps {
  /** Compact mode embeds inside an existing section (Collections / Matching Guide). */
  embedded?: boolean;
  /** Optional override eyebrow, heading, and subtitle (defaults to t.home.jewelleryTrio). */
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  sectionId?: string;
}

export const JewelleryCollectionsTrio: React.FC<JewelleryCollectionsTrioProps> = ({
  embedded = false,
  eyebrow,
  heading,
  subtitle,
  sectionId = 'jewellery-collections',
}) => {
  const { t, localizeHref } = useLanguage();
  const trio = t.home.jewelleryTrio;

  const cards = [
    {
      id: 'trendy-ad',
      href: localizeHref('/american-diamond-jewellery').to,
      imageUrl: CLOUDINARY_MEDIA.adj006RedNecklaceModel,
      title: trio.cards.ad.title,
      subtitle: trio.cards.ad.subtitle,
      ctaLabel: trio.cards.ad.ctaLabel,
      imageAlt: trio.cards.ad.imageAlt,
    },
    {
      id: 'gold-plated',
      href: localizeHref('/gold-plated-jewellery').to,
      imageUrl: CLOUDINARY_MEDIA.glj008CreamBeadFloralNecklaceSet,
      title: trio.cards.goldPlated.title,
      subtitle: trio.cards.goldPlated.subtitle,
      ctaLabel: trio.cards.goldPlated.ctaLabel,
      imageAlt: trio.cards.goldPlated.imageAlt,
    },
    {
      id: 'oxidized',
      href: localizeHref('/oxidized-jewellery').to,
      imageUrl: CLOUDINARY_MEDIA.oxj002TealRedGeometricModel,
      title: trio.cards.oxidized.title,
      subtitle: trio.cards.oxidized.subtitle,
      ctaLabel: trio.cards.oxidized.ctaLabel,
      imageAlt: trio.cards.oxidized.imageAlt,
    },
  ];

  const innerContent = (
    <>
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-8">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
          {eyebrow ?? trio.eyebrow}
        </p>
        <h2
          id={`${sectionId}-heading`}
          className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] tracking-tight"
        >
          {heading ?? trio.heading}
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed font-light">
          {subtitle ?? trio.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {cards.map((card) => (
          <Link
            key={card.id}
            to={card.href}
            data-jewellery-card={card.id}
            className="group flex flex-col bg-white rounded-2xl border border-[#C5A059]/35 hover:border-[#C5A059] shadow-2xs hover:shadow-md transition-all overflow-hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059]"
          >
            <div className="relative aspect-square w-full bg-[#FAF7F2] p-2 sm:p-2.5 border-b border-[#C5A059]/20 overflow-hidden">
              <img
                src={card.imageUrl}
                srcSet={getResponsiveSrcSetWith1200(card.imageUrl)}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 30vw, 360px"
                alt={card.imageAlt}
                width={1254}
                height={1254}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] group-hover:text-[#6B1224] transition-colors leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {card.subtitle}
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0F2C27] group-hover:text-[#85621E] transition-colors pt-1">
                <span>{card.ctaLabel}</span>
                <ChevronRight
                  className="w-4 h-4 text-[#C5A059] transition-transform group-hover:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-5 text-center text-[11px] sm:text-xs text-[#0F2C27]/75 italic max-w-2xl mx-auto leading-relaxed">
        {trio.illustrativeNote}
      </p>
    </>
  );

  if (embedded) {
    return (
      <div
        id={sectionId}
        className="mt-8 pt-6 border-t border-[#C5A059]/25"
        aria-labelledby={`${sectionId}-heading`}
      >
        {innerContent}
      </div>
    );
  }

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="py-8 md:py-12 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {innerContent}
      </div>
    </section>
  );
};
