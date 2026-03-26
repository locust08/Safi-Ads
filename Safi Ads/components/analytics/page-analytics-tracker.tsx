"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { trackPageView } from "@/lib/analytics";

export function PageAnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const queryString = searchParams.toString();
    const trackingKey = queryString ? `${pathname}?${queryString}` : pathname;

    if (lastTrackedKeyRef.current === trackingKey) {
      return;
    }

    lastTrackedKeyRef.current = trackingKey;

    trackPageView({
      pagePath: pathname,
      pageTitle: document.title,
      pageUrl: window.location.href,
      pageQuery: queryString,
    });
  }, [pathname, searchParams]);

  return null;
}
