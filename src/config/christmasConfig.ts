import { useEffect, useState } from 'react';
import { BUSINESS_CONFIG, DetailPackage } from './businessConfig';

/**
 * CREWW MOBILE AUTO DETAILING — Temporary Christmas Campaign Configuration
 * Active window: December 16, 2026 00:00:00 America/New_York
 * Ends: December 25, 2026 23:59:59 America/New_York
 * Automatic restoration: December 26, 2026 00:00:00 America/New_York
 */
export const CHRISTMAS_THEME_ENABLED = true;

// December in America/New_York is EST (UTC-05:00)
export const CHRISTMAS_CAMPAIGN_START = '2026-12-16T00:00:00-05:00';
export const CHRISTMAS_CAMPAIGN_END = '2026-12-25T23:59:59-05:00';
export const CHRISTMAS_RESTORE_AT = '2026-12-26T00:00:00-05:00';

export const CHRISTMAS_INTERIOR_EXTERIOR_ORIGINAL_PRICE = 319;
export const CHRISTMAS_INTERIOR_EXTERIOR_PRICE = 199;
export const CHRISTMAS_INTERIOR_ONLY_ORIGINAL_PRICE = 229;
export const CHRISTMAS_INTERIOR_ONLY_PRICE = 189;
export const CHRISTMAS_HERO_IMAGE =
  '/assets/images/hero_christmas_luxury_car_1797434561330.jpg';

const START_MS = Date.parse(CHRISTMAS_CAMPAIGN_START);
const END_MS = Date.parse(CHRISTMAS_CAMPAIGN_END);
const RESTORE_MS = Date.parse(CHRISTMAS_RESTORE_AT);

export interface CountdownRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

/**
 * Returns the effective "now" Date.
 * In production builds, strictly uses the real system clock `new Date()`.
 * In local development (`import.meta.env.DEV`) only, optionally reads
 * `?christmasPreviewDate=...` for dual-state verification (e.g. Dec 20 vs Dec 26).
 */
export function getEffectiveCampaignNow(): Date {
  const isDev =
    typeof import.meta !== 'undefined' &&
    Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);

  if (isDev && typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const override = params.get('christmasPreviewDate');
      if (override) {
        const parsed = new Date(override);
        if (!Number.isNaN(parsed.getTime())) {
          return parsed;
        }
      }
    } catch {
      // Fall through to real clock
    }
  }

  return new Date();
}

/**
 * Evaluates whether the temporary Christmas campaign is currently active
 * using America/New_York timestamps. Automatically returns false starting
 * December 26, 2026 at 12:00:00 AM America/New_York.
 */
export function isChristmasCampaignActive(now: Date = getEffectiveCampaignNow()): boolean {
  if (!CHRISTMAS_THEME_ENABLED) return false;
  const nowMs = now.getTime();
  return nowMs >= START_MS && nowMs < RESTORE_MS;
}

/**
 * Calculates remaining Days | Hours | Minutes | Seconds until
 * December 25, 2026 at 11:59:59 PM America/New_York. Clamped >= 0.
 */
export function getCountdownRemaining(now: Date = getEffectiveCampaignNow()): CountdownRemaining {
  const diff = Math.max(0, END_MS - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
  };
}

/**
 * Returns the active package catalog:
 * - During Christmas campaign:
 *   - Interior-Only: Original $229 -> Christmas Offer $189 (Save $40)
 *   - Interior + Exterior: Original $319 -> Christmas Offer $199 (Save $120)
 * - Outside campaign: Exact original BUSINESS_CONFIG.packages ($169 / $189 / $229 with $299 regular for Full).
 */
export function getActivePackages(isChristmasActive: boolean): DetailPackage[] {
  if (!isChristmasActive) {
    return BUSINESS_CONFIG.packages;
  }

  return BUSINESS_CONFIG.packages.map((pkg) => {
    if (pkg.id === 'interior-detailing') {
      const savings = Math.max(
        0,
        CHRISTMAS_INTERIOR_ONLY_ORIGINAL_PRICE - CHRISTMAS_INTERIOR_ONLY_PRICE
      );
      return {
        ...pkg,
        regularPrice: CHRISTMAS_INTERIOR_ONLY_ORIGINAL_PRICE,
        offerPrice: CHRISTMAS_INTERIOR_ONLY_PRICE,
        specialOfferPrice: CHRISTMAS_INTERIOR_ONLY_PRICE,
        savings,
        badge: `Christmas Special · Save $${savings}`,
      };
    }

    if (pkg.id === 'full-detailing') {
      const savings = Math.max(
        0,
        CHRISTMAS_INTERIOR_EXTERIOR_ORIGINAL_PRICE - CHRISTMAS_INTERIOR_EXTERIOR_PRICE
      );
      return {
        ...pkg,
        regularPrice: CHRISTMAS_INTERIOR_EXTERIOR_ORIGINAL_PRICE,
        offerPrice: CHRISTMAS_INTERIOR_EXTERIOR_PRICE,
        specialOfferPrice: CHRISTMAS_INTERIOR_EXTERIOR_PRICE,
        savings,
        badge: `Christmas Best Value · Save $${savings}`,
      };
    }

    return pkg;
  });
}

/**
 * Synchronous-init React hook for seasonal campaign state and 1-second countdown ticks.
 * Re-evaluates on mount and every second so open tabs seamlessly restore original
 * branding and pricing at 12:00:00 AM America/New_York on December 26, 2026.
 */
export function useChristmasCampaign() {
  const [now, setNow] = useState<Date>(() => getEffectiveCampaignNow());

  useEffect(() => {
    // Preserve time progression even when previewing a simulated start timestamp in dev
    const initialRealMs = Date.now();
    const initialEffectiveMs = getEffectiveCampaignNow().getTime();
    const offsetMs = initialEffectiveMs - initialRealMs;

    const tick = () => {
      setNow(new Date(Date.now() + offsetMs));
    };

    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const isChristmasActive = isChristmasCampaignActive(now);
  const countdown = getCountdownRemaining(now);
  const activePackages = getActivePackages(isChristmasActive);

  return {
    now,
    isChristmasActive,
    countdown,
    activePackages,
  };
}
