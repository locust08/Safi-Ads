import { randomUUID } from "node:crypto";

import type { LeadSubmissionPayload } from "@/lib/leads";
import { formatMyr, getSafiProduct } from "@/lib/products";

type NullableString = string | null;

function normalizeOptionalString(value: unknown): NullableString {
  if (typeof value !== "string") {
    return null;
  }

  const trimmedValue = value.trim();

  return trimmedValue.length > 0 ? trimmedValue : null;
}

function normalizeQuantity(value: unknown) {
  const parsedValue =
    typeof value === "number"
      ? value
      : Number.parseInt(String(value ?? "").trim(), 10);

  if (!Number.isFinite(parsedValue)) {
    return null;
  }

  return Math.min(9, Math.max(1, parsedValue));
}

export type ShopCheckoutPayload = LeadSubmissionPayload & {
  first_name?: string;
  last_name?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  product_id?: string;
  quantity?: number | string;
};

export type PreparedShopCheckout =
  | {
      ok: false;
      error: string;
    }
  | {
      ok: true;
      data: LeadSubmissionPayload;
      orderId: string;
      productId: string;
      productName: string;
      quantity: number;
      total: number;
    };

export function prepareShopCheckout(payload: ShopCheckoutPayload): PreparedShopCheckout {
  const firstName = normalizeOptionalString(payload.first_name);
  const lastName = normalizeOptionalString(payload.last_name);
  const phone = normalizeOptionalString(payload.phone);
  const email = normalizeOptionalString(payload.email);
  const address = normalizeOptionalString(payload.address);
  const city = normalizeOptionalString(payload.city);
  const postalCode = normalizeOptionalString(payload.postal_code);
  const productId = normalizeOptionalString(payload.product_id);
  const quantity = normalizeQuantity(payload.quantity);

  if (!firstName) {
    return { ok: false, error: "First name is required." };
  }

  if (!lastName) {
    return { ok: false, error: "Last name is required." };
  }

  if (!phone) {
    return { ok: false, error: "Phone number is required." };
  }

  if (!email) {
    return { ok: false, error: "Email is required." };
  }

  if (!address) {
    return { ok: false, error: "Address is required." };
  }

  if (!city) {
    return { ok: false, error: "City is required." };
  }

  if (!postalCode) {
    return { ok: false, error: "Postal code is required." };
  }

  if (!productId) {
    return { ok: false, error: "Product is required." };
  }

  if (!quantity) {
    return { ok: false, error: "Quantity is required." };
  }

  const product = getSafiProduct(productId);

  if (product.id !== productId) {
    return { ok: false, error: "Selected product could not be found." };
  }

  const orderId = `SF-${randomUUID().slice(0, 8).toUpperCase()}`;
  const fullName = `${firstName} ${lastName}`;
  const total = Number((product.price * quantity).toFixed(2));

  return {
    ok: true,
    orderId,
    productId: product.id,
    productName: product.orderLabel,
    quantity,
    total,
    data: {
      name: fullName,
      phone,
      email,
      enquiry_type: "Shop checkout",
      message: [
        "Shop checkout submission",
        "",
        `Order ID: ${orderId}`,
        `Product: ${product.orderLabel}`,
        `Product ID: ${product.id}`,
        `Quantity: ${quantity}`,
        `Total: ${formatMyr(total)}`,
        "",
        "Shipping details",
        `Address: ${address}`,
        `City: ${city}`,
        `Postal Code: ${postalCode}`,
        "",
        "Payment",
        "Payment method selected: Credit / Debit Card",
        "Raw card details are not stored or emailed by this app.",
      ].join("\n"),
      utm_source: payload.utm_source,
      utm_medium: payload.utm_medium,
      utm_campaign: payload.utm_campaign,
      utm_content: payload.utm_content,
      utm_term: payload.utm_term,
      click_id:
        payload.click_id ??
        payload.gclid ??
        payload.fbclid ??
        payload.ttclid ??
        payload.msclkid,
      landing_page_url: payload.landing_page_url,
      referrer: payload.referrer,
    },
  };
}
