export const APPROVED_PRODUCTION_HOSTNAMES = ['sujog.in', 'www.sujog.in'] as const;

export const MOCK_ANALYTICS_STORAGE_KEY = 'sujog_analytics_mock_mode';
export const MOCK_ANALYTICS_QUERY_PARAM = 'sujog_mock_analytics';

const GA4_ID_REGEX = /^G-[A-Z0-9]{6,14}$/;
const PLACEHOLDER_IDS = new Set([
  'G-XXXXXXXXXX',
  'G-0000000000',
  'G-YYYYYYYYYY',
  'G-PLACEHOLDER',
  'G-YOURTAGID',
  'G-MEASUREMENTID',
]);

export type AnalyticsRuntimeMode = 'ga4' | 'mock' | 'disabled';

export interface AnalyticsRuntimeConfig {
  mode: AnalyticsRuntimeMode;
  measurementId: string | null;
  isConfiguredIdValid: boolean;
  isApprovedHost: boolean;
  isMockMode: boolean;
  shouldShowConsentNotice: boolean;
}

declare global {
  interface Window {
    __SUJOG_ANALYTICS_MOCK__?: boolean;
  }
}

export function normalizeMeasurementId(rawId?: string): string {
  return (rawId || '').trim().toUpperCase();
}

export function isValidGa4MeasurementId(rawId?: string): boolean {
  const normalized = normalizeMeasurementId(rawId);
  if (!normalized || !GA4_ID_REGEX.test(normalized)) {
    return false;
  }
  if (PLACEHOLDER_IDS.has(normalized)) {
    return false;
  }
  // Reject trivial repeated characters like G-AAAAAAA
  const suffix = normalized.slice(2);
  if (/^(.)\1+$/.test(suffix)) {
    return false;
  }
  return true;
}

export function isApprovedProductionHostname(hostname?: string): boolean {
  const host = (
    hostname !== undefined
      ? hostname
      : typeof window !== 'undefined'
        ? window.location.hostname
        : ''
  )
    .trim()
    .toLowerCase();

  return (APPROVED_PRODUCTION_HOSTNAMES as readonly string[]).includes(host);
}

let inMemoryMockMode = false;

export function isMockAnalyticsRequested(hostname?: string): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  // Never permit mock analytics mode on live approved production domains
  if (isApprovedProductionHostname(hostname)) {
    return false;
  }

  if (window.__SUJOG_ANALYTICS_MOCK__ === true || inMemoryMockMode) {
    return true;
  }

  try {
    if (window.localStorage.getItem(MOCK_ANALYTICS_STORAGE_KEY) === '1') {
      return true;
    }
  } catch {
    // Ignore storage access errors
  }

  const host = (hostname || window.location.hostname || '').trim().toLowerCase();
  if (host === 'localhost' || host === '127.0.0.1') {
    try {
      const params = new URLSearchParams(window.location.search);
      const mockParam = params.get(MOCK_ANALYTICS_QUERY_PARAM);
      if (mockParam === '1') {
        inMemoryMockMode = true;
        return true;
      }
      if (mockParam === '0') {
        inMemoryMockMode = false;
        return false;
      }
    } catch {
      return false;
    }
  }

  return false;
}

export function readConfiguredGa4Id(): string {
  try {
    return normalizeMeasurementId(import.meta.env?.VITE_GA4_MEASUREMENT_ID);
  } catch {
    return '';
  }
}

export function evaluateAnalyticsRuntimeConfig(options?: {
  measurementId?: string;
  hostname?: string;
  mockRequested?: boolean;
}): AnalyticsRuntimeConfig {
  const candidateId =
    options?.measurementId !== undefined
      ? normalizeMeasurementId(options.measurementId)
      : readConfiguredGa4Id();

  const isConfiguredIdValid = isValidGa4MeasurementId(candidateId);
  const isApprovedHost = isApprovedProductionHostname(options?.hostname);
  const isMockMode =
    options?.mockRequested !== undefined
      ? Boolean(options.mockRequested) && !isApprovedHost
      : isMockAnalyticsRequested(options?.hostname);

  if (isMockMode) {
    return {
      mode: 'mock',
      measurementId: isConfiguredIdValid ? candidateId : 'G-MOCK0LOCAL',
      isConfiguredIdValid,
      isApprovedHost,
      isMockMode: true,
      shouldShowConsentNotice: true,
    };
  }

  if (isConfiguredIdValid && isApprovedHost) {
    return {
      mode: 'ga4',
      measurementId: candidateId,
      isConfiguredIdValid: true,
      isApprovedHost: true,
      isMockMode: false,
      shouldShowConsentNotice: true,
    };
  }

  return {
    mode: 'disabled',
    measurementId: isConfiguredIdValid ? candidateId : null,
    isConfiguredIdValid,
    isApprovedHost,
    isMockMode: false,
    shouldShowConsentNotice: false,
  };
}
