"use client";

import { useEffect } from "react";

import { trackPurchase } from "@/lib/analytics";

const PURCHASE_STORAGE_KEY = "safi_tracked_purchases";

function readTrackedPurchases() {
  try {
    const value = window.sessionStorage.getItem(PURCHASE_STORAGE_KEY);

    if (!value) {
      return [];
    }

    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function writeTrackedPurchases(orderIds: string[]) {
  window.sessionStorage.setItem(
    PURCHASE_STORAGE_KEY,
    JSON.stringify(orderIds.slice(-20)),
  );
}

export function ThankYouAnalyticsTracker({
  orderId,
  productId,
  productName,
  quantity,
  value,
}: {
  orderId: string;
  productId: string;
  productName: string;
  quantity: number;
  value: number;
}) {
  useEffect(() => {
    const trackedPurchases = readTrackedPurchases();

    if (trackedPurchases.includes(orderId)) {
      return;
    }

    trackPurchase({
      orderId,
      pagePath: window.location.pathname,
      pageUrl: window.location.href,
      productId,
      productName,
      quantity,
      value,
    });

    writeTrackedPurchases([...trackedPurchases, orderId]);
  }, [orderId, productId, productName, quantity, value]);

  return null;
}
