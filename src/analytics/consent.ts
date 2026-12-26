import { clearStoredCampaignAttribution, syncCampaignAttributionWithConsent } from './campaignAttribution';
import { evaluateAnalyticsRuntimeConfig } from './ga4Config';

export const ANALYTICS_CONSENT_STORAGE_KEY = 'sujog_analytics_consent';

export type ConsentStatus = 'unset' | 'accepted' | 'declined';

type ConsentListener = (status: ConsentStatus) => void;

const consentListeners = new Set<ConsentListener>();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function getStoredConsentStatus(): ConsentStatus {
  if (typeof window === 'undefined') {
    return 'unset';
  }

  try {
    const stored = window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    if (stored === 'accepted' || stored === 'declined') {
      return stored;
    }
    // Support compact JSON format if present
    if (stored && stored.startsWith('{')) {
      const parsed = JSON.parse(stored) as { status?: unknown };
      if (parsed.status === 'accepted' || parsed.status === 'declined') {
        return parsed.status;
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return 'unset';
}

export function subscribeConsentChange(listener: ConsentListener): () => void {
  consentListeners.add(listener);
  return () => {
    consentListeners.delete(listener);
  };
}

function notifyConsentListeners(status: ConsentStatus): void {
  consentListeners.forEach((listener) => {
    try {
      listener(status);
    } catch {
      // Never allow listener errors to disrupt UI state
    }
  });
}

/**
 * Removes accessible Google Analytics cookies (_ga, _gid, _gat, _ga_*) across
 * common domain permutations when the visitor declines or withdraws consent.
 */
export function clearAnalyticsCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  const rawCookies = document.cookie ? document.cookie.split(';') : [];
  const analyticsCookieNames = rawCookies
    .map((entry) => entry.split('=')[0]?.trim())
    .filter(
      (name): name is string =>
        Boolean(name) &&
        (name === '_ga' ||
          name === '_gid' ||
          name === '_gat' ||
          name.startsWith('_ga_') ||
          name.startsWith('_gat_'))
    );

  // Ensure standard names are also cleared proactively
  for (const standardName of ['_ga', '_gid', '_gat']) {
    if (!analyticsCookieNames.includes(standardName)) {
      analyticsCookieNames.push(standardName);
    }
  }

  const hostname = window.location.hostname;
  const hostParts = hostname.split('.');
  const domainCandidates = new Set<string>(['', hostname, `.${hostname}`]);
  if (hostParts.length >= 2) {
    const rootDomain = hostParts.slice(-2).join('.');
    domainCandidates.add(rootDomain);
    domainCandidates.add(`.${rootDomain}`);
  }

  const expiry = 'Thu, 01 Jan 1970 00:00:00 GMT';
  for (const name of analyticsCookieNames) {
    for (const domain of domainCandidates) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=${expiry}; path=/${domainAttr}`;
    }
  }
}

function setGaDisableFlag(measurementId: string | null, disabled: boolean): void {
  if (typeof window === 'undefined' || !measurementId) return;
  window[`ga-disable-${measurementId}`] = disabled;
}

export function setAnalyticsConsent(choice: 'accepted' | 'declined'): void {
  const runtime = evaluateAnalyticsRuntimeConfig();

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors
    }
  }

  if (choice === 'declined') {
    setGaDisableFlag(runtime.measurementId, true);

    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      try {
        window.gtag('consent', 'update', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
        });
      } catch {
        // Safe noop
      }
    }

    clearAnalyticsCookies();
    clearStoredCampaignAttribution();
    syncCampaignAttributionWithConsent(false);
  } else {
    setGaDisableFlag(runtime.measurementId, false);
    if (runtime.mode !== 'disabled') {
      syncCampaignAttributionWithConsent(true);
    }
  }

  notifyConsentListeners(choice);
}

export function withdrawAnalyticsConsent(): void {
  setAnalyticsConsent('declined');
}
