import React, { useEffect, useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Pause, Play, Sparkles, Tag, Truck } from 'lucide-react';
import { siteConfig } from '../config';
import {
  ExpressMessageIcon,
  SujogExpressCampaignConfig,
} from '../config/promotions';
import { useActivePromotions } from '../config/useActivePromotions';
import { useLanguage } from '../i18n';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface SujogExpressProps {
  /** Optional custom campaign list; defaults to active entries from SUJOG_EXPRESS_CAMPAIGNS. */
  campaigns?: readonly SujogExpressCampaignConfig[];
  /** Optional speed preset for reuse across pages. */
  speed?: 'normal' | 'slow' | 'fast';
  /** 'overlay' floats inside hero bottom edge; 'inline' renders in its own band so banner artwork stays 100% unobstructed. */
  placement?: 'overlay' | 'inline';
  /** Optional extra wrapper classes. */
  className?: string;
}

function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return prefersReduced;
}

function renderMessageIcon(icon: ExpressMessageIcon) {
  switch (icon) {
    case 'shipping':
      return (
        <Truck
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] text-[#85621E] shrink-0"
          aria-hidden="true"
        />
      );
    case 'sale':
      return (
        <Tag
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] text-[#85621E] shrink-0"
          aria-hidden="true"
        />
      );
    case 'whatsapp':
      return (
        <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] text-[#128C7E] shrink-0" />
      );
    case 'sparkles':
    default:
      return (
        <Sparkles
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] text-[#85621E] shrink-0"
          aria-hidden="true"
        />
      );
  }
}

