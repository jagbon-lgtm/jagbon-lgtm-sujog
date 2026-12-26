import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Heart, Quote, ArrowRight, Compass } from 'lucide-react';
import { useLanguage } from '../i18n';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getRouteSEO } from '../seo/seoConfig';
import { trackConversionEvent } from '../utils/conversionEvents';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import { FOUNDER_BOUTIQUE_PHOTO } from '../data/boutiqueAssets';

import thakurImg from '../assets/images/Sree Sree Thakur Anukulchandra.jpg';
import acharyadevImg from '../assets/images/Sree Sree Acharyadev.jpeg';

export const OurInspiration: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const pageCopy = t.ourInspiration;

  const routeSeo =
    getRouteSEO(location.pathname) || getRouteSEO('/our-inspiration');
  const collectionsTarget = localizeHref('/collections');
  const visitTarget = localizeHref('/visit-us');
  const whatsappMessages = getLocalizedWhatsAppMessages(language);
  const suffixGap = (text?: string) =>
    !text || /^[.,;:!?)\-–]/.test(text) ? '' : ' ';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#2D3748]">

      {/* Hero Header Banner */}
      <section className="relative bg-[#0F2C27] text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b-4 border-[#C5A059]">
        {/* Subtle Background Ornamentation */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          <Breadcrumbs
            items={routeSeo?.breadcrumbs || []}
            variant="dark"
          />
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#0B201B]/80 border border-[#C5A059]/50 text-[#F3D89B] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
            <span>{pageCopy.hero.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            {pageCopy.hero.h1}
          </h1>

          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            {pageCopy.hero.subtitlePrefix}{' '}
            <span className="font-cinzel font-semibold text-[#C5A059]">SUJOG</span>
            {suffixGap(pageCopy.hero.subtitleSuffix)}
            {pageCopy.hero.subtitleSuffix}
          </p>
        </div>
      </section>

      {/* Main Inspiration Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">

        {/* SECTION 1: Inspired by Sree Sree Thakur Anukulchandra */}
        <section className="bg-white rounded-3xl border border-[#C5A059]/30 p-6 sm:p-10 lg:p-12 shadow-md hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Image Box */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group w-full max-w-sm">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-[#C5A059] to-[#0F2C27] rounded-2xl blur-xs opacity-40 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative bg-[#FAF7F2] p-3 rounded-2xl border border-[#C5A059]/40 shadow-md">
                  <img
                    src={thakurImg}
                    alt={pageCopy.thakurSection.imageAlt}
                    width={720}
                    height={704}
                    className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-sm"
                    loading="eager"
                  />
                  <div className="mt-3 text-center">
                    <span className="font-serif text-sm font-bold text-[#0F2C27] block">
                      {pageCopy.thakurSection.captionName}
                    </span>
                    <span className="text-[11px] text-[#85621E] font-semibold block">
                      {pageCopy.thakurSection.captionSubtitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#85621E] uppercase tracking-widest">
                <Heart className="w-4 h-4 text-[#6B1224]" />
                <span>{pageCopy.thakurSection.eyebrow}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] leading-tight border-b border-[#C5A059]/20 pb-3">
                {pageCopy.thakurSection.heading}
              </h2>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {pageCopy.thakurSection.paragraph1Prefix ? (
                  <>{pageCopy.thakurSection.paragraph1Prefix}{' '}</>
                ) : null}
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>{' '}
                {pageCopy.thakurSection.paragraph1BodyA}{' '}
                <em className="font-serif text-[#0F2C27] font-semibold">
                  {pageCopy.thakurSection.kutirTerm}
                </em>{' '}
                {pageCopy.thakurSection.paragraph1BodyB}{' '}
                <em className="font-serif text-[#0F2C27] font-semibold">
                  {pageCopy.thakurSection.shilpaTerm}
                </em>{' '}
                {pageCopy.thakurSection.paragraph1BodyC}
              </p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed bg-[#FAF7F2] p-4 rounded-xl border-l-4 border-[#C5A059]">
                {pageCopy.thakurSection.paragraph2Prefix}{' '}
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>{' '}
                {pageCopy.thakurSection.paragraph2Suffix}
              </p>
            </div>

          </div>
        </section>


        {/* SECTION 2: A Blessing That Became Our Guiding Light */}
        <section className="bg-white rounded-3xl border border-[#C5A059]/30 p-6 sm:p-10 lg:p-12 shadow-md hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Text Content (Left on desktop) */}
            <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#85621E] uppercase tracking-widest">
                <Compass className="w-4 h-4 text-[#0F2C27]" />
                <span>{pageCopy.acharyadevSection.eyebrow}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] leading-tight border-b border-[#C5A059]/20 pb-3">
                {pageCopy.acharyadevSection.heading}
              </h2>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {pageCopy.acharyadevSection.paragraph1Prefix ? (
                  <>{pageCopy.acharyadevSection.paragraph1Prefix}{' '}</>
                ) : null}
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>
                {suffixGap(pageCopy.acharyadevSection.paragraph1Suffix)}
                {pageCopy.acharyadevSection.paragraph1Suffix}
              </p>

              {/* Verbatim Quote Highlight Box */}
              <div className="relative bg-[#0F2C27] text-white p-5 sm:p-6 rounded-2xl border-l-4 border-[#C5A059] shadow-inner my-4 space-y-2">
                <Quote className="w-8 h-8 text-[#C5A059]/40 absolute top-3 right-3" />
                <p
                  lang="en"
                  className="font-serif text-lg sm:text-xl text-[#C5A059] italic font-semibold leading-snug pr-8"
                >
                  {pageCopy.acharyadevSection.verbatimQuote}
                </p>
                {pageCopy.acharyadevSection.quoteAttributionNote && (
                  <p className="text-xs text-gray-200 font-light">
                    {pageCopy.acharyadevSection.quoteAttributionNote}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {pageCopy.acharyadevSection.paragraph2Prefix}{' '}
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>
                {suffixGap(pageCopy.acharyadevSection.paragraph2Suffix)}
                {pageCopy.acharyadevSection.paragraph2Suffix}
              </p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {pageCopy.acharyadevSection.paragraph3Prefix}{' '}
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>
                {suffixGap(pageCopy.acharyadevSection.paragraph3Suffix)}
                {pageCopy.acharyadevSection.paragraph3Suffix}
              </p>

              <p className="text-sm sm:text-base text-gray-800 leading-relaxed bg-[#FAF7F2] p-4 rounded-xl border border-[#C5A059]/30 font-medium">
                {pageCopy.acharyadevSection.paragraph4Prefix ? (
                  <>{pageCopy.acharyadevSection.paragraph4Prefix}{' '}</>
                ) : null}
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>
                {suffixGap(pageCopy.acharyadevSection.paragraph4Suffix)}
                {pageCopy.acharyadevSection.paragraph4Suffix}
              </p>
            </div>

            {/* Image Box (Right on desktop) */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="relative group w-full max-w-sm">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-[#0F2C27] to-[#C5A059] rounded-2xl blur-xs opacity-40 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative bg-[#FAF7F2] p-3 rounded-2xl border border-[#C5A059]/40 shadow-md">
                  <img
                    src={acharyadevImg}
                    alt={pageCopy.acharyadevSection.imageAlt}
                    width={411}
                    height={486}
                    className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-sm"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="mt-3 text-center">
                    <span className="font-serif text-sm font-bold text-[#0F2C27] block">
                      {pageCopy.acharyadevSection.captionName}
                    </span>
                    <span className="text-[11px] text-[#85621E] font-semibold block">
                      {pageCopy.acharyadevSection.captionSubtitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 3: Meet Sutapa, the Woman Behind SUJOG (Exclusive SJ-SUT-001 placement) */}
        <section
          id="founder"
          aria-labelledby="founder-section-heading"
          className="bg-white rounded-3xl border border-[#C5A059]/35 p-6 sm:p-10 lg:p-12 shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <figure className="w-full max-w-sm bg-[#FAF7F2] p-3 rounded-2xl border border-[#C5A059]/45 shadow-sm">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={FOUNDER_BOUTIQUE_PHOTO.imageUrl}
                    srcSet={getResponsiveSrcSetWith1200(
                      FOUNDER_BOUTIQUE_PHOTO.imageUrl
                    )}
                    sizes="(max-width: 639px) 84vw, (max-width: 1023px) 360px, 360px"
                    alt={pageCopy.founderSection.imageAlt}
                    width={FOUNDER_BOUTIQUE_PHOTO.width}
                    height={FOUNDER_BOUTIQUE_PHOTO.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain object-center"
                  />
                </div>
                <figcaption className="mt-3 text-center space-y-0.5">
                  <span className="font-serif text-base font-bold text-[#0F2C27] block">
                    {pageCopy.founderSection.name}
                  </span>
                  <span className="text-xs text-[#85621E] font-semibold block">
                    {pageCopy.founderSection.designationPrefix}{' '}
                    <span className="font-cinzel font-bold text-[#0F2C27]">
                      SUJOG
                    </span>{' '}
                    {pageCopy.founderSection.designationSuffix}
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold text-[#85621E] uppercase tracking-[0.2em]">
                {pageCopy.founderSection.eyebrow}
              </p>

              <h2
                id="founder-section-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] leading-tight border-b border-[#C5A059]/25 pb-3"
              >
                {pageCopy.founderSection.headingPrefix}{' '}
                <span className="font-cinzel">SUJOG</span>
                {suffixGap(pageCopy.founderSection.headingSuffix)}
                {pageCopy.founderSection.headingSuffix}
              </h2>

              <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                {pageCopy.founderSection.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx}>
                    {paragraph.includes('SUJOG')
                      ? paragraph.split('SUJOG').map((part, pIdx, arr) => (
                          <React.Fragment key={pIdx}>
                            {part}
                            {pIdx < arr.length - 1 && (
                              <span className="font-cinzel font-semibold text-[#0F2C27]">
                                SUJOG
                              </span>
                            )}
                          </React.Fragment>
                        ))
                      : paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  label={pageCopy.founderSection.whatsappBtn}
                  ariaLabel={pageCopy.founderSection.whatsappAria}
                  message={whatsappMessages.founderConsultation}
                  enquiryType="founder_consultation"
                  buttonPlacement="inspiration_founder"
                  variant="primary"
                  className="w-full sm:w-auto px-6 py-3 text-sm whitespace-nowrap"
                  iconClassName="w-5 h-5 shrink-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Call to Action */}
        <div className="bg-[#0F2C27] text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 border-2 border-[#C5A059]/40 shadow-xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A059]">
            {pageCopy.bottomCta.headingPrefix ? (
              <>{pageCopy.bottomCta.headingPrefix}{' '}</>
            ) : null}
            <span className="font-cinzel font-bold text-white">SUJOG</span>
            {suffixGap(pageCopy.bottomCta.headingSuffix)}
            {pageCopy.bottomCta.headingSuffix}
          </h2>
          <p className="text-sm text-gray-200 max-w-xl mx-auto font-light">
            {pageCopy.bottomCta.subtitle}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={collectionsTarget.to}
              className="inline-flex items-center space-x-2 bg-[#C5A059] hover:bg-[#B08C45] text-[#0F2C27] px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-lg"
            >
              <span>{pageCopy.bottomCta.exploreBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={visitTarget.to}
              onClick={() =>
                trackConversionEvent('visit_store_click', {
                  page_path: location.pathname,
                  page_language: language,
                  button_placement: 'inspiration_cta',
                  link_destination: 'visit_store',
                })
              }
              className="inline-flex items-center space-x-2 bg-transparent hover:bg-white/10 text-white border border-white/40 px-6 py-3 rounded-xl font-medium text-sm tracking-wide transition-all"
            >
              <span>{pageCopy.bottomCta.visitBtn}</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
