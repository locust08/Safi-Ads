"use client";

import { useState } from "react";
import Image from "next/image";
import { CreditCard, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  HIDDEN_TRACKING_FIELD_NAMES,
  resolveTrackingFields,
  type HiddenTrackingFieldName,
} from "@/lib/client-tracking";
import { trackLeadFormSubmitSuccess } from "@/lib/analytics";
import { formatMyr, type SafiProduct } from "@/lib/products";
import type { UtmPayload } from "@/lib/utm";

const INITIAL_FORM_VALUES = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  postal_code: "",
};

type ShopCheckoutFormProps = {
  product: SafiProduct;
  quantity: number;
  subtotal: number;
};

type CheckoutFormValues = typeof INITIAL_FORM_VALUES;

type CheckoutResponse = {
  error?: string;
  leadId?: string;
  orderId?: string;
  thankYouUrl?: string;
  emailNotified?: boolean;
  emailNotificationConfigured?: boolean;
};

export function ShopCheckoutForm({
  product,
  quantity,
  subtotal,
}: ShopCheckoutFormProps) {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [trackingFields] = useState<UtmPayload>(resolveTrackingFields);
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  function updateField<K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K],
  ) {
    setFormValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitState("submitting");
    setFeedbackMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseBody = (await response.json()) as CheckoutResponse;

      if (!response.ok) {
        throw new Error(
          responseBody.error ?? "Something went wrong. Please try again.",
        );
      }

      trackLeadFormSubmitSuccess({
        formName: "shop_checkout_form",
        leadId: responseBody.leadId,
        pagePath: window.location.pathname,
        pageUrl: window.location.href,
        tracking: trackingFields,
      });

      setFormValues(INITIAL_FORM_VALUES);
      setSubmitState("success");
      setFeedbackMessage(
        responseBody.emailNotificationConfigured === false
          ? "Order saved. Resend is not configured yet, but we are still redirecting you to the thank-you page."
          : responseBody.emailNotified
            ? "Order saved and notification sent. Redirecting you now..."
            : "Order saved. Redirecting you now...",
      );

      window.setTimeout(() => {
        window.location.assign(
          responseBody.thankYouUrl ??
            `/thank-you?product=${product.id}&qty=${quantity}`,
        );
      }, 350);
    } catch (error) {
      setSubmitState("error");
      setFeedbackMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <form className="grid grid-cols-1 gap-12 lg:grid-cols-2" onSubmit={handleSubmit}>
      {HIDDEN_TRACKING_FIELD_NAMES.map((fieldName) => (
        <input
          key={fieldName}
          name={fieldName}
          suppressHydrationWarning
          type="hidden"
          value={trackingFields[fieldName as HiddenTrackingFieldName] ?? ""}
        />
      ))}

      <input name="product_id" type="hidden" value={product.id} />
      <input name="quantity" type="hidden" value={quantity} />

      <div className="space-y-8">
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs text-primary">
              1
            </span>
            Shipping Details
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              autoComplete="given-name"
              className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="first_name"
              onChange={(event) => updateField("first_name", event.target.value)}
              placeholder="First Name"
              required
              type="text"
              value={formValues.first_name}
            />
            <input
              autoComplete="family-name"
              className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="last_name"
              onChange={(event) => updateField("last_name", event.target.value)}
              placeholder="Last Name"
              required
              type="text"
              value={formValues.last_name}
            />
            <input
              autoComplete="tel"
              className="col-span-2 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="phone"
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="+60123456789"
              required
              type="tel"
              value={formValues.phone}
            />
            <input
              autoComplete="email"
              className="col-span-2 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="email"
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="Email Address"
              required
              type="email"
              value={formValues.email}
            />
            <input
              autoComplete="street-address"
              className="col-span-2 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="address"
              onChange={(event) => updateField("address", event.target.value)}
              placeholder="Address"
              required
              type="text"
              value={formValues.address}
            />
            <input
              autoComplete="address-level2"
              className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="city"
              onChange={(event) => updateField("city", event.target.value)}
              placeholder="City"
              required
              type="text"
              value={formValues.city}
            />
            <input
              autoComplete="postal-code"
              className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              name="postal_code"
              onChange={(event) => updateField("postal_code", event.target.value)}
              placeholder="Postal Code"
              required
              type="text"
              value={formValues.postal_code}
            />
          </div>
        </div>

        <div>
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs text-primary">
              2
            </span>
            Payment Method
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-primary bg-primary/5 p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="size-5 text-primary" />
                <span className="text-sm font-medium">Credit / Debit Card</span>
              </div>
              <div className="flex gap-2">
                <div
                  aria-label="Visa card icon placeholder"
                  className="h-5 w-8 rounded bg-slate-200"
                />
                <div
                  aria-label="Mastercard icon placeholder"
                  className="h-5 w-8 rounded bg-slate-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <input
                className="rounded-lg border border-primary/20 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none"
                disabled
                placeholder="Card details are handled outside this form"
                type="text"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  className="rounded-lg border border-primary/20 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none"
                  disabled
                  placeholder="MM/YY"
                  type="text"
                />
                <input
                  className="rounded-lg border border-primary/20 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none"
                  disabled
                  placeholder="CVC"
                  type="text"
                />
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-500">
              This form submits order, contact, and shipping details only. No raw
              card information is stored or emailed from this microsite.
            </p>
          </div>
        </div>
      </div>

      <aside className="h-fit rounded-xl border border-primary/5 bg-slate-100 p-8">
        <h3 className="mb-6 text-lg font-bold">Order Summary</h3>

        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-white ring-1 ring-primary/10">
                <Image
                  alt={product.alt}
                  className="object-contain p-1"
                  fill
                  sizes="56px"
                  src={product.image}
                />
              </div>
              <div>
                <p className="font-bold uppercase tracking-tight">
                  {product.orderLabel}
                </p>
                <p className="text-slate-500">
                  Qty {quantity} • {product.shippingLabel}
                </p>
              </div>
            </div>
            <span className="font-bold">{formatMyr(subtotal)}</span>
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-6">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Subtotal</span>
            <span>{formatMyr(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Shipping</span>
            <span className="text-xs font-bold uppercase text-green-600">
              Free
            </span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold">
            <span>Total Today</span>
            <span>{formatMyr(subtotal)}</span>
          </div>
        </div>

        <Button
          className="mt-8 flex w-full items-center justify-center gap-2 py-4 text-slate-900"
          disabled={submitState === "submitting"}
          type="submit"
        >
          <Lock className="size-4" />
          {submitState === "submitting" ? "Submitting..." : "Complete Purchase"}
        </Button>

        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.22em] text-slate-500">
          Secure 256-bit SSL Encrypted Payment
        </p>

        <p
          aria-live="polite"
          className={`mt-4 text-sm leading-relaxed ${
            submitState === "error" ? "text-rose-600" : "text-slate-600"
          }`}
        >
          {feedbackMessage ||
            "Submit this checkout form to save the order details and notify the team by email."}
        </p>
      </aside>
    </form>
  );
}
