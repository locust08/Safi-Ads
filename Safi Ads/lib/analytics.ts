import { extractTrackingParams, hasTrackingParams, type UtmPayload } from "@/lib/utm";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    __SAFI_UTM__?: UtmPayload | null;
  }
}

type AnalyticsPayload = Record<string, unknown>;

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

function pushGtagEvent(event: string, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", event, payload);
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

function getResolvedTracking(tracking?: UtmPayload | null) {
  if (tracking) {
    return tracking;
  }

  if (typeof window === "undefined") {
    return null;
  }

  if (window.__SAFI_UTM__) {
    return window.__SAFI_UTM__;
  }

  const locationTracking = extractTrackingParams(
    new URLSearchParams(window.location.search),
  );

  if (!hasTrackingParams(locationTracking)) {
    return null;
  }

  return {
    ...locationTracking,
    landing_page_url: window.location.href,
    referrer: document.referrer || undefined,
  };
}

export function trackPageView({
  pagePath,
  pageTitle,
  pageUrl,
  pageQuery,
  tracking,
}: {
  pagePath: string;
  pageTitle?: string;
  pageUrl?: string;
  pageQuery?: string;
  tracking?: UtmPayload | null;
}) {
  const resolvedTracking = getResolvedTracking(tracking);
  const payload = {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: pageUrl,
    page_query: pageQuery,
    ...getTrackingEventFields(resolvedTracking),
  };

  pushDataLayerEvent("page_view", payload);
  pushGtagEvent("page_view", payload);
}

export function trackLeadFormSubmitSuccess({
  formName,
  leadId,
  pagePath,
  pageUrl,
  tracking,
}: {
  formName: string;
  leadId?: string;
  pagePath?: string;
  pageUrl?: string;
  tracking?: UtmPayload | null;
}) {
  const resolvedTracking = getResolvedTracking(tracking);
  const payload = {
    form_name: formName,
    lead_id: leadId,
    page_path: pagePath,
    page_location: pageUrl,
    page_url: pageUrl,
    ...getTrackingEventFields(resolvedTracking),
  };

  pushDataLayerEvent("lead_form_submit_success", payload);
  pushGtagEvent("generate_lead", payload);
}

export function trackBeginCheckout({
  currency = "MYR",
  pagePath,
  pageUrl,
  productId,
  productName,
  quantity,
  value,
  tracking,
}: {
  currency?: string;
  pagePath?: string;
  pageUrl?: string;
  productId: string;
  productName: string;
  quantity: number;
  value: number;
  tracking?: UtmPayload | null;
}) {
  const resolvedTracking = getResolvedTracking(tracking);
  const payload = {
    currency,
    value,
    page_path: pagePath,
    page_location: pageUrl,
    page_url: pageUrl,
    items: [
      {
        item_id: productId,
        item_name: productName,
        price: value / quantity,
        quantity,
      },
    ],
    ...getTrackingEventFields(resolvedTracking),
  };

  pushDataLayerEvent("begin_checkout", payload);
  pushGtagEvent("begin_checkout", payload);
}

export function trackPurchase({
  currency = "MYR",
  orderId,
  pagePath,
  pageUrl,
  productId,
  productName,
  quantity,
  value,
  tracking,
}: {
  currency?: string;
  orderId: string;
  pagePath?: string;
  pageUrl?: string;
  productId: string;
  productName: string;
  quantity: number;
  value: number;
  tracking?: UtmPayload | null;
}) {
  const resolvedTracking = getResolvedTracking(tracking);
  const payload = {
    transaction_id: orderId,
    currency,
    value,
    page_path: pagePath,
    page_location: pageUrl,
    page_url: pageUrl,
    items: [
      {
        item_id: productId,
        item_name: productName,
        price: value / quantity,
        quantity,
      },
    ],
    ...getTrackingEventFields(resolvedTracking),
  };

  pushDataLayerEvent("purchase", payload);
  pushGtagEvent("purchase", payload);
}

export function trackWhatsAppClick({
  location,
  pagePath,
  pageUrl,
  tracking,
}: {
  location: string;
  pagePath?: string;
  pageUrl?: string;
  tracking?: UtmPayload | null;
}) {
  const resolvedTracking = getResolvedTracking(tracking);
  const payload = {
    contact_method: "whatsapp",
    location,
    page_path: pagePath,
    page_location: pageUrl,
    page_url: pageUrl,
    ...getTrackingEventFields(resolvedTracking),
  };

  pushDataLayerEvent("whatsapp_click", payload);
  pushGtagEvent("contact", payload);
}
