/**
 * Centralized promotional campaign & hero carousel configuration.
 *
 * Single source of truth consumed by:
 * - HomepageHeroCarousel (slide ordering, active filtering, per-slide duration, WhatsApp links)
 * - Navbar top announcement bar (synchronized expiry, no duplicate bars)
 * - Home.tsx indexable HTML offer & shipping copy
 * - entry-server.tsx dynamic first-slide preload tag
 *
 * To disable or adjust a campaign, edit this file only.
 */

import { CLOUDINARY_MEDIA } from '../data/cloudinaryMedia';

export type PromotionId = 'winter-sale' | 'free-shipping';

export interface PromotionConfig {
  id: PromotionId;
  batchCode: string;
  imageUrl: string;
  width: 2048;
  height: 768;
  enabled: boolean;
  /** ISO-8601 expiry timestamp with timezone offset; null means permanent unless disabled. */
  expiresAt: string | null;
  /** Autoplay dwell time in milliseconds when shown in rotational UI. */
  slideDurationMs: number;
  productCategory: string;
  categoryId: string;
  enquiryType: 'homepage' | 'general' | 'delivery_enquiry';
}

export const PROMOTIONAL_CAMPAIGNS: Record<PromotionId, PromotionConfig> = {
  'winter-sale': {
    id: 'winter-sale',
    batchCode: 'SUJOG-WS-001',
    imageUrl: CLOUDINARY_MEDIA.promoWinterSaleBanner,
    width: 2048,
    height: 768,
    enabled: true,
    // Valid through 31 January 2027 (expires at start of 1 Feb 2027 IST)
    expiresAt: '2027-02-01T00:00:00+05:30',
    slideDurationMs: 7000,
    productCategory: 'sarees',
    categoryId: 'winter-sale-sarees',
    enquiryType: 'homepage',
  },
  'free-shipping': {
    id: 'free-shipping',
    batchCode: 'SUJOG-SHP-002',
    imageUrl: CLOUDINARY_MEDIA.promoFreeShippingBanner,
    width: 2048,
    height: 768,
    enabled: true,
    // Permanent unless manually disabled via `enabled: false`
    expiresAt: null,
    slideDurationMs: 7000,
    productCategory: 'shipping',
    categoryId: 'shipping-policy',
    enquiryType: 'delivery_enquiry',
  },
};

export const ANNOUNCEMENT_ROTATION_INTERVAL_MS = 5000;

export type AnnouncementActionType = 'whatsapp' | 'route';

export interface AnnouncementConfig {
  id: string;
  /** Optional link to a hero campaign in PROMOTIONAL_CAMPAIGNS (single source of truth). */
  promotionId?: PromotionId;
  /** Used when not linked to a hero campaign. */
  enabled: boolean;
  /** Lower number displays earlier; Winter Sale uses 1 so it is always first when active. */
  priority: number;
  /** Optional ISO-8601 start timestamp with timezone offset. */
  startsAt?: string | null;
  /** ISO-8601 expiry timestamp with timezone offset; null means permanent unless disabled. */
  expiresAt: string | null;
  actionType: AnnouncementActionType;
  /** Internal path for `actionType: 'route'` (localized automatically). */
  routePath?: string;
  /** Translation key inside `t.home.hero.promotions`. */
  copyKey: 'winterSaleAnnouncement' | 'newArrivalsAnnouncement';
  batchCode?: string;
  productCategory?: string;
  categoryId?: string;
  enquiryType?: 'homepage' | 'general' | 'new_arrivals' | 'delivery_enquiry';
}

export const PROMOTIONAL_ANNOUNCEMENTS: readonly AnnouncementConfig[] = [
  {
    id: 'winter-sale',
    promotionId: 'winter-sale',
    enabled: PROMOTIONAL_CAMPAIGNS['winter-sale'].enabled,
    priority: 1,
    startsAt: null,
    expiresAt: PROMOTIONAL_CAMPAIGNS['winter-sale'].expiresAt,
    actionType: 'whatsapp',
    copyKey: 'winterSaleAnnouncement',
    batchCode: PROMOTIONAL_CAMPAIGNS['winter-sale'].batchCode,
    productCategory: PROMOTIONAL_CAMPAIGNS['winter-sale'].productCategory,
    categoryId: PROMOTIONAL_CAMPAIGNS['winter-sale'].categoryId,
    enquiryType: PROMOTIONAL_CAMPAIGNS['winter-sale'].enquiryType,
  },
  {
    // Shown in the rotating announcement bar only when explicitly enabled here.
    id: 'new-arrivals',
    enabled: false,
    priority: 2,
    startsAt: null,
    expiresAt: null,
    actionType: 'route',
    routePath: '/collections#new-arrivals',
    copyKey: 'newArrivalsAnnouncement',
    categoryId: 'new-arrivals',
    productCategory: 'new_arrivals',
    enquiryType: 'new_arrivals',
  },
];

