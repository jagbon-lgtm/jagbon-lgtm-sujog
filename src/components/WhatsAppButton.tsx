import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  cleanCategoryName,
  WhatsAppEnquiryContext,
} from '../utils/whatsapp';
import {
  ButtonPlacement,
  ConversionEnquiryType,
  trackConversionEvent,
  YouTubePlaylistType,
} from '../utils/conversionEvents';

export type WhatsAppButtonVariant = 'primary' | 'secondary' | 'subtle' | 'card';

interface WhatsAppButtonProps {
  label: string;
  ariaLabel?: string;
  message?: string;
  enquiryType?: ConversionEnquiryType;
  buttonPlacement: ButtonPlacement;
  productId?: string;
  productName?: string;
  productCode?: string;
  categoryId?: string;
  categoryName?: string;
  productUrl?: string;
  videoId?: string;
  videoTitle?: string;
  videoTopic?: string;
  playlistType?: YouTubePlaylistType;
  videoPosition?: number;
  watchUrl?: string;
  galleryImageId?: string;
  weddingOccasion?: string;
  festivalId?: string;
  productCategory?: string;
  stylingTopic?: string;
  selectedColour?: string;
  fabricCategory?: string;
  variant?: WhatsAppButtonVariant;
  className?: string;
  iconClassName?: string;
  showWhatsAppBadge?: boolean;
  onAdditionalTrack?: () => void;
}

const VARIANT_CLASSES: Record<WhatsAppButtonVariant, string> = {
  primary:
    'bg-[#117A3E] hover:bg-[#0D6231] text-white border border-[#0D6231] shadow-md hover:shadow-lg',
  secondary:
    'bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#14532D] border border-[#16A34A]/40 shadow-2xs',
  subtle:
    'bg-white hover:bg-[#F0FDF4] text-[#14532D] border border-[#16A34A]/35 shadow-2xs',
  card:
    'bg-[#117A3E] hover:bg-[#0D6231] text-white border border-[#0D6231] shadow-xs',
};

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  label,
  ariaLabel,
  message,
  enquiryType = 'general' as ConversionEnquiryType,
  buttonPlacement,
  productId,
  productName,
  productCode,
  categoryId,
  categoryName,
  productUrl,
  videoId,
  videoTitle,
  videoTopic,
  playlistType,
  videoPosition,
  watchUrl,
  galleryImageId,
  weddingOccasion,
  festivalId,
  productCategory,
  stylingTopic,
  selectedColour,
  fabricCategory,
  variant = 'primary',
  className = '',
  iconClassName = 'w-4 h-4 shrink-0',
  showWhatsAppBadge = false,
  onAdditionalTrack,
}) => {
  const location = useLocation();
  const { language } = useLanguage();

  const resolvedVideoId =
    videoId ||
    (watchUrl ? watchUrl.match(/[?&]v=([A-Za-z0-9_-]{11})/)?.[1] : undefined);

  const context: WhatsAppEnquiryContext = {
    language,
    enquiryType,
    buttonPlacement,
    productId,
    productName,
    productCode,
    categoryId,
    categoryName,
    productUrl,
    videoId: resolvedVideoId,
    videoTitle,
    videoTopic,
    watchUrl,
    pagePath: location.pathname,
    customMessage: message,
  };

  const href = buildWhatsAppUrl(context);
  const resolvedAriaLabel = ariaLabel || `${label} (WhatsApp)`;

  const handleClick = () => {
    trackConversionEvent('whatsapp_click', {
      page_path: location.pathname,
      button_placement: buttonPlacement,
      product_id: productId,
      product_name: productName,
      category_id: categoryId,
      category_name: categoryName ? cleanCategoryName(categoryName) : undefined,
      video_id: context.videoId,
      video_title: videoTitle,
      playlist_type: playlistType,
      video_position: videoPosition,
      gallery_image_id: galleryImageId,
      wedding_occasion: weddingOccasion,
      festival_id: festivalId,
      product_category: productCategory,
      styling_topic: stylingTopic,
      selected_colour: selectedColour,
      fabric_category: fabricCategory,
      enquiry_type: enquiryType,
      link_destination: 'whatsapp',
    });
    if (onAdditionalTrack) {
      onAdditionalTrack();
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={resolvedAriaLabel}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C5A059] cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <WhatsAppIcon className={iconClassName} />
      <span>{label}</span>
      {showWhatsAppBadge && (
        <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/15 font-bold">
          WhatsApp
        </span>
      )}
    </a>
  );
};
