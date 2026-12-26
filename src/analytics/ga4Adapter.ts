import {
  buildSanitizedPageLocation,
  clearStoredCampaignAttribution,
  getActiveCampaignAttribution,
  hasCampaignAttribution,
  sanitizeReferrer,
  syncCampaignAttributionWithConsent,
} from './campaignAttribution';
import {
  ConsentStatus,
  getStoredConsentStatus,
  subscribeConsentChange,
} from './consent';
import {
  AnalyticsRuntimeConfig,
  evaluateAnalyticsRuntimeConfig,
} from './ga4Config';
import {
  NOT_FOUND_SEO,
  getRouteSEO,
  normalizeRoutePath,
} from '../seo/seoConfig';
import {
  SanitizedConversionPayload,
  registerAnalyticsSink,
} from '../utils/conversionEvents';

export interface MockAnalyticsRecord {
  timestamp: string;
  mode: 'mock' | 'ga4';
  type: 'page_view' | 'event';
  event_name: string;
  params: Record<string, unknown>;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __SUJOG_MOCK_EVENTS__?: MockAnalyticsRecord[];
  }
}

const GA4_SCRIPT_ATTR = 'data-sujog-ga4-script';

let initializedMeasurementId: string | null = null;
let lastTrackedPageViewRoute: string | null = null;
let unsubscribeConsentListener: (() => void) | null = null;
let lastKnownConsentStatus: ConsentStatus = 'unset';

export function isAnalyticsCollectionActive(
  runtime: AnalyticsRuntimeConfig = evaluateAnalyticsRuntimeConfig(),
  consentStatus: ConsentStatus = getStoredConsentStatus()
): boolean {
  return runtime.mode !== 'disabled' && consentStatus === 'accepted';
}

export function resetPageViewDeduplication(): void {
  lastTrackedPageViewRoute = null;
}

function appendMockRecord(record: MockAnalyticsRecord): void {
  if (typeof window === 'undefined') return;
  if (!Array.isArray(window.__SUJOG_MOCK_EVENTS__)) {
    window.__SUJOG_MOCK_EVENTS__ = [];
  }
  window.__SUJOG_MOCK_EVENTS__.push(record);
}

