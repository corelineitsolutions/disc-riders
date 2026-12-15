"use client";

import { siteConfig } from "@/config/site";

export const CONSENT_STORAGE_KEY = "disc_rider_cookie_consent_v1";

export type ConsentState = "accepted" | "declined" | "unset";

export type TrackableEventName =
  | "download_cta_click"
  | "google_play_click"
  | "app_store_click"
  | "trailer_view"
  | "contact_form_submit"
  | "data_deletion_submit";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function getConsentState(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
    return "unset";
  } catch {
    return "unset";
  }
}

export function setConsentState(state: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
    window.dispatchEvent(
      new CustomEvent("disc-rider-consent-change", { detail: state })
    );
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function hasAnalyticsConfig(): boolean {
  const { ga4Id, gtmId, metaPixelId, googleAdsId } = siteConfig.analytics;
  return Boolean(ga4Id || gtmId || metaPixelId || googleAdsId);
}

/**
 * Fires marketing/analytics events strictly when:
 * 1) The user has explicitly granted analytics consent, AND
 * 2) A valid tracker ID is configured in `siteConfig.analytics`.
 */
export function trackEvent(
  eventName: TrackableEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (getConsentState() !== "accepted") return;

  const { ga4Id, gtmId, metaPixelId, googleAdsId } = siteConfig.analytics;

  if ((ga4Id || googleAdsId) && typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }

  if (gtmId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...(params ?? {}),
    });
  }

  if (metaPixelId && typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, params ?? {});
  }
}
