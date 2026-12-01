import { isOwnerExcluded } from "./ownerExclusion";

/**
 * Unified telemetry helper: Google Analytics 4 + Microsoft Clarity
 */
export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;

  // If visitor is the verified site owner, completely suppress all event telemetry
  if (isOwnerExcluded()) {
    return;
  }

  try {
    const win = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: unknown[];
      clarity?: (...args: unknown[]) => void;
    };
    if (typeof win.gtag === "function") {
      win.gtag("event", eventName, params);
    } else if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({ event: eventName, ...params });
    }

    if (typeof win.clarity === "function") {
      win.clarity("event", eventName);
    }
  } catch (err) {
    console.warn("Analytics event error:", err);
  }
}

/**
 * Sets a custom segmentation tag in Microsoft Clarity (e.g. site language or page type)
 */
export function setClarityTag(key: string, value: string | string[]) {
  if (typeof window === "undefined" || isOwnerExcluded()) return;

  try {
    const win = window as unknown as { clarity?: (...args: unknown[]) => void };
    if (typeof win.clarity === "function") {
      win.clarity("set", key, value);
    }
  } catch {
    // Ignore Clarity tag failures
  }
}
