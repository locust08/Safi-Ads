export const UTM_COOKIE_NAME = "safi_utm";
export const UTM_COOKIE_MAX_AGE = 60 * 60 * 24 * 90;

export const UTM_PARAM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export const CLICK_ID_PARAM_KEYS = [
  "gclid",
  "fbclid",
  "ttclid",
  "msclkid",
] as const;

export const TRACKING_PARAM_KEYS = [
  ...UTM_PARAM_KEYS,
  ...CLICK_ID_PARAM_KEYS,
] as const;

export type UtmParamKey = (typeof UTM_PARAM_KEYS)[number];
export type ClickIdParamKey = (typeof CLICK_ID_PARAM_KEYS)[number];
export type TrackingParamKey = (typeof TRACKING_PARAM_KEYS)[number];

export type UtmPayload = Partial<Record<TrackingParamKey, string>> & {
  captured_at?: string;
  landing_page_url?: string;
  referrer?: string;
};

export function extractTrackingParams(searchParams: URLSearchParams): UtmPayload {
  const utmPayload: UtmPayload = {};

  for (const key of TRACKING_PARAM_KEYS) {
    const value = searchParams.get(key);

    if (value) {
      utmPayload[key] = value;
    }
  }

  return utmPayload;
}

export function hasTrackingParams(utmPayload: UtmPayload) {
  return TRACKING_PARAM_KEYS.some((key) => Boolean(utmPayload[key]));
}

export function mergeUtmPayload(
  currentPayload: UtmPayload,
  nextPayload: UtmPayload,
) {
  return {
    ...currentPayload,
    ...nextPayload,
  };
}

export function serializeUtmPayload(payload: UtmPayload) {
  return JSON.stringify(payload);
}

export function parseUtmPayload(value?: string | null): UtmPayload | null {
  if (!value) {
    return null;
  }

  try {
    const parsed = JSON.parse(value);

    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    const utmPayload: UtmPayload = {};

    for (const key of TRACKING_PARAM_KEYS) {
      const param = parsed[key];

      if (typeof param === "string" && param.length > 0) {
        utmPayload[key] = param;
      }
    }

    if (typeof parsed.captured_at === "string") {
      utmPayload.captured_at = parsed.captured_at;
    }

    if (typeof parsed.landing_page_url === "string") {
      utmPayload.landing_page_url = parsed.landing_page_url;
    } else if (typeof parsed.landing_page === "string") {
      utmPayload.landing_page_url = parsed.landing_page;
    }

    if (typeof parsed.referrer === "string") {
      utmPayload.referrer = parsed.referrer;
    }

    return hasTrackingParams(utmPayload) ? utmPayload : null;
  } catch {
    return null;
  }
}
