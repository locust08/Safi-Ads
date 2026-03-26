"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { pushDataLayerEvent } from "@/lib/analytics";
import {
  extractTrackingParams,
  hasTrackingParams,
  mergeUtmPayload,
  parseUtmPayload,
  serializeUtmPayload,
  UTM_COOKIE_MAX_AGE,
  UTM_COOKIE_NAME,
  type UtmPayload,
} from "@/lib/utm";

declare global {
  interface Window {
    __SAFI_UTM__?: UtmPayload | null;
  }
}

function readCookie(name: string) {
  const cookies = document.cookie.split("; ");

  for (const cookie of cookies) {
    const [cookieName, ...cookieValue] = cookie.split("=");

    if (cookieName === name) {
      return decodeURIComponent(cookieValue.join("="));
    }
  }

  return null;
}

function writeCookie(name: string, value: string) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";

  document.cookie =
    `${name}=${encodeURIComponent(value)}; Max-Age=${UTM_COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

export function UtmTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const cookiePayload = parseUtmPayload(readCookie(UTM_COOKIE_NAME)) ?? {};
    const searchPayload = extractTrackingParams(
      new URLSearchParams(searchParams.toString()),
    );
    const hasFreshTracking = hasTrackingParams(searchPayload);
    const utmPayload = mergeUtmPayload(cookiePayload, {
      ...searchPayload,
      landing_page_url: hasFreshTracking
        ? window.location.href
        : cookiePayload.landing_page_url,
      referrer: cookiePayload.referrer || document.referrer || undefined,
      captured_at: hasFreshTracking
        ? new Date().toISOString()
        : cookiePayload.captured_at,
    });

    window.__SAFI_UTM__ = utmPayload;

    if (!hasTrackingParams(utmPayload)) {
      return;
    }

    writeCookie(UTM_COOKIE_NAME, serializeUtmPayload(utmPayload));

    pushDataLayerEvent("utm_context", {
      page_path: pathname,
      page_query: searchParams.toString(),
      ...utmPayload,
    });
  }, [pathname, searchParams]);

  return null;
}
