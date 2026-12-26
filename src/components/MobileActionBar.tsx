import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import {
  normalizeLanguageAwarePath,
  stripLanguagePrefix,
} from '../i18n/routes';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  extractFestivalIdFromHash,
  FESTIVALS_CONFIG,
  FestivalId,
} from '../data/festiveSarees';
import {
  SAREE_COLOUR_PRESETS,
  SareeColourId,
  STYLING_COLOUR_EVENT,
} from '../data/sareeJewelleryGuide';
import {
  buildColourMatchingWhatsAppMessage,
  buildFestivalWhatsAppMessage,
  buildWhatsAppUrl,
  cleanCategoryName,
  getLocalizedWhatsAppMessages,
} from '../utils/whatsapp';
import {
  ConversionEnquiryType,
  trackConversionEvent,
} from '../utils/conversionEvents';

interface StickyWhatsAppContext {
  message: string;
  enquiryType: ConversionEnquiryType;
  categoryId?: string;
  categoryName?: string;
  festivalId?: FestivalId | 'all_festivals';
  selectedColourId?: SareeColourId;
  stylingTopic?: string;
  selectedColour?: string;
  productCategory?: string;
}

export const MobileActionBar: React.FC = () => {
  const location = useLocation();
  const { language, t } = useLanguage();
  const barCopy = t.chrome.mobileActionBar;
  const localizedMessages = getLocalizedWhatsAppMessages(language);
  const [isEditingField, setIsEditingField] = useState(false);
  const [hasOpenDialog, setHasOpenDialog] = useState(false);
  const [currentHash, setCurrentHash] = useState<string>('');
  const [activeStylingColour, setActiveStylingColour] =
    useState<SareeColourId | null>(null);

  useEffect(() => {
    setCurrentHash(location.hash || window.location.hash || '');
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash || '');
    const handleColourSelection = (event: Event) => {
      const customEvent = event as CustomEvent<{
        colourId?: SareeColourId | null;
      }>;
      setActiveStylingColour(customEvent.detail?.colourId ?? null);
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener(STYLING_COLOUR_EVENT, handleColourSelection);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener(STYLING_COLOUR_EVENT, handleColourSelection);
    };
  }, []);

  // Hide action bar while a user is typing inside form controls or when a modal/lightbox
  // is open so it never overlaps mobile virtual keyboards, modal controls, or validation notes.
  useEffect(() => {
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

    const syncDialogState = () => {
      setHasOpenDialog(Boolean(document.querySelector('[role="dialog"]')));
    };

    syncDialogState();
    const observer =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(syncDialogState)
        : null;
    observer?.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      observer?.disconnect();
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  const basePath = stripLanguagePrefix(
    normalizeLanguageAwarePath(location.pathname)
  );

  const stickyContext: StickyWhatsAppContext = (() => {
    switch (basePath) {
      case '/traditional-indian-sarees':
        return {
          message: localizedMessages.traditionalIndianSarees,
          enquiryType: 'category_enquiry',
          categoryId: 'traditional_indian_sarees',
          categoryName: t.categories['traditional-indian-sarees'].categoryName,
        };
      case '/bengali-sarees':
        return {
          message: localizedMessages.bengaliSarees,
          enquiryType: 'product_availability',
          categoryId: 'bengali-sarees',
          categoryName: t.categories['bengali-sarees'].categoryName,
        };
      case '/wedding-guest-sarees':
        return {
          message: localizedMessages.weddingGuestSarees,
          enquiryType: 'wedding_guest_sarees',
          categoryId: 'wedding-guest-sarees',
          categoryName: t.weddingGuestSarees.videoTopicName,
        };
      case '/festive-sarees': {
        const activeFestivalId = extractFestivalIdFromHash(currentHash);
        if (activeFestivalId) {
          const festivalMeta = FESTIVALS_CONFIG.find(
            (item) => item.id === activeFestivalId
          );
          return {
            message: buildFestivalWhatsAppMessage(activeFestivalId, language),
            enquiryType: 'festival_product_enquiry',
            categoryId: 'festive-sarees',
            categoryName: t.festiveSarees.festivals.items[activeFestivalId].title,
            festivalId: activeFestivalId,
            productCategory:
              festivalMeta?.analyticsCategory || 'Festive Sarees & Outfits',
          };
        }
        return {
          message: localizedMessages.festiveGeneral,
          enquiryType: 'festival_product_enquiry',
          categoryId: 'festive-sarees',
          categoryName: t.festiveSarees.videoTopicName,
          festivalId: 'all_festivals',
          productCategory: 'Festive Sarees & Outfits',
        };
      }
      case '/kurtis':
        return {
          message: localizedMessages.kurtis,
          enquiryType: 'category_enquiry',
          categoryId: 'daily-wear-kurtis',
          categoryName: t.categories.kurtis.categoryName,
        };
      case '/cotton-kurtis':
        return {
          message: localizedMessages.cottonKurtis,
          enquiryType: 'product_availability',
          categoryId: 'cotton-kurtis',
          categoryName: t.categories['cotton-kurtis'].categoryName,
        };
      case '/american-diamond-jewellery':
        return {
          message: localizedMessages.adJewellery,
          enquiryType: 'category_enquiry',
          categoryId: 'artificial-jewellery',
          categoryName: t.categories['american-diamond-jewellery'].categoryName,
        };
      case '/gold-plated-jewellery':
        return {
          message: localizedMessages.goldPlatedJewellery,
          enquiryType: 'category_enquiry',
          categoryId: 'gold-plated-jewellery',
          categoryName: t.categories['gold-plated-jewellery'].categoryName,
        };
      case '/oxidized-jewellery':
        return {
          message: localizedMessages.oxidizedJewellery,
          enquiryType: 'category_enquiry',
          categoryId: 'oxidized-jewellery',
          categoryName: t.categories['oxidized-jewellery'].categoryName,
        };
      case '/visit-us':
        return {
          message: localizedMessages.visitStore,
          enquiryType: 'directions_assistance',
        };
      case '/delhi-ncr-shopping-delivery':
        return {
          message: localizedMessages.delhiNcrShopping,
          enquiryType: 'delhi_ncr_shopping',
        };
      case '/unique-collection':
        return {
          message: localizedMessages.uniqueCollectionFallback,
          enquiryType: 'youtube_similar_designs',
          categoryId: 'new-arrivals',
          categoryName: t.home.shopByCategory.newArrivalsCategoryName,
        };
      case '/saree-jewellery-matching-guide': {
        if (activeStylingColour) {
          const colourPreset = SAREE_COLOUR_PRESETS.find(
            (item) => item.id === activeStylingColour
          );
          return {
            message: buildColourMatchingWhatsAppMessage(
              activeStylingColour,
              language
            ),
            enquiryType: 'colour_matching',
            categoryId: 'saree-jewellery-matching-guide',
            categoryName: t.sareeJewelleryGuide.videoTopicName,
            selectedColourId: activeStylingColour,
            stylingTopic: 'colour_matching',
            selectedColour: colourPreset?.analyticsValue,
          };
        }
        return {
          message: localizedMessages.outfitMatching,
          enquiryType: 'outfit_matching',
          categoryId: 'saree-jewellery-matching-guide',
          categoryName: t.sareeJewelleryGuide.videoTopicName,
          stylingTopic: 'share_your_outfit',
        };
      }
      case '/style-with-sutapa':
        return {
          message: localizedMessages.styleWithSutapa,
          enquiryType: 'styling',
        };
      default:
        return {
          message: localizedMessages.mobileActionBar,
          enquiryType: 'general',
        };
    }
  })();

  const whatsappHref = buildWhatsAppUrl({
    language,
    enquiryType: stickyContext.enquiryType,
    festivalId:
      stickyContext.festivalId && stickyContext.festivalId !== 'all_festivals'
        ? stickyContext.festivalId
        : undefined,
    selectedColourId: stickyContext.selectedColourId,
    buttonPlacement: 'mobile_action_bar',
    categoryId: stickyContext.categoryId,
    categoryName: stickyContext.categoryName,
    pagePath: location.pathname,
    customMessage: stickyContext.message,
  });

  if (isEditingField || hasOpenDialog) {
    return null;
  }

  return (
    <nav
      aria-label={barCopy.ariaLabel}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F2] border-t border-[#C5A059]/60 shadow-[0_-4px_16px_rgba(15,44,39,0.12)] safe-area-pb"
    >
      <div className="flex w-full items-stretch">
        {/* Primary: WhatsApp (50%) */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            stickyContext.categoryName
              ? `${barCopy.whatsappAria} — ${cleanCategoryName(stickyContext.categoryName)}`
              : barCopy.whatsappAria
          }
          onClick={() =>
            trackConversionEvent('whatsapp_click', {
              page_path: location.pathname,
              button_placement: 'mobile_action_bar',
              category_id: stickyContext.categoryId,
              category_name: stickyContext.categoryName
                ? cleanCategoryName(stickyContext.categoryName)
                : undefined,
              enquiry_type: stickyContext.enquiryType,
              festival_id: stickyContext.festivalId,
              product_category: stickyContext.productCategory,
              styling_topic: stickyContext.stylingTopic,
              selected_colour: stickyContext.selectedColour,
              link_destination: 'whatsapp',
            })
          }
          className="w-1/2 min-h-[52px] px-2 py-2 bg-[#117A3E] hover:bg-[#0D6231] active:bg-[#0B542A] text-white flex items-center justify-center gap-2 font-semibold text-sm transition-colors motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">{barCopy.whatsapp}</span>
        </a>

        {/* Secondary: Call (25%) */}
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          aria-label={barCopy.callAria}
          onClick={() =>
            trackConversionEvent('phone_click', {
              page_path: location.pathname,
              button_placement: 'mobile_action_bar',
              link_destination: 'telephone',
            })
          }
          className="w-1/4 min-h-[52px] px-1 py-2 bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border-r border-[#C5A059]/40 flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F2C27]"
        >
          <Phone className="w-4 h-4 text-[#0F2C27] shrink-0" aria-hidden="true" />
          <span>{barCopy.call}</span>
        </a>

        {/* Secondary: Directions (25%) */}
        <a
          href={getResolvedGoogleMapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={barCopy.directionsAria}
          onClick={() =>
            trackConversionEvent('directions_click', {
              page_path: location.pathname,
              button_placement: 'mobile_action_bar',
              link_destination: 'maps',
            })
          }
          className="w-1/4 min-h-[52px] px-1 py-2 bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F2C27]"
        >
          <MapPin className="w-4 h-4 text-[#6B1224] shrink-0" aria-hidden="true" />
          <span>{barCopy.directions}</span>
        </a>
      </div>
    </nav>
  );
};
