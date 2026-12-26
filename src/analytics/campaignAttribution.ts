import { normalizeRoutePath } from '../seo/seoConfig';

export const APPROVED_UTM_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type ApprovedUtmParam = (typeof APPROVED_UTM_PARAMS)[number];
export type CampaignAttribution = Partial<Record<ApprovedUtmParam, string>>;

export const CAMPAIGN_SESSION_STORAGE_KEY = 'sujog_campaign_attribution';

const SUSPECTED_PII_PATTERN =
  /(@|https?:\/\/|wa\.me\/|tel:|mailto:|\b\d{7,}\b)/i;
const SAFE_UTM_VALUE_REGEX = /^[a-zA-Z0-9._\-+ ]{1,80}$/;

let inMemoryConsentedAttribution: CampaignAttribution | null = null;
let initialUtmLocationConsumed = false;

export function sanitizeCampaignValue(rawValue: string): string | null {
  const trimmed = rawValue.trim().replace(/\s+/g, '_');
  if (!trimmed || trimmed.length > 80) {
    return null;
  }
  if (SUSPECTED_PII_PATTERN.test(trimmed)) {
    return null;
  }
  if (!SAFE_UTM_VALUE_REGEX.test(trimmed)) {
    return null;
  }
  return trimmed.toLowerCase();
}

export function extractSanitizedUtmParams(search: string): CampaignAttribution {
  const result: CampaignAttribution = {};
  if (!search) return result;

  try {
    const params = new URLSearchParams(search);
    for (const key of APPROVED_UTM_PARAMS) {
      const rawVal = params.get(key);
      if (!rawVal) continue;
      const sanitized = sanitizeCampaignValue(rawVal);
      if (sanitized) {
        result[key] = sanitized;
      }
    }
  } catch {
    return {};
  }

  return result;
}

export function hasCampaignAttribution(campaign: CampaignAttribution): boolean {
  return APPROVED_UTM_PARAMS.some((key) => Boolean(campaign[key]));
}

export function clearStoredCampaignAttribution(): void {
  inMemoryConsentedAttribution = null;
  initialUtmLocationConsumed = false;
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(CAMPAIGN_SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}

export function resetCampaignAttributionForTests(): void {
  clearStoredCampaignAttribution();
}

/**
 * Captures and persists first-touch session campaign attribution ONLY when
 * analytics consent is explicitly accepted. Never reads, retains, or persists
 * campaign parameters prior to consent or after rejection/withdrawal.
 */
export function syncCampaignAttributionWithConsent(
  consented: boolean,
  search?: string
): CampaignAttribution {
  if (!consented) {
    clearStoredCampaignAttribution();
    return {};
  }

  if (typeof window === 'undefined') {
    const fallbackSearch = search !== undefined ? extractSanitizedUtmParams(search) : {};
    return hasCampaignAttribution(fallbackSearch)
      ? fallbackSearch
      : inMemoryConsentedAttribution || {};
  }

  try {
    const existingRaw = window.sessionStorage.getItem(CAMPAIGN_SESSION_STORAGE_KEY);
    if (existingRaw) {
      const parsed = JSON.parse(existingRaw) as Record<string, unknown>;
      const validated: CampaignAttribution = {};
      for (const key of APPROVED_UTM_PARAMS) {
        const val = parsed[key];
        if (typeof val === 'string') {
          const clean = sanitizeCampaignValue(val);
          if (clean) validated[key] = clean;
        }
      }
      if (hasCampaignAttribution(validated)) {
        inMemoryConsentedAttribution = validated;
        return validated;
      }
    }
  } catch {
    // Fall back to in-memory or URL extraction below
  }

  if (inMemoryConsentedAttribution && hasCampaignAttribution(inMemoryConsentedAttribution)) {
    return inMemoryConsentedAttribution;
  }

  const rawSearch = search !== undefined ? search : window.location.search;
  const fromCurrentUrl = extractSanitizedUtmParams(rawSearch);
  if (!hasCampaignAttribution(fromCurrentUrl)) {
    return {};
  }

  inMemoryConsentedAttribution = fromCurrentUrl;
  try {
    window.sessionStorage.setItem(
      CAMPAIGN_SESSION_STORAGE_KEY,
      JSON.stringify(fromCurrentUrl)
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  return fromCurrentUrl;
}

export function getActiveCampaignAttribution(
  consented: boolean
): CampaignAttribution {
  if (!consented) return {};
  return syncCampaignAttributionWithConsent(true);
}

/**
 * Builds a sanitised canonical-style page_location string (origin + clean path,
 * plus approved landing UTM parameters on initial consented page_view only so
 * internal navigation never overwrites acquisition attribution or exposes PII).
 */
export function buildSanitizedPageLocation(
  pathname: string,
  consented: boolean
): string {
  const normalizedPath = normalizeRoutePath(pathname.split('?')[0].split('#')[0]);
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://sujog.in';

  const baseUrl = `${origin}${normalizedPath}`;
  if (!consented) {
    return baseUrl;
  }

  // Only include approved UTMs from current URL or consented session attribution
  // on the initial consented page_view; keep subsequent SPA navigation clean.
  const currentSearchUtms =
    typeof window !== 'undefined'
      ? extractSanitizedUtmParams(window.location.search)
      : {};

  let utmsToAttach: CampaignAttribution = {};
  if (hasCampaignAttribution(currentSearchUtms)) {
    utmsToAttach = currentSearchUtms;
    initialUtmLocationConsumed = true;
  } else if (!initialUtmLocationConsumed) {
    const sessionUtms = getActiveCampaignAttribution(true);
    if (hasCampaignAttribution(sessionUtms)) {
      utmsToAttach = sessionUtms;
    }
    initialUtmLocationConsumed = true;
  }

  if (!hasCampaignAttribution(utmsToAttach)) {
    return baseUrl;
  }

  const searchParams = new URLSearchParams();
  for (const key of APPROVED_UTM_PARAMS) {
    const value = utmsToAttach[key];
    if (value) {
      searchParams.set(key, value);
    }
  }
  const queryString = searchParams.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Strips query parameters and hashes from external document.referrer to prevent
 * PII exposure via referrer strings. Omits internal same-origin referrers.
 */
export function sanitizeReferrer(
  rawReferrer?: string,
  currentOrigin?: string
): string | undefined {
  const candidate =
    rawReferrer !== undefined
      ? rawReferrer
      : typeof document !== 'undefined'
        ? document.referrer
        : '';
  if (!candidate) return undefined;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return undefined;
    }
    const activeOrigin =
      currentOrigin ||
      (typeof window !== 'undefined' ? window.location.origin : '');
    if (activeOrigin && parsed.origin === activeOrigin) {
      return undefined;
    }
    const cleanPath = parsed.pathname || '/';
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return undefined;
  }
}
