import {
  AppLanguage,
  getLanguageFromPath,
  normalizeLanguageAwarePath,
} from '../i18n/routes';

export type ConversionEventName =
  | 'page_view'
  | 'language_switch'
  | 'whatsapp_click'
  | 'phone_click'
  | 'directions_click'
  | 'google_maps_profile_click'
  | 'copy_address_click'
  | 'google_review_click'
  | 'visit_store_click'
  | 'view_item_list'
  | 'select_item'
  | 'youtube_click'
  | 'youtube_subscribe_click'
  | 'video_gallery_view'
  | 'video_play_click'
  | 'video_watch_on_youtube'
  | 'instagram_click'
  | 'facebook_click'
  | 'whatsapp_channel_click'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'festival_anchor_click'
  | 'styling_anchor_click';

export type ButtonPlacement =
  | 'hero'
  | 'shop_by_category'
  | 'how_to_shop'
  | 'how_to_shop_delivery'
  | 'latest_arrivals'
  | 'shop_by_budget'
  | 'shop_by_occasion'
  | 'style_with_sutapa'
  | 'style_with_sutapa_modal'
  | 'founder_section'
  | 'boutique_location'
  | 'homepage_final_cta'
  | 'floating_desktop'
  | 'mobile_action_bar'
  | 'category_header'
  | 'product_card'
  | 'contact_page'
  | 'contact_form_fallback'
  | 'footer'
  | 'styling_section'
  | 'visit_teaser'
  | 'collections_cta'
  | 'inspiration_cta'
  | 'navbar'
  | 'navbar_drawer'
  | 'announcement_bar'
  | 'sujog_express'
  | 'visit_page'
  | 'address_card'
  | 'pre_visit_strip'
  | 'google_review_card'
  | 'not_found'
  | 'category_hero'
  | 'category_guide'
  | 'category_faq'
  | 'category_cta'
  | 'showroom_gallery'
  | 'gallery_lightbox'
  | 'appointment_card'
  | 'budget_assistance'
  | 'unique_collection_showcase'
  | 'style_page'
  | 'unique_collection_page'
  | 'unique_collection_modal'
  | 'style_page_modal'
  | 'category_video_recommendations'
  | 'language_selector'
  | 'shopping_steps'
  | 'whatsapp_updates'
  | 'wedding_hero'
  | 'wedding_functions'
  | 'wedding_guide'
  | 'wedding_ad_jewellery'
  | 'wedding_budget'
  | 'wedding_faq'
  | 'wedding_visit'
  | 'festive_hero'
  | 'festive_nav'
  | 'festive_card'
  | 'festive_ad_jewellery'
  | 'festive_budget'
  | 'festive_updates'
  | 'festive_faq'
  | 'festive_visit'
  | 'guide_hero'
  | 'guide_nav'
  | 'guide_share_outfit'
  | 'guide_colour_matcher'
  | 'guide_kurti_jewellery'
  | 'guide_ad_jewellery'
  | 'guide_faq'
  | 'guide_visit'
  | 'shipping_info_card'
  | 'winter_sale_notice'
  | 'inspiration_founder'
  | 'delhi_ncr_guide';

export type ConversionEnquiryType =
  | 'general'
  | 'homepage'
  | 'latest_collection'
  | 'category_enquiry'
  | 'product'
  | 'price'
  | 'product_availability'
  | 'product_video'
  | 'size_enquiry'
  | 'latest_designs'
  | 'similar_designs'
  | 'shopping_assistance'
  | 'whatsapp_updates_request'
  | 'appointment_request'
  | 'directions_assistance'
  | 'pre_visit_collection'
  | 'budget_assistance'
  | 'matching_jewellery'
  | 'styling'
  | 'budget_enquiry'
  | 'occasion_enquiry'
  | 'new_arrivals'
  | 'ad_jewellery'
  | 'contact_fallback'
  | 'youtube_video'
  | 'youtube_styling'
  | 'youtube_product'
  | 'youtube_similar_designs'
  | 'wedding_guest_sarees'
  | 'haldi_outfit'
  | 'mehendi_outfit'
  | 'sangeet_outfit'
  | 'wedding_ceremony'
  | 'reception_sarees'
  | 'wedding_jewellery'
  | 'wedding_budget_assistance'
  | 'festival_product_enquiry'
  | 'festival_budget_assistance'
  | 'festival_jewellery_enquiry'
  | 'festival_updates_request'
  | 'outfit_matching'
  | 'saree_jewellery_matching'
  | 'colour_matching'
  | 'neckline_styling'
  | 'kurti_jewellery_matching'
  | 'jewellery_budget_assistance'
  | 'delivery_enquiry'
  | 'international_delivery_enquiry'
  | 'founder_consultation'
  | 'delhi_ncr_shopping';

export type YouTubePlaylistType = 'style_with_sutapa' | 'unique_collection';

