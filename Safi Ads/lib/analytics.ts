import type { UtmPayload } from "@/lib/utm";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

export function pushDataLayerEvent(
  event: string,
  payload: AnalyticsPayload = {},
) {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...payload,
  });
}

function getTrackingEventFields(tracking?: UtmPayload | null): AnalyticsPayload {
  if (!tracking) {
    return {};
  }

  return {
    utm_source: tracking.utm_source,
    utm_medium: tracking.utm_medium,
    utm_campaign: tracking.utm_campaign,
    utm_content: tracking.utm_content,
    utm_term: tracking.utm_term,
    gclid_present: Boolean(tracking.gclid),
    fbclid_present: Boolean(tracking.fbclid),
    ttclid_present: Boolean(tracking.ttclid),
    msclkid_present: Boolean(tracking.msclkid),
    landing_page_url: tracking.landing_page_url,
    referrer: tracking.referrer,
  };
}

export function trackLeadFormSubmitSuccess({
  formName,
  pagePath,
  pageUrl,
  tracking,
}: {
  formName: string;
  pagePath?: string;
  pageUrl?: string;
  tracking?: UtmPayload | null;
}) {
  pushDataLayerEvent("lead_form_submit_success", {
    form_name: formName,
    page_path: pagePath,
    page_url: pageUrl,
    ...getTrackingEventFields(tracking),
  });
}