export const PROMO_WHATSAPP_NUMBER = '918588864841';

export type ExpressMessageIcon = 'shipping' | 'sale' | 'whatsapp' | 'sparkles';

export interface SujogExpressCampaignConfig {
  id: string;
  /** Optional link to PROMOTIONAL_CAMPAIGNS for synchronized expiry/enable state. */
  promotionId?: PromotionId;
  enabled: boolean;
  /** Lower number appears earlier in rotation. */
  priority: number;
  /** Optional ISO-8601 start timestamp with timezone offset. */
  startsAt?: string | null;
  /** ISO-8601 expiry timestamp with timezone offset; null means permanent unless disabled. */
  expiresAt: string | null;
  actionType: AnnouncementActionType;
  /** Internal path for `actionType: 'route'` (automatically localized). */
  routePath?: string;
  /** Key inside `t.home.hero.express.messages`. */
  copyKey: 'freeShipping' | 'winterSale' | 'whatsapp';
  icon: ExpressMessageIcon;
  batchCode?: string;
  productCategory: string;
  categoryId: string;
  enquiryType: 'homepage' | 'general' | 'new_arrivals' | 'delivery_enquiry';
}

/**
 * Configurable campaign messages displayed by the reusable SUJOG Express truck banner.
 * Messages rotate cleanly once per truck trip. Add, reorder, disable, or schedule
 * future campaigns here without changing component code.
 */
export const SUJOG_EXPRESS_CAMPAIGNS: readonly SujogExpressCampaignConfig[] = [
  {
    id: 'express-free-shipping',
    promotionId: 'free-shipping',
    enabled: PROMOTIONAL_CAMPAIGNS['free-shipping'].enabled,
    priority: 1,
    startsAt: null,
    expiresAt: PROMOTIONAL_CAMPAIGNS['free-shipping'].expiresAt,
    actionType: 'whatsapp',
    copyKey: 'freeShipping',
    icon: 'shipping',
    batchCode: PROMOTIONAL_CAMPAIGNS['free-shipping'].batchCode,
    productCategory: 'shipping',
    categoryId: 'shipping-policy',
    enquiryType: 'general',
  },
  {
    id: 'express-winter-sale',
    promotionId: 'winter-sale',
    enabled: PROMOTIONAL_CAMPAIGNS['winter-sale'].enabled,
    priority: 2,
    startsAt: null,
    expiresAt: PROMOTIONAL_CAMPAIGNS['winter-sale'].expiresAt,
    actionType: 'whatsapp',
    copyKey: 'winterSale',
    icon: 'sale',
    batchCode: PROMOTIONAL_CAMPAIGNS['winter-sale'].batchCode,
    productCategory: 'sarees',
    categoryId: 'winter-sale-sarees',
    enquiryType: 'homepage',
  },
  {
    id: 'express-whatsapp',
    enabled: true,
    priority: 3,
    startsAt: null,
    expiresAt: null,
    actionType: 'whatsapp',
    copyKey: 'whatsapp',
    icon: 'whatsapp',
    productCategory: 'general',
    categoryId: 'whatsapp-enquiry',
    enquiryType: 'general',
  },
];

/**
 * Resolves the timestamp used for campaign evaluation.
 * Supports optional build-time `VITE_PROMO_NOW` override for automated expiry verification.
 */
export function resolveCampaignTimestampMs(explicitNowMs?: number): number {
  if (typeof explicitNowMs === 'number' && Number.isFinite(explicitNowMs)) {
    return explicitNowMs;
  }
  const envNow =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_PROMO_NOW === 'string'
      ? import.meta.env.VITE_PROMO_NOW
      : undefined;
  if (envNow) {
    const parsed = Date.parse(envNow);
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }
  return Date.now();
}

export function isPromotionActive(
  promotion: PromotionConfig,
  nowMs?: number
): boolean {
  if (!promotion.enabled) return false;
  if (!promotion.expiresAt) return true;
  const expiryMs = Date.parse(promotion.expiresAt);
  if (Number.isNaN(expiryMs)) return false;
  return resolveCampaignTimestampMs(nowMs) < expiryMs;
}