export type SafeLinkDestination =
  | 'whatsapp'
  | 'telephone'
  | 'maps'
  | 'google_maps_profile'
  | 'copy_address'
  | 'google_review'
  | 'visit_store'
  | 'youtube'
  | 'instagram'
  | 'facebook'
  | 'whatsapp_channel'
  | 'contact_form';

export type ContactFormErrorCategory =
  | 'network_error'
  | 'timeout'
  | 'provider_rejection'
  | 'invalid_response'
  | 'server_error'
  | 'offline';

export type SocialPlatform = 'youtube' | 'instagram' | 'facebook' | 'whatsapp_channel';

export type DeviceCategory = 'mobile' | 'tablet' | 'desktop';

export interface Ga4EcommerceItem {
  item_id: string;
  item_name: string;
  item_category: string;
  item_list_id?: string;
  item_list_name?: string;
  index?: number;
}

export interface ConversionEventParams {
  page_path?: string;
  page_language?: AppLanguage;
  previous_language?: AppLanguage;
  selected_language?: AppLanguage;
  page_title?: string;
  page_location?: string;
  page_referrer?: string;
  button_placement?: ButtonPlacement;
  product_id?: string;
  product_name?: string;
  category_id?: string;
  category_name?: string;
  enquiry_type?: ConversionEnquiryType;
  link_destination?: SafeLinkDestination;
  social_platform?: SocialPlatform;
  error_category?: ContactFormErrorCategory;
  item_list_id?: string;
  item_list_name?: string;
  items?: Ga4EcommerceItem[];
  video_id?: string;
  video_title?: string;
  playlist_type?: YouTubePlaylistType;
  video_position?: number;
  gallery_image_id?: string;
  wedding_occasion?: string;
  festival_id?: string;
  product_category?: string;
  styling_topic?: string;
  selected_colour?: string;
  fabric_category?: string;
  device_category?: DeviceCategory;
}

export interface SanitizedConversionPayload {
  event: ConversionEventName;
  page_path: string;
  page_language: AppLanguage;
  previous_language?: AppLanguage;
  selected_language?: AppLanguage;
  page_title?: string;
  page_location?: string;
  page_referrer?: string;
  button_placement?: ButtonPlacement;
  product_id?: string;
  product_name?: string;
  category_id?: string;
  category_name?: string;
  enquiry_type?: ConversionEnquiryType;
  link_destination?: SafeLinkDestination;
  social_platform?: SocialPlatform;
  error_category?: ContactFormErrorCategory;
  item_list_id?: string;
  item_list_name?: string;
  items?: Ga4EcommerceItem[];
  video_id?: string;
  video_title?: string;
  playlist_type?: YouTubePlaylistType;
  video_position?: number;
  gallery_image_id?: string;
  wedding_occasion?: string;
  festival_id?: string;
  product_category?: string;
  styling_topic?: string;
  selected_colour?: string;
  fabric_category?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  device_category: DeviceCategory;
}

const SUSPECTED_PII_PATTERN =
  /(@|https?:\/\/|wa\.me\/|tel:|mailto:|\b\d{7,}\b)/i;

export function getDeviceCategory(): DeviceCategory {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function sanitizePath(rawPath?: string): string {
  const candidate =
    rawPath ||
    (typeof window !== 'undefined' ? window.location.pathname : '/');
  return normalizeLanguageAwarePath(candidate);
}

function stripCategoryPrefix(value?: string): string | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/^\d+\.\s*/, '').trim();
  return sanitizeSafeString(cleaned);
}

function sanitizeSafeString(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || SUSPECTED_PII_PATTERN.test(trimmed)) {
    return undefined;
  }
  return trimmed;
}

function sanitizeVideoId(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return /^[A-Za-z0-9_-]{11}$/.test(trimmed) ? trimmed : undefined;
}

function sanitizeVideoTitle(value?: string): string | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned || SUSPECTED_PII_PATTERN.test(cleaned)) {
    return undefined;
  }
  return cleaned.length > 120 ? `${cleaned.slice(0, 117).trimEnd()}…` : cleaned;
}

function sanitizeVideoPosition(value?: number): number | undefined {
  if (typeof value !== 'number' || !Number.isInteger(value)) return undefined;
  if (value < 1 || value > 15) return undefined;
  return value;
}

function sanitizePlaylistType(value?: string): YouTubePlaylistType | undefined {
  if (value === 'style_with_sutapa' || value === 'unique_collection') {
    return value;
  }
  return undefined;
}

function sanitizeItems(items?: Ga4EcommerceItem[]): Ga4EcommerceItem[] | undefined {
  if (!items || items.length === 0) return undefined;

  const cleaned: Ga4EcommerceItem[] = [];
  for (const item of items) {
    const itemId = sanitizeSafeString(item.item_id);
    const itemName = sanitizeSafeString(item.item_name);
    const itemCategory = stripCategoryPrefix(item.item_category);
    if (!itemId || !itemName || !itemCategory) continue;

    const cleanEntry: Ga4EcommerceItem = {
      item_id: itemId,
      item_name: itemName,
      item_category: itemCategory,
    };

    const listId = sanitizeSafeString(item.item_list_id);
    const listName = stripCategoryPrefix(item.item_list_name);
    if (listId) cleanEntry.item_list_id = listId;
    if (listName) cleanEntry.item_list_name = listName;
    if (typeof item.index === 'number' && Number.isFinite(item.index)) {
      cleanEntry.index = item.index;
    }

    cleaned.push(cleanEntry);
  }

  return cleaned.length > 0 ? cleaned : undefined;
}

