import {
  CLICK_ID_PARAM_KEYS,
  extractTrackingParams,
  mergeUtmPayload,
  parseUtmPayload,
  UTM_COOKIE_NAME,
  UTM_PARAM_KEYS,
  type UtmPayload,
} from "@/lib/utm";

export const HIDDEN_TRACKING_FIELD_NAMES = [
  ...UTM_PARAM_KEYS,
  ...CLICK_ID_PARAM_KEYS,
  "landing_page_url",
  "referrer",
] as const;

export type HiddenTrackingFieldName =
  (typeof HIDDEN_TRACKING_FIELD_NAMES)[number];

function readCookie(name: string) {
  if (typeof document === "undefined") {
    return null;
  }

  const cookies = document.cookie.split("; ");

  for (const cookie of cookies) {
    const [cookieName, ...cookieValue] = cookie.split("=");

    if (cookieName === name) {
      return decodeURIComponent(cookieValue.join("="));
    }
  }

  return null;
}

export function resolveTrackingFields() {
  if (typeof window === "undefined") {
    return {};
  }

  const cookiePayload = parseUtmPayload(readCookie(UTM_COOKIE_NAME)) ?? {};
  const searchPayload = extractTrackingParams(
    new URLSearchParams(window.location.search),
  );

  return mergeUtmPayload(cookiePayload, {
    ...searchPayload,
    landing_page_url: window.location.href,
    referrer: document.referrer || cookiePayload.referrer,
  }) satisfies UtmPayload;
}
