"use client";

import { useEffect, useRef } from "react";

import { trackBeginCheckout } from "@/lib/analytics";

export function ShopAnalyticsTracker({
  productId,
  productName,
  quantity,
  value,
}: {
  productId: string;
  productName: string;
  quantity: number;
  value: number;
}) {
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (hasTrackedRef.current) {
      return;
    }

    hasTrackedRef.current = true;

    trackBeginCheckout({
      pagePath: window.location.pathname,
      pageUrl: window.location.href,
      productId,
      productName,
      quantity,
      value,
    });
  }, [productId, productName, quantity, value]);

  return null;
}
