export type AnalyticsEvent = "whatsapp_click" | "form_submit" | "quote_cta_click";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: AnalyticsEvent, parameters?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, parameters);
}
