export type CookieConsentStatus = "accepted" | "declined" | null;

const STORAGE_KEY = "da_cookie_consent";
const COOKIE_NAME = "da_cookie_consent";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function getCookieConsent(): CookieConsentStatus {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "declined") {
      return stored;
    }
    const match = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=(accepted|declined)(?:;|$)`)
    );
    if (match && (match[1] === "accepted" || match[1] === "declined")) {
      return match[1];
    }
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
  return null;
}

export function setCookieConsent(status: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, status);
  } catch {
    // Ignore storage write errors
  }

  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_NAME}=${status}; max-age=${ONE_YEAR_SECONDS}; path=/; SameSite=Lax${secure}`;
  } catch {
    // Ignore cookie write errors
  }

  applyConsentToAnalytics(status);
  window.dispatchEvent(new CustomEvent("dubai-consent-change", { detail: status }));
}

export function applyConsentToAnalytics(status: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  const granted = status === "accepted";

  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  };

  if (typeof win.gtag === "function") {
    win.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
    });
  }

  if (typeof win.clarity === "function") {
    win.clarity("consent", granted);
  }
}
