import { useEffect, useMemo, useState } from 'react';
import {
  PROMOTIONAL_CAMPAIGNS,
  getActiveAnnouncementPromotion,
  getActiveAnnouncements,
  getActiveExpressCampaigns,
  getCopyrightYear,
  getNextPromotionExpiryDelayMs,
  isPromotionActive,
  resolveCampaignTimestampMs,
} from './promotions';
import { HOMEPAGE_HERO_BANNERS, HeroBannerAsset } from '../data/cloudinaryMedia';

const MAX_TIMEOUT_MS = 2_147_483_647; // ~24.85 days (32-bit signed int limit)

export function getActiveHeroBanners(): HeroBannerAsset[] {
  return [...HOMEPAGE_HERO_BANNERS];
}

export function useActivePromotions() {
  const [tick, setTick] = useState(0);

  // Schedule re-evaluation at the next campaign start/expiry boundary (client-side only)
  useEffect(() => {
    const delayMs = getNextPromotionExpiryDelayMs();
    if (delayMs === null) return undefined;

    const clampedDelay = Math.min(Math.max(delayMs + 50, 1000), MAX_TIMEOUT_MS);
    const timer = window.setTimeout(() => {
      setTick((prev) => prev + 1);
    }, clampedDelay);

    return () => window.clearTimeout(timer);
  }, [tick]);

  return useMemo(() => {
    const nowMs = resolveCampaignTimestampMs();
    const activeBanners = getActiveHeroBanners();
    const activeAnnouncements = getActiveAnnouncements(nowMs);
    const activeExpressCampaigns = getActiveExpressCampaigns(nowMs);
    const winterSaleActive = isPromotionActive(
      PROMOTIONAL_CAMPAIGNS['winter-sale'],
      nowMs
    );
    const freeShippingPromo = PROMOTIONAL_CAMPAIGNS['free-shipping'];
    const freeShippingActive = isPromotionActive(freeShippingPromo, nowMs);
    const announcementPromo = getActiveAnnouncementPromotion(nowMs);
    const copyrightYear = getCopyrightYear(nowMs);

    return {
      nowMs,
      activeBanners,
      activeAnnouncements,
      activeExpressCampaigns,
      winterSaleActive,
      freeShippingActive,
      freeShippingPromo,
      announcementPromo,
      copyrightYear,
    };
  }, [tick]);
}