/** Wraps any occurrence of SUJOG in official Cinzel brand typography per brand rules. */
function renderBrandText(text: string): React.ReactNode {
  const parts = text.split(/(SUJOG)/g);
  return parts.map((part, idx) =>
    part === 'SUJOG' ? (
      <span key={idx} className="font-cinzel tracking-[0.06em]">
        SUJOG
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

/**
 * Vintage SUJOG delivery truck SVG facing LEFT (drives right → left).
 * Styled in signature dark emerald (#0F2C27), antique gold (#C5A059 / #E8D5A8),
 * warm ivory (#FAF7F2), and the real official SUJOG logo on the cargo medallion.
 */
const VintageExpressTruck: React.FC<{ clipId: string }> = ({ clipId }) => (
  <svg
    viewBox="0 0 164 78"
    className="w-[88px] h-[42px] sm:w-[118px] sm:h-[56px] lg:w-[146px] lg:h-[69px] block overflow-visible select-none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <clipPath id={clipId}>
        <circle cx="99" cy="34" r="15.5" />
      </clipPath>
    </defs>

    {/* Soft disappearing exhaust smoke puffs (trailing on the right behind tailpipe) */}
    <g className="sujog-express-smoke-group">
      <circle
        cx="151"
        cy="54"
        r="4.2"
        fill="#E8DFCA"
        stroke="#B5934D"
        strokeWidth="0.6"
        className="sujog-express-puff"
      />
      <circle
        cx="153"
        cy="52"
        r="5"
        fill="#FAF7F2"
        stroke="#B5934D"
        strokeWidth="0.65"
        className="sujog-express-puff sujog-express-puff-2"
      />
      <circle
        cx="150"
        cy="55"
        r="3.6"
        fill="#E2D5B7"
        stroke="#B5934D"
        strokeWidth="0.55"
        className="sujog-express-puff sujog-express-puff-3"
      />
    </g>

    {/* Subtle natural contact shadow directly under wheels (no road bar or strip) */}
    <ellipse cx="78" cy="70.5" rx="58" ry="2.6" fill="#061411" opacity="0.28" />

    {/* Bouncing truck body (wheels stay grounded) */}
    <g className="sujog-express-truck-body">
      {/* Rear exhaust tailpipe */}
      <path
        d="M140 56 L149 56 Q151 56 151 54.5"
        stroke="#85621E"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Gold roof luggage rail ornament */}
      <path
        d="M66 10 L132 10 Q135 10 135 13 L63 13 Q63 10 66 10 Z"
        fill="none"
        stroke="#C5A059"
        strokeWidth="1.6"
      />
      <line x1="78" y1="10" x2="78" y2="14" stroke="#C5A059" strokeWidth="1.4" />
      <line x1="99" y1="10" x2="99" y2="14" stroke="#C5A059" strokeWidth="1.4" />
      <line x1="120" y1="10" x2="120" y2="14" stroke="#C5A059" strokeWidth="1.4" />

      {/* Main vintage rounded cargo van body */}
      <path
        d="M55 14 L134 14 Q142 14 142 22 L142 54 Q142 58 138 58 L55 58 Z"
        fill="#0F2C27"
        stroke="#C5A059"
        strokeWidth="1.8"
      />

      {/* Decorative inner gold cargo trim frame */}
      <rect
        x="61"
        y="18.5"
        width="75"
        height="31"
        rx="5"
        fill="#133830"
        stroke="#C5A059"
        strokeWidth="1"
        strokeOpacity="0.7"
      />

      {/* Antique gold beltline pinstripe */}
      <line
        x1="15"
        y1="44.5"
        x2="141"
        y2="44.5"
        stroke="#E8D5A8"
        strokeWidth="1.6"
        strokeOpacity="0.88"
      />

      {/* Official SUJOG logo inside crisp ivory & gold medallion */}
      <circle
        cx="99"
        cy="34"
        r="17"
        fill="#FAF7F2"
        stroke="#C5A059"
        strokeWidth="2"
      />
      <circle
        cx="99"
        cy="34"
        r="15.2"
        fill="none"
        stroke="#0F2C27"
        strokeWidth="0.6"
        strokeOpacity="0.25"
      />
      <image
        href={siteConfig.logoUrl}
        x="83.5"
        y="18.5"
        width="31"
        height="31"
        preserveAspectRatio="xMidYMid meet"
        clipPath={`url(#${clipId})`}
      />

      {/* Cute brass front cab roof lantern */}
      <rect x="46" y="13.5" width="7" height="3.2" rx="1.5" fill="#E8D5A8" stroke="#85621E" strokeWidth="0.7" />

      {/* Rounded vintage cab facing LEFT */}
      <path
        d="M57 17 L41 17 Q32 17 28 28 L25 35 L16 37.5 Q12 39 12 44.5 L12 56 Q12 58 15 58 L57 58 Z"
        fill="#0F2C27"
        stroke="#C5A059"
        strokeWidth="1.8"
      />

      {/* Vintage windshield glass (soft warm ivory-sky sheen) */}
      <path
        d="M51 22 L40.5 22 Q34.5 22 31.5 30.5 L30.2 35.5 L51 35.5 Z"
        fill="#EFE6CE"
        stroke="#C5A059"
        strokeWidth="1.3"
      />
      {/* Diagonal glass reflection */}
      <path
        d="M37 23.5 L42 23.5 L35.5 34.5 L31.8 34.5 Z"
        fill="#FAF7F2"
        opacity="0.7"
      />

      {/* Cute side mirror */}
      <path d="M27.5 31 L22 29.5" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="21" cy="29.5" rx="2.2" ry="3" fill="#FAF7F2" stroke="#C5A059" strokeWidth="1" />

      {/* Cab door handle */}
      <line x1="47.5" y1="40.5" x2="52" y2="40.5" stroke="#E8D5A8" strokeWidth="1.8" strokeLinecap="round" />

      {/* Soft glowing headlight cone & vintage round headlamp */}
      <path
        d="M12 46 L1 41.5 L1 54 L12 50 Z"
        fill="#E8D5A8"
        opacity="0.32"
      />
      <ellipse cx="12.5" cy="48" rx="2.6" ry="3.6" fill="#FDE7A6" stroke="#C5A059" strokeWidth="1" />

      {/* Vintage curved radiator grille lines */}
      <line x1="15.5" y1="42" x2="15.5" y2="52" stroke="#C5A059" strokeWidth="1.2" opacity="0.85" />
      <line x1="18.2" y1="42" x2="18.2" y2="52" stroke="#C5A059" strokeWidth="1.2" opacity="0.85" />

      {/* Scalloped vintage wheel arches (gold trim) */}
      <path
        d="M23 58 A12.5 12.5 0 0 1 48 58"
        fill="#0A201C"
        stroke="#C5A059"
        strokeWidth="1.8"
      />
      <path
        d="M106 58 A12.5 12.5 0 0 1 131 58"
        fill="#0A201C"
        stroke="#C5A059"
        strokeWidth="1.8"
      />

      {/* Front & rear antique gold bumpers */}
      <rect x="8" y="54.2" width="12" height="4.2" rx="2" fill="#C5A059" />
      <rect x="137" y="54.2" width="9" height="4.2" rx="2" fill="#C5A059" />
      {/* Tail light */}
      <rect x="140.5" y="45" width="3" height="5.5" rx="1.2" fill="#C54E45" />
    </g>

    {/* Front rotating vintage wheel */}
    <g className="sujog-express-wheel">
      <circle cx="35.5" cy="59.5" r="10.2" fill="#1E2926" stroke="#0F2C27" strokeWidth="1" />
      <circle cx="35.5" cy="59.5" r="7" fill="#FAF7F2" stroke="#C5A059" strokeWidth="1.2" />
      <circle cx="35.5" cy="59.5" r="4.2" fill="#C5A059" />
      <line x1="35.5" y1="53" x2="35.5" y2="66" stroke="#0F2C27" strokeWidth="1.1" opacity="0.65" />
      <line x1="29" y1="59.5" x2="42" y2="59.5" stroke="#0F2C27" strokeWidth="1.1" opacity="0.65" />
      <circle cx="35.5" cy="59.5" r="1.9" fill="#0F2C27" />
    </g>

    {/* Rear rotating vintage wheel */}
    <g className="sujog-express-wheel">
      <circle cx="118.5" cy="59.5" r="10.2" fill="#1E2926" stroke="#0F2C27" strokeWidth="1" />
      <circle cx="118.5" cy="59.5" r="7" fill="#FAF7F2" stroke="#C5A059" strokeWidth="1.2" />
      <circle cx="118.5" cy="59.5" r="4.2" fill="#C5A059" />
      <line x1="118.5" y1="53" x2="118.5" y2="66" stroke="#0F2C27" strokeWidth="1.1" opacity="0.65" />
      <line x1="112" y1="59.5" x2="125" y2="59.5" stroke="#0F2C27" strokeWidth="1.1" opacity="0.65" />
      <circle cx="118.5" cy="59.5" r="1.9" fill="#0F2C27" />
    </g>
  </svg>
);

/** Braided antique-gold towing ropes linking the truck's rear bumper hitch to the banner pole grommets. */
const TowingRopes: React.FC = () => (
  <svg
    viewBox="0 0 44 62"
    preserveAspectRatio="none"
    className="sujog-express-rope relative z-10 w-[26px] h-[44px] sm:w-[34px] sm:h-[52px] lg:w-[44px] lg:h-[62px] -ml-[10px] sm:-ml-[13px] lg:-ml-[16px] -mr-[2px] mb-[6px] sm:mb-[8px] lg:mb-[10px] shrink-0 overflow-visible pointer-events-none"
    aria-hidden="true"
    focusable="false"
  >
    {/* Soft shadow under ropes for clarity across light/dark hero photos */}
    <path
      d="M2 53 Q23 32 43 11 M2 53 Q23 55 43 52"
      fill="none"
      stroke="#061411"
      strokeOpacity="0.28"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Upper braided towing rope */}
    <path
      d="M2 52 Q22 31 43 10"
      fill="none"
      stroke="#6B4E16"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path
      d="M2 52 Q22 31 43 10"
      fill="none"
      stroke="#F3DFAC"
      strokeWidth="1"
      strokeDasharray="3.2 2.4"
      strokeLinecap="round"
    />
    {/* Lower braided towing rope */}
    <path
      d="M2 52 Q22 54 43 51"
      fill="none"
      stroke="#6B4E16"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path
      d="M2 52 Q22 54 43 51"
      fill="none"
      stroke="#F3DFAC"
      strokeWidth="1"
      strokeDasharray="3.2 2.4"
      strokeLinecap="round"
    />
    {/* Brass hitch ring anchored directly onto truck's rear bumper */}
    <circle
      cx="2.2"
      cy="52"
      r="2.7"
      fill="#F3DFAC"
      stroke="#6B4E16"
      strokeWidth="1.25"
    />
  </svg>
);

/** Matching ivory & antique-gold forked swallowtail trailing pennant edge aligned with the waving silk borders. */
const BannerSwallowtail: React.FC<{ gradId: string }> = ({ gradId }) => (
  <svg
    viewBox="0 0 28 64"
    preserveAspectRatio="none"
    className="sujog-express-banner-tail relative z-0 w-[19px] h-[50px] sm:w-[23px] sm:h-[56px] lg:w-[27px] lg:h-[64px] -ml-[4px] shrink-0 block"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFDF9" />
        <stop offset="54%" stopColor="#FAF3E4" />
        <stop offset="100%" stopColor="#F1E6CE" />
      </linearGradient>
    </defs>
    {/* Extended left overlap (x=0..4) tucks invisibly behind wavy cloth edge so no gap ever opens */}
    <path
      d="M0 4 L27 4 L14.5 32 L27 60 L0 60 Z"
      fill={`url(#${gradId})`}
    />
    {/* Outer antique-gold woven border */}
    <path
      d="M0 4 L27 4 L14.5 32 L27 60 L0 60"
      fill="none"
      stroke="#C5A059"
      strokeWidth="2.1"
      strokeLinejoin="miter"
    />
    {/* Inner stitched antique-gold hairline border */}
    <path
      d="M0 6.2 L22.8 6.2 L11.5 32 L22.8 57.8 L0 57.8"
      fill="none"
      stroke="#85621E"
      strokeOpacity="0.28"
      strokeWidth="1"
    />
  </svg>
);

export const SujogExpress: React.FC<SujogExpressProps> = ({
  campaigns,
  speed = 'normal',
  placement = 'overlay',
  className = '',
}) => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const { activeExpressCampaigns } = useActivePromotions();
  const prefersReducedMotion = usePrefersReducedMotion();
  const rawId = useId();
  const safeDomId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const logoClipId = `sujog-express-logo-${safeDomId}`;
  const tailGradId = `sujog-express-tail-${safeDomId}`;

  const activeList = campaigns ?? activeExpressCampaigns;
  const count = activeList.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(false);

  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeCampaign = count > 0 ? activeList[safeIndex] : null;
  const expressCopy = t.home.hero.express;

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const handleVisibility = () => setIsPageHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Clamp index if a scheduled campaign expires while the page is open
  useEffect(() => {
    if (count > 0 && activeIndex >= count) {
      setActiveIndex(0);
    }
  }, [activeIndex, count]);

  const handleConvoyTripComplete = (
    event: React.AnimationEvent<HTMLDivElement>
  ) => {
    // Rotate strictly when the outer convoy finishes its complete right-to-left exit offscreen
    if (event.target !== event.currentTarget) return;
    if (
      event.animationName !== 'sujog-express-drive' &&
      event.animationName !== 'sujog-express-drive-mobile'
    ) {
      return;
    }
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  if (!activeCampaign) return null;

  const messageCopy = expressCopy.messages[activeCampaign.copyKey];
  const isMotionPaused = isPaused || isHovered || hasFocusWithin || isPageHidden;

  const speedClass =
    speed === 'slow'
      ? 'sujog-express-speed-slow'
      : speed === 'fast'
        ? 'sujog-express-speed-fast'
        : '';

  const stopTouch = (event: React.TouchEvent) => {
    event.stopPropagation();
  };

  const bannerInner = (
    <div className="flex items-center">
      {/* Leading antique-gold spreader pole with two brass rope grommets */}
      <div
        aria-hidden="true"
        className="sujog-express-banner-pole relative z-20 w-[4px] sm:w-[5px] h-[46px] sm:h-[52px] lg:h-[60px] rounded-full bg-gradient-to-r from-[#85621E] via-[#F3DFAC] to-[#85621E] border border-[#6B4E16]/70 shadow-[1px_1px_4px_rgba(6,20,17,0.3)] shrink-0"
      >
        <span className="absolute -left-[2px] top-[5px] sm:top-[6px] w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] rounded-full bg-[#FAF4E6] border-[1.5px] border-[#6B4E16]" />
        <span className="absolute -left-[2px] bottom-[5px] sm:bottom-[6px] w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] rounded-full bg-[#FAF4E6] border-[1.5px] border-[#6B4E16]" />
      </div>

      {/* Waving ivory silk-linen banner column: traveling sine-wave borders + rippling sheen + crisp text */}
      <div className="relative z-10 flex flex-col shrink-0 -ml-[1px]">
        {/* Top rippling antique-gold sine-wave edge */}
        <div
          aria-hidden="true"
          className="h-[8px] w-full overflow-hidden -mb-[1px] pointer-events-none"
        >
          <div className="sujog-express-fabric-edge-track sujog-express-fabric-edge-top h-[8px]" />
        </div>

        {/* Main ivory fabric body containing crisp, high-contrast campaign copy */}
        <div className="sujog-express-fabric flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 px-2.5 sm:px-3.5 lg:px-4 h-[36px] sm:h-[42px] lg:h-[50px]">
          <span className="relative z-10 shrink-0">
            {renderMessageIcon(activeCampaign.icon)}
          </span>

          <div className="relative z-10 flex flex-col justify-center text-left min-w-0">
            <span className="text-[9.5px] sm:text-[10.5px] lg:text-[12px] font-bold tracking-[0.04em] leading-[1.12] text-[#0F2C27] group-hover:text-[#128C7E] transition-colors whitespace-nowrap">
              {renderBrandText(messageCopy.title)}
            </span>
            {messageCopy.lines.map((line, lineIdx) => (
              <span
                key={lineIdx}
                className="text-[8.5px] sm:text-[9.5px] lg:text-[10.5px] font-semibold leading-[1.16] mt-[1px] text-[#173831] whitespace-nowrap"
              >
                {renderBrandText(line)}
              </span>
            ))}
          </div>

          <ChevronRight
            className="relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#85621E] shrink-0 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>

        {/* Bottom rippling antique-gold sine-wave edge */}
        <div
          aria-hidden="true"
          className="h-[8px] w-full overflow-hidden -mt-[1px] pointer-events-none"
        >
          <div className="sujog-express-fabric-edge-track sujog-express-fabric-edge-bottom h-[8px]" />
        </div>
      </div>

      {/* Independent fluttering swallowtail trailing edge */}
      <BannerSwallowtail gradId={tailGradId} />
    </div>
  );

  const bannerLinkClass =
    'sujog-express-banner-wave pointer-events-auto relative z-0 block mb-[4px] sm:mb-[6px] lg:mb-[8px] shrink-0 group cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-xs';

  const renderTowedBanner = () => {
    if (activeCampaign.actionType === 'route' && activeCampaign.routePath) {
      const target = localizeHref(activeCampaign.routePath);
      return (
        <Link
          key={activeCampaign.id}
          to={target.to}
          aria-label={messageCopy.ariaLabel}
          data-express-campaign={activeCampaign.id}
          onTouchStart={stopTouch}
          onTouchMove={stopTouch}
          onTouchEnd={stopTouch}
          className={bannerLinkClass}
        >
          {bannerInner}
        </Link>
      );
    }

    const waHref = buildWhatsAppUrl({
      language,
      enquiryType: activeCampaign.enquiryType,
      buttonPlacement: 'sujog_express',
      categoryId: activeCampaign.categoryId,
      customMessage: messageCopy.whatsappMessage,
    });

    return (
      <a
        key={activeCampaign.id}
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={messageCopy.ariaLabel}
        data-express-campaign={activeCampaign.id}
        onTouchStart={stopTouch}
        onTouchMove={stopTouch}
        onTouchEnd={stopTouch}
        onClick={() =>
          trackConversionEvent('whatsapp_click', {
            page_path: location.pathname,
            button_placement: 'sujog_express',
            enquiry_type: activeCampaign.enquiryType,
            gallery_image_id: activeCampaign.batchCode ?? activeCampaign.id,
            product_category: activeCampaign.productCategory,
            category_id: activeCampaign.categoryId,
            link_destination: 'whatsapp',
          })
        }
        className={bannerLinkClass}
      >
        {bannerInner}
      </a>
    );
  };

  return (
    <div
      role="region"
      aria-label={expressCopy.regionAria}
      data-sujog-express="true"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHasFocusWithin(false);
        }
      }}
      className={`sujog-express-overlay ${
        placement === 'inline'
          ? 'relative w-full h-[62px] sm:h-[74px] lg:h-[82px] bg-[#0B221E] border-t border-[#C5A059]/30 flex items-center'
          : 'pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[70px] sm:h-[88px] lg:h-[106px] bg-transparent'
      } overflow-hidden ${speedClass} ${
        isMotionPaused ? 'sujog-express-paused' : ''
      } ${className}`}
    >
      {placement === 'inline' && !prefersReducedMotion && (
        <div className="shrink-0 h-full flex items-center px-1.5 sm:px-2.5 bg-[#0B221E] border-r border-[#C5A059]/25 z-20">
          <button
            type="button"
            data-pause-control="express"
            onTouchStart={stopTouch}
            onTouchMove={stopTouch}
            onTouchEnd={stopTouch}
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={isPaused ? expressCopy.playAria : expressCopy.pauseAria}
            title={isPaused ? expressCopy.playAria : expressCopy.pauseAria}
            className="pointer-events-auto group/pause inline-flex items-center justify-center min-w-11 h-11 rounded-full bg-transparent cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
          >
            <span className="inline-flex items-center justify-center gap-1 h-7 px-2.5 rounded-full border border-[#E8D5A8]/65 bg-[#0F2C27] group-hover/pause:bg-[#133830] text-[#FAF7F2] transition-colors">
              <Truck className="hidden sm:inline-block w-3 h-3 text-[#E8D5A8] shrink-0" aria-hidden="true" />
              {isPaused ? (
                <Play className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
              ) : (
                <Pause className="w-3 h-3 shrink-0" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      )}

      {/* Single transparent animated convoy: truck, braided ropes, and waving fabric banner travel together */}
      <div
        className={
          placement === 'inline'
            ? 'relative flex-1 min-w-0 h-full overflow-hidden'
            : 'contents'
        }
      >
        <div
          data-express-convoy="true"
          data-express-truck="true"
          onAnimationIteration={handleConvoyTripComplete}
          className={`sujog-express-convoy absolute ${
            placement === 'inline'
              ? 'bottom-[2px] sm:bottom-[4px] lg:bottom-[4px]'
              : 'bottom-[3px] sm:bottom-[5px] lg:bottom-[8px]'
          } left-0 flex items-end whitespace-nowrap drop-shadow-[0_4px_10px_rgba(6,20,17,0.4)]`}
        >
          <div className="relative z-20 shrink-0 pointer-events-none mb-[4px] sm:mb-[6px] lg:mb-[8px]">
            <VintageExpressTruck clipId={logoClipId} />
          </div>
          <TowingRopes />
          {renderTowedBanner()}
        </div>
      </div>

      {/* Subtle translucent pause/play control clearly tied to SUJOG Express (overlay placement only; inline uses dedicated left dock) */}
      {placement !== 'inline' && !prefersReducedMotion && (
        <button
          type="button"
          data-pause-control="express"
          onTouchStart={stopTouch}
          onTouchMove={stopTouch}
          onTouchEnd={stopTouch}
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={isPaused ? expressCopy.playAria : expressCopy.pauseAria}
          title={isPaused ? expressCopy.playAria : expressCopy.pauseAria}
          className="pointer-events-auto group/pause absolute left-0.5 sm:left-2 bottom-0.5 sm:bottom-1.5 z-30 inline-flex items-center justify-center min-w-11 h-11 rounded-full bg-transparent cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
        >
          <span className="inline-flex items-center justify-center gap-1 h-6 sm:h-7 px-1.5 sm:px-2.5 rounded-full border border-[#E8D5A8]/65 bg-[#0F2C27]/60 group-hover/pause:bg-[#0F2C27]/85 text-[#FAF7F2] backdrop-blur-[2px] transition-colors">
            <Truck className="hidden sm:inline-block w-3 h-3 text-[#E8D5A8] shrink-0" aria-hidden="true" />
            {isPaused ? (
              <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current shrink-0" aria-hidden="true" />
            ) : (
              <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
            )}
          </span>
        </button>
      )}
    </div>
  );
};