function ensureGa4Loaded(measurementId: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  window[`ga-disable-${measurementId}`] = false;

  if (!Array.isArray(window.dataLayer)) {
    window.dataLayer = [];
  }

  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  if (initializedMeasurementId !== measurementId) {
    // Simple basic consent setup: advertising consent strictly denied
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });

    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      anonymize_ip: true,
    });

    initializedMeasurementId = measurementId;
  } else {
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
  }

  const existingScript = document.head.querySelector(
    `script[${GA4_SCRIPT_ATTR}="${measurementId}"]`
  );
  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      measurementId
    )}`;
    script.setAttribute(GA4_SCRIPT_ATTR, measurementId);
    document.head.appendChild(script);
  }
}

function emitToActiveRuntime(
  eventName: string,
  params: Record<string, unknown>,
  recordType: 'page_view' | 'event'
): void {
  const runtime = evaluateAnalyticsRuntimeConfig();
  const consentStatus = getStoredConsentStatus();

  if (!isAnalyticsCollectionActive(runtime, consentStatus)) {
    return;
  }

  if (runtime.mode === 'ga4' && runtime.measurementId) {
    ensureGa4Loaded(runtime.measurementId);
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    return;
  }

  if (runtime.mode === 'mock') {
    appendMockRecord({
      timestamp: new Date().toISOString(),
      mode: 'mock',
      type: recordType,
      event_name: eventName,
      params,
    });
  }
}

function appendLandingUtmParams(
  target: Record<string, unknown>,
  campaign: ReturnType<typeof getActiveCampaignAttribution>
): void {
  if (!hasCampaignAttribution(campaign)) return;
  if (campaign.utm_source) target.landing_utm_source = campaign.utm_source;
  if (campaign.utm_medium) target.landing_utm_medium = campaign.utm_medium;
  if (campaign.utm_campaign) target.landing_utm_campaign = campaign.utm_campaign;
  if (campaign.utm_content) target.landing_utm_content = campaign.utm_content;
  if (campaign.utm_term) target.landing_utm_term = campaign.utm_term;
}

function formatEventParamsForGa4(
  payload: SanitizedConversionPayload
): Record<string, unknown> {
  const params: Record<string, unknown> = {
    page_path: payload.page_path,
    page_language: payload.page_language,
    device_category: payload.device_category,
  };

  if (payload.previous_language) params.previous_language = payload.previous_language;
  if (payload.selected_language) params.selected_language = payload.selected_language;
  if (payload.button_placement) params.button_placement = payload.button_placement;
  if (payload.product_id) params.product_id = payload.product_id;
  if (payload.product_name) params.product_name = payload.product_name;
  if (payload.category_id) params.category_id = payload.category_id;
  if (payload.category_name) params.category_name = payload.category_name;
  if (payload.enquiry_type) params.enquiry_type = payload.enquiry_type;
  if (payload.link_destination) params.link_destination = payload.link_destination;
  if (payload.social_platform) params.social_platform = payload.social_platform;
  if (payload.error_category) params.error_category = payload.error_category;
  if (payload.item_list_id) params.item_list_id = payload.item_list_id;
  if (payload.item_list_name) params.item_list_name = payload.item_list_name;
  if (payload.items && payload.items.length > 0) params.items = payload.items;
  if (payload.video_id) params.video_id = payload.video_id;
  if (payload.video_title) params.video_title = payload.video_title;
  if (payload.playlist_type) params.playlist_type = payload.playlist_type;
  if (payload.video_position !== undefined) params.video_position = payload.video_position;
  if (payload.gallery_image_id) params.gallery_image_id = payload.gallery_image_id;
  if (payload.wedding_occasion) params.wedding_occasion = payload.wedding_occasion;
  if (payload.festival_id) params.festival_id = payload.festival_id;
  if (payload.product_category) params.product_category = payload.product_category;
  if (payload.styling_topic) params.styling_topic = payload.styling_topic;
  if (payload.selected_colour) params.selected_colour = payload.selected_colour;
  if (payload.fabric_category) params.fabric_category = payload.fabric_category;

  // Consistent custom first-touch session parameters across all events;
  // avoids overriding GA4's native acquisition attribution on conversions.
  appendLandingUtmParams(params, getActiveCampaignAttribution(true));

  return params;
}

export function trackPageView(
  pathname: string,
  options?: { forceOnConsentGrant?: boolean }
): boolean {
  if (typeof window === 'undefined') return false;

  const runtime = evaluateAnalyticsRuntimeConfig();
  const consentStatus = getStoredConsentStatus();
  if (!isAnalyticsCollectionActive(runtime, consentStatus)) {
    return false;
  }

  const normalizedPath = normalizeRoutePath(pathname.split('?')[0].split('#')[0]);
  if (!options?.forceOnConsentGrant && lastTrackedPageViewRoute === normalizedPath) {
    return false;
  }

  lastTrackedPageViewRoute = normalizedPath;
  const routeSEO = getRouteSEO(normalizedPath);
  const pageLanguage = routeSEO ? routeSEO.lang : 'en';
  const pageTitle = routeSEO ? routeSEO.title : NOT_FOUND_SEO.title;
  const pageLocation = buildSanitizedPageLocation(normalizedPath, true);
  const pageReferrer = sanitizeReferrer();
  const campaign = syncCampaignAttributionWithConsent(true);

  const pageViewParams: Record<string, unknown> = {
    page_path: normalizedPath,
    page_language: pageLanguage,
    page_title: pageTitle,
    page_location: pageLocation,
  };

  if (pageReferrer) {
    pageViewParams.page_referrer = pageReferrer;
  }

  // Match conversion event parameter convention without overriding GA4 native attribution
  appendLandingUtmParams(pageViewParams, campaign);

  emitToActiveRuntime('page_view', pageViewParams, 'page_view');

  if (typeof window.__SUJOG_ANALYTICS_HANDLER__ === 'function') {
    try {
      window.__SUJOG_ANALYTICS_HANDLER__({
        event: 'page_view',
        page_path: normalizedPath,
        page_language: pageLanguage,
        page_title: pageTitle,
        page_location: pageLocation,
        ...(pageReferrer ? { page_referrer: pageReferrer } : {}),
        ...(campaign.utm_source ? { utm_source: campaign.utm_source } : {}),
        ...(campaign.utm_medium ? { utm_medium: campaign.utm_medium } : {}),
        ...(campaign.utm_campaign ? { utm_campaign: campaign.utm_campaign } : {}),
        ...(campaign.utm_content ? { utm_content: campaign.utm_content } : {}),
        ...(campaign.utm_term ? { utm_term: campaign.utm_term } : {}),
        device_category:
          window.innerWidth < 768
            ? 'mobile'
            : window.innerWidth < 1024
              ? 'tablet'
              : 'desktop',
      });
    } catch {
      // Safe noop
    }
  }

  return true;
}

export function bootstrapAnalyticsRuntime(currentPathname: string): () => void {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  lastKnownConsentStatus = getStoredConsentStatus();

  const runtime = evaluateAnalyticsRuntimeConfig();
  if (runtime.measurementId && lastKnownConsentStatus !== 'accepted') {
    window[`ga-disable-${runtime.measurementId}`] = true;
  }

  registerAnalyticsSink((payload: SanitizedConversionPayload) => {
    const activeRuntime = evaluateAnalyticsRuntimeConfig();
    const consentStatus = getStoredConsentStatus();
    if (!isAnalyticsCollectionActive(activeRuntime, consentStatus)) {
      return;
    }

    const ga4Params = formatEventParamsForGa4(payload);
    emitToActiveRuntime(payload.event, ga4Params, 'event');

    if (typeof window.__SUJOG_ANALYTICS_HANDLER__ === 'function') {
      try {
        window.__SUJOG_ANALYTICS_HANDLER__(payload);
      } catch {
        // Never interrupt navigation or form submission
      }
    }
  });

  if (isAnalyticsCollectionActive(runtime, lastKnownConsentStatus)) {
    if (runtime.mode === 'ga4' && runtime.measurementId) {
      ensureGa4Loaded(runtime.measurementId);
    }
    syncCampaignAttributionWithConsent(true);
  }

  if (!unsubscribeConsentListener) {
    unsubscribeConsentListener = subscribeConsentChange((nextStatus) => {
      const prevStatus = lastKnownConsentStatus;
      lastKnownConsentStatus = nextStatus;

      if (nextStatus === 'declined') {
        clearStoredCampaignAttribution();
        resetPageViewDeduplication();
      } else if (nextStatus === 'accepted' && prevStatus !== 'accepted') {
        const nextRuntime = evaluateAnalyticsRuntimeConfig();
        if (nextRuntime.mode !== 'disabled') {
          syncCampaignAttributionWithConsent(true);
        }
        if (nextRuntime.mode === 'ga4' && nextRuntime.measurementId) {
          ensureGa4Loaded(nextRuntime.measurementId);
        }
        const activePath =
          typeof window !== 'undefined'
            ? window.location.pathname
            : currentPathname;
        trackPageView(activePath, { forceOnConsentGrant: true });
      }
    });
  }

  return () => {
    registerAnalyticsSink(null);
    if (unsubscribeConsentListener) {
      unsubscribeConsentListener();
      unsubscribeConsentListener = null;
    }
  };
}