type AnalyticsSink = (payload: SanitizedConversionPayload) => void;

let activeAnalyticsSink: AnalyticsSink | null = null;

export function registerAnalyticsSink(sink: AnalyticsSink | null): void {
  activeAnalyticsSink = sink;
}

declare global {
  interface Window {
    __SUJOG_ANALYTICS_HANDLER__?: (payload: SanitizedConversionPayload) => void;
  }
}

/**
 * Lightweight, privacy-safe conversion event dispatcher.
 * Sanitizes all payloads against PII, skips tracking when analytics is inactive
 * or unconsented, never sets cookies directly, and never blocks navigation.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  params: ConversionEventParams = {}
): void {
  try {
    const sanitizedPagePath = sanitizePath(params.page_path);
    const payload: SanitizedConversionPayload = {
      event: eventName,
      page_path: sanitizedPagePath,
      page_language: params.page_language || getLanguageFromPath(sanitizedPagePath),
      device_category: params.device_category || getDeviceCategory(),
    };

    if (params.previous_language) payload.previous_language = params.previous_language;
    if (params.selected_language) payload.selected_language = params.selected_language;
    if (params.button_placement) payload.button_placement = params.button_placement;

    const safeProductId = sanitizeSafeString(params.product_id);
    const safeProductName = sanitizeSafeString(params.product_name);
    const safeCategoryId = sanitizeSafeString(params.category_id);
    const safeCategoryName = stripCategoryPrefix(params.category_name);
    const safeListId = sanitizeSafeString(params.item_list_id);
    const safeListName = stripCategoryPrefix(params.item_list_name);
    const safeItems = sanitizeItems(params.items);
    const safeVideoId = sanitizeVideoId(params.video_id);
    const safeVideoTitle = sanitizeVideoTitle(params.video_title);
    const safePlaylistType = sanitizePlaylistType(params.playlist_type);
    const safeVideoPosition = sanitizeVideoPosition(params.video_position);
    const safeGalleryImageId = sanitizeSafeString(params.gallery_image_id);
    const safeWeddingOccasion = sanitizeSafeString(params.wedding_occasion);
    const safeFestivalId = sanitizeSafeString(params.festival_id);
    const safeProductCategory = sanitizeSafeString(params.product_category);
    const safeStylingTopic = sanitizeSafeString(params.styling_topic);
    const safeSelectedColour = sanitizeSafeString(params.selected_colour);
    const safeFabricCategory = sanitizeSafeString(params.fabric_category);

    if (safeProductId) payload.product_id = safeProductId;
    if (safeProductName) payload.product_name = safeProductName;
    if (safeCategoryId) payload.category_id = safeCategoryId;
    if (safeCategoryName) payload.category_name = safeCategoryName;
    if (params.enquiry_type) payload.enquiry_type = params.enquiry_type;
    if (params.link_destination) payload.link_destination = params.link_destination;
    if (params.social_platform) payload.social_platform = params.social_platform;
    if (params.error_category) payload.error_category = params.error_category;
    if (safeListId) payload.item_list_id = safeListId;
    if (safeListName) payload.item_list_name = safeListName;
    if (safeItems) payload.items = safeItems;
    if (safeVideoId) payload.video_id = safeVideoId;
    if (safeVideoTitle) payload.video_title = safeVideoTitle;
    if (safePlaylistType) payload.playlist_type = safePlaylistType;
    if (safeVideoPosition !== undefined) payload.video_position = safeVideoPosition;
    if (safeGalleryImageId) payload.gallery_image_id = safeGalleryImageId;
    if (safeWeddingOccasion) payload.wedding_occasion = safeWeddingOccasion;
    if (safeFestivalId) payload.festival_id = safeFestivalId;
    if (safeProductCategory) payload.product_category = safeProductCategory;
    if (safeStylingTopic) payload.styling_topic = safeStylingTopic;
    if (safeSelectedColour) payload.selected_colour = safeSelectedColour;
    if (safeFabricCategory) payload.fabric_category = safeFabricCategory;

    if (activeAnalyticsSink) {
      activeAnalyticsSink(payload);
    } else if (
      typeof window !== 'undefined' &&
      typeof window.__SUJOG_ANALYTICS_HANDLER__ === 'function'
    ) {
      // Fallback only if a standalone test handler is attached before mount
      window.__SUJOG_ANALYTICS_HANDLER__(payload);
    }
  } catch {
    // Never interrupt navigation or form workflows
  }
}
