import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, ExternalLink } from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  getResolvedGoogleReviewUrl,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { getCopyrightYear } from '../config/promotions';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const footerCopy = t.chrome.footer;

  const footerWhatsAppHref = buildWhatsAppUrl({
    language,
    enquiryType: 'general',
    buttonPlacement: 'footer',
    customMessage: getLocalizedWhatsAppMessages(language).footerGeneral,
  });

  const googleReviewUrl = getResolvedGoogleReviewUrl();

  const homeTarget = localizeHref('/');
  const collectionsTarget = localizeHref('/collections');
  const sareesTarget = localizeHref('/traditional-indian-sarees');
  const bengaliSareesTarget = localizeHref('/bengali-sarees');
  const weddingGuestSareesTarget = localizeHref('/wedding-guest-sarees');
  const festiveSareesTarget = localizeHref('/festive-sarees');
  const matchingGuideTarget = localizeHref('/saree-jewellery-matching-guide');
  const kurtisTarget = localizeHref('/kurtis');
  const cottonKurtisTarget = localizeHref('/cotton-kurtis');
  const adTarget = localizeHref('/american-diamond-jewellery');
  const goldPlatedTarget = localizeHref('/gold-plated-jewellery');
  const oxidizedTarget = localizeHref('/oxidized-jewellery');
  const styleTarget = localizeHref('/style-with-sutapa');
  const uniqueTarget = localizeHref('/unique-collection');
  const inspirationTarget = localizeHref('/our-inspiration');
  const visitTarget = localizeHref('/visit-us');
  const delhiNcrGuideTarget = localizeHref('/delhi-ncr-shopping-delivery');
  const contactTarget = localizeHref('/contact-us');
  const privacyPolicyTarget = localizeHref('/privacy-policy');

  return (
    <footer className="bg-[#0B201B] text-[#FAF7F2] border-t-4 border-[#C5A059] pt-8 pb-20 md:pt-10 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 pb-6 md:pb-8 border-b border-[#C5A059]/30">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-2">
            <div className="flex items-center space-x-3">
              <div className="h-9 w-auto flex items-center justify-center">
                <img
                  src={siteConfig.logoUrl}
                  alt="SUJOG Boutique logo"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-cinzel text-2xl sm:text-3xl font-bold tracking-wider text-[#FAF7F2]">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="font-bengali text-sm sm:text-base text-[#C5A059]">
              {siteConfig.bengaliTagline}
            </p>
            <p className="text-xs text-gray-300 italic font-light">
              &ldquo;{t.brand.englishTagline}&rdquo;
            </p>
          </div>

          {/* Store Address */}
          <div className="space-y-2.5">
            <p className="font-serif text-base sm:text-lg font-semibold text-[#C5A059] tracking-wide border-b border-[#C5A059]/20 pb-1">
              {footerCopy.addressTitle}
            </p>
            <a
              href={getResolvedGoogleMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('directions_click', {
                  page_path: location.pathname,
                  button_placement: 'footer',
                  link_destination: 'maps',
                })
              }
              className="flex items-start space-x-2 text-xs text-gray-300 leading-relaxed hover:text-[#C5A059] transition-colors group"
            >
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span>{siteConfig.address.fullText}</span>
            </a>
            <p className="text-xs text-gray-300">
              <strong className="text-gray-200">{footerCopy.hoursLabel}</strong>{' '}
              {footerCopy.openingHoursText}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-2.5 md:col-span-2">
            <p className="font-serif text-base sm:text-lg font-semibold text-[#C5A059] tracking-wide border-b border-[#C5A059]/20 pb-1">
              {footerCopy.quickLinksTitle}
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-300">
              <li>
                <Link to={homeTarget.to} className="hover:text-[#C5A059] transition-colors inline-block py-0.5">
                  {footerCopy.links.home}
                </Link>
              </li>
              <li>
                <Link to={collectionsTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.collections}
                </Link>
              </li>
              <li>
                <Link to={sareesTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.traditionalSarees}
                </Link>
              </li>
              <li>
                <Link to={bengaliSareesTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.bengaliSarees}{' '}
                  {bengaliSareesTarget.isEnglishOnlyDestination &&
                    !footerCopy.links.bengaliSarees.includes(t.brand.englishNoteTag) && (
                      <span className="text-[10px] text-gray-300">({t.brand.englishNoteTag})</span>
                    )}
                </Link>
              </li>
              <li>
                <Link to={weddingGuestSareesTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.weddingGuestSarees}
                </Link>
              </li>
              <li>
                <Link to={festiveSareesTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.festiveSarees}
                </Link>
              </li>
              <li>
                <Link to={kurtisTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.kurtis}
                </Link>
              </li>
              <li>
                <Link to={cottonKurtisTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.cottonKurtis}{' '}
                  {cottonKurtisTarget.isEnglishOnlyDestination &&
                    !footerCopy.links.cottonKurtis.includes(t.brand.englishNoteTag) && (
                      <span className="text-[10px] text-gray-300">({t.brand.englishNoteTag})</span>
                    )}
                </Link>
              </li>
              <li>
                <Link to={adTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.adJewellery}
                </Link>
              </li>
              <li>
                <Link to={goldPlatedTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.goldPlatedJewellery}
                </Link>
              </li>
              <li>
                <Link to={oxidizedTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.oxidizedJewellery}
                </Link>
              </li>
              <li>
                <Link to={matchingGuideTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.sareeJewelleryGuide}
                </Link>
              </li>
              <li>
                <Link to={styleTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.styleWithSutapa}{' '}
                  {styleTarget.isEnglishOnlyDestination &&
                    !footerCopy.links.styleWithSutapa.includes(t.brand.englishNoteTag) && (
                      <span className="text-[10px] text-gray-300">({t.brand.englishNoteTag})</span>
                    )}
                </Link>
              </li>
              <li>
                <Link to={uniqueTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.uniqueCollection}{' '}
                  {uniqueTarget.isEnglishOnlyDestination &&
                    !footerCopy.links.uniqueCollection.includes(t.brand.englishNoteTag) && (
                      <span className="text-[10px] text-gray-300">({t.brand.englishNoteTag})</span>
                    )}
                </Link>
              </li>
              <li>
                <Link to={uniqueTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.newArrivals}
                </Link>
              </li>
              <li>
                <Link to={inspirationTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.inspiration}{' '}
                  {inspirationTarget.isEnglishOnlyDestination &&
                    !footerCopy.links.inspiration.includes(t.brand.englishNoteTag) && (
                      <span className="text-[10px] text-gray-300">({t.brand.englishNoteTag})</span>
                    )}
                </Link>
              </li>
              <li>
                <Link to={visitTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.visitUs}
                </Link>
              </li>
              <li>
                <Link
                  to={delhiNcrGuideTarget.to}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  {footerCopy.links.delhiNcrGuide}
                </Link>
              </li>
              <li>
                <Link to={contactTarget.to} className="hover:text-[#C5A059] transition-colors">
                  {footerCopy.links.contactUs}{' '}
                  {contactTarget.isEnglishOnlyDestination &&
                    !footerCopy.links.contactUs.includes(t.brand.englishNoteTag) && (
                      <span className="text-[10px] text-gray-300">({t.brand.englishNoteTag})</span>
                    )}
                </Link>
              </li>
              <li>
                <Link
                  to={privacyPolicyTarget.to}
                  className="hover:text-[#C5A059] transition-colors inline-block py-0.5"
                >
                  {footerCopy.links.privacyPolicy}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-gray-300 underline decoration-dotted py-1"
                >
                  {footerCopy.links.privacySettings}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Socials */}
          <div className="space-y-2.5">
            <p className="font-serif text-base sm:text-lg font-semibold text-[#C5A059] tracking-wide border-b border-[#C5A059]/20 pb-1">
              {footerCopy.getInTouchTitle}
            </p>
            <div className="space-y-2 text-xs text-gray-300">
              <a
                href={footerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${footerCopy.whatsappPrefix} ${siteConfig.whatsapp}`}
                onClick={() =>
                  trackConversionEvent('whatsapp_click', {
                    page_path: location.pathname,
                    button_placement: 'footer',
                    enquiry_type: 'general',
                    link_destination: 'whatsapp',
                  })
                }
                className="inline-flex items-center space-x-2 text-[#86EFAC] hover:text-white font-semibold py-1 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  {footerCopy.whatsappPrefix} {siteConfig.whatsapp}
                </span>
              </a>

              <a
                href={`tel:${siteConfig.phoneRaw}`}
                aria-label={`${footerCopy.phonePrefix} ${siteConfig.phone}`}
                onClick={() =>
                  trackConversionEvent('phone_click', {
                    page_path: location.pathname,
                    button_placement: 'footer',
                    link_destination: 'telephone',
                  })
                }
                className="flex items-center space-x-2 hover:text-[#C5A059] py-0.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>
                  {footerCopy.phonePrefix} {siteConfig.phone}
                </span>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center space-x-2 hover:text-[#C5A059] py-0.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{siteConfig.email}</span>
              </a>

              {googleReviewUrl && (
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={footerCopy.googleReviewLink}
                  onClick={() =>
                    trackConversionEvent('google_review_click', {
                      page_path: location.pathname,
                      button_placement: 'footer',
                      link_destination: 'google_review',
                    })
                  }
                  className="inline-flex items-center space-x-1.5 text-gray-300 hover:text-[#C5A059] pt-1 transition-colors underline decoration-dotted underline-offset-4"
                >
                  <span>{footerCopy.googleReviewLink}</span>
                  <ExternalLink className="w-3 h-3 text-[#C5A059]" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                onClick={() =>
                  trackConversionEvent('youtube_click', {
                    page_path: location.pathname,
                    button_placement: 'footer',
                    social_platform: 'youtube',
                    link_destination: 'youtube',
                  })
                }
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#2D2A26] rounded-full text-[#C5A059] hover:bg-[#6B1224] hover:text-white transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                onClick={() =>
                  trackConversionEvent('instagram_click', {
                    page_path: location.pathname,
                    button_placement: 'footer',
                    social_platform: 'instagram',
                    link_destination: 'instagram',
                  })
                }
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#2D2A26] rounded-full text-[#C5A059] hover:bg-[#6B1224] hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                onClick={() =>
                  trackConversionEvent('facebook_click', {
                    page_path: location.pathname,
                    button_placement: 'footer',
                    social_platform: 'facebook',
                    link_destination: 'facebook',
                  })
                }
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#2D2A26] rounded-full text-[#C5A059] hover:bg-[#6B1224] hover:text-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.chrome.whatsappChannel.ariaLabel}
                title={t.chrome.whatsappChannel.shortLabel}
                onClick={() =>
                  trackConversionEvent('whatsapp_channel_click', {
                    page_path: location.pathname,
                    button_placement: 'footer',
                    social_platform: 'whatsapp_channel',
                    link_destination: 'whatsapp_channel',
                  })
                }
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#2D2A26] rounded-full text-[#C5A059] hover:bg-[#117A3E] hover:text-white transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
            <a
              href={siteConfig.socials.whatsappChannel}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.chrome.whatsappChannel.ariaLabel}
              onClick={() =>
                trackConversionEvent('whatsapp_channel_click', {
                  page_path: location.pathname,
                  button_placement: 'footer',
                  social_platform: 'whatsapp_channel',
                  link_destination: 'whatsapp_channel',
                })
              }
              className="inline-flex items-center space-x-1.5 text-xs text-gray-300 hover:text-[#C5A059] transition-colors underline decoration-dotted underline-offset-4"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>
                {t.chrome.whatsappChannel.followPrefix}{' '}
                <span className="font-cinzel font-semibold">SUJOG</span>{' '}
                {t.chrome.whatsappChannel.followSuffix}
              </span>
            </a>
          </div>
        </div>

        {/* Shipping & Payment Summary */}
        <div className="pt-4 pb-2 border-b border-[#C5A059]/20 text-center">
          <p className="text-xs text-gray-200 leading-relaxed">
            {footerCopy.shippingSummary}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-300">
          <p data-copyright-year={getCopyrightYear()}>
            © {getCopyrightYear()}{' '}
            <span className="font-cinzel font-semibold">SUJOG</span>.{' '}
            {footerCopy.copyrightSuffix}
          </p>
          <p className="mt-1.5 sm:mt-0 italic text-gray-300">
            {footerCopy.locationLine}
          </p>
        </div>
      </div>
    </footer>
  );
};