export function isAnnouncementActive(
  announcement: AnnouncementConfig,
  nowMs?: number
): boolean {
  const current = resolveCampaignTimestampMs(nowMs);
  if (announcement.promotionId) {
    const linked = PROMOTIONAL_CAMPAIGNS[announcement.promotionId];
    if (!linked || !isPromotionActive(linked, current)) {
      return false;
    }
  } else if (!announcement.enabled) {
    return false;
  }

  if (announcement.startsAt) {
    const startMs = Date.parse(announcement.startsAt);
    if (!Number.isNaN(startMs) && current < startMs) {
      return false;
    }
  }

  if (announcement.expiresAt) {
    const expiryMs = Date.parse(announcement.expiresAt);
    if (Number.isNaN(expiryMs) || current >= expiryMs) {
      return false;
    }
  }

  return true;
}

export function getActiveAnnouncements(nowMs?: number): AnnouncementConfig[] {
  const current = resolveCampaignTimestampMs(nowMs);
  return PROMOTIONAL_ANNOUNCEMENTS.filter((item) =>
    isAnnouncementActive(item, current)
  ).sort((a, b) => a.priority - b.priority);
}

export function getActiveAnnouncementPromotion(
  nowMs?: number
): PromotionConfig | null {
  const winterSale = PROMOTIONAL_CAMPAIGNS['winter-sale'];
  if (isPromotionActive(winterSale, nowMs)) {
    return winterSale;
  }
  return null;
}

/**
 * Returns the milliseconds until the next scheduled promotion start or expiry boundary,
 * or null if no enabled promotion has a future transition.
 */
export function getNextPromotionExpiryDelayMs(nowMs?: number): number | null {
  const current = resolveCampaignTimestampMs(nowMs);
  let nearest: number | null = null;

  const considerBoundary = (iso?: string | null) => {
    if (!iso) return;
    const ms = Date.parse(iso);
    if (Number.isNaN(ms) || ms <= current) return;
    const delta = ms - current;
    if (nearest === null || delta < nearest) {
      nearest = delta;
    }
  };

  for (const promo of Object.values(PROMOTIONAL_CAMPAIGNS)) {
    if (!promo.enabled) continue;
    considerBoundary(promo.expiresAt);
  }

  for (const ann of PROMOTIONAL_ANNOUNCEMENTS) {
    if (ann.promotionId && !PROMOTIONAL_CAMPAIGNS[ann.promotionId]?.enabled) {
      continue;
    }
    if (!ann.promotionId && !ann.enabled) continue;
    considerBoundary(ann.startsAt);
    considerBoundary(ann.expiresAt);
  }

  for (const exp of SUJOG_EXPRESS_CAMPAIGNS) {
    if (exp.promotionId && !PROMOTIONAL_CAMPAIGNS[exp.promotionId]?.enabled) {
      continue;
    }
    if (!exp.promotionId && !exp.enabled) continue;
    considerBoundary(exp.startsAt);
    considerBoundary(exp.expiresAt);
  }

  return nearest;
}

export function isExpressCampaignActive(
  campaign: SujogExpressCampaignConfig,
  nowMs?: number
): boolean {
  const current = resolveCampaignTimestampMs(nowMs);
  if (campaign.promotionId) {
    const linked = PROMOTIONAL_CAMPAIGNS[campaign.promotionId];
    if (!linked || !isPromotionActive(linked, current)) {
      return false;
    }
  } else if (!campaign.enabled) {
    return false;
  }

  if (campaign.startsAt) {
    const startMs = Date.parse(campaign.startsAt);
    if (!Number.isNaN(startMs) && current < startMs) {
      return false;
    }
  }

  if (campaign.expiresAt) {
    const expiryMs = Date.parse(campaign.expiresAt);
    if (Number.isNaN(expiryMs) || current >= expiryMs) {
      return false;
    }
  }

  return true;
}

export function getActiveExpressCampaigns(
  nowMs?: number
): SujogExpressCampaignConfig[] {
  const current = resolveCampaignTimestampMs(nowMs);
  return SUJOG_EXPRESS_CAMPAIGNS.filter((item) =>
    isExpressCampaignActive(item, current)
  ).sort((a, b) => a.priority - b.priority);
}

export const MINIMUM_COPYRIGHT_YEAR = 2027;

export function getCopyrightYear(nowMs?: number): number {
  const currentYear = new Date(resolveCampaignTimestampMs(nowMs)).getUTCFullYear();
  return Math.max(MINIMUM_COPYRIGHT_YEAR, currentYear);
}
