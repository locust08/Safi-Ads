"use client";

import { useState } from "react";
import { MessageSquareMore } from "lucide-react";

import { Button } from "@/components/ui/button";
import { trackLeadFormSubmitSuccess } from "@/lib/analytics";
import {
  CLICK_ID_PARAM_KEYS,
  extractTrackingParams,
  mergeUtmPayload,
  parseUtmPayload,
  UTM_COOKIE_NAME,
  UTM_PARAM_KEYS,
  type UtmPayload,
} from "@/lib/utm";

const HIDDEN_FIELD_NAMES = [
  ...UTM_PARAM_KEYS,
  ...CLICK_ID_PARAM_KEYS,
  "landing_page_url",
  "referrer",
] as const;

const ENQUIRY_OPTIONS = [
  "Product enquiry",
  "Skincare routine advice",
  "Order support",
  "Brand partnership",
] as const;

const ISSUE_MESSAGES: Record<string, string> = {
  google_sheets_not_configured: "Google Sheets is not configured yet",
  google_sheets_sync_failed: "Google Sheets sync failed",
};

const INITIAL_FORM_VALUES = {
  name: "",
  phone: "",
  email: "",
  enquiry_type: "",
  message: "",
};

type HiddenFieldName = (typeof HIDDEN_FIELD_NAMES)[number];
type LeadFormValues = typeof INITIAL_FORM_VALUES;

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

function resolveTrackingFields() {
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
  });
}

export function HomeLeadForm() {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [trackingFields] = useState<UtmPayload>(resolveTrackingFields);
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  function updateField<K extends keyof LeadFormValues>(
    field: K,
    value: LeadFormValues[K],
  ) {
    setFormValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  }

  function formatIssues(issues: string[]) {
    return issues.map((issue) => ISSUE_MESSAGES[issue] ?? issue).join(", ");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitState("submitting");
    setFeedbackMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseBody = (await response.json()) as {
        error?: string;
        whatsappRedirectReady?: boolean;
        whatsappRedirectUrl?: string | null;
        issues?: string[];
      };

      if (!response.ok) {
        throw new Error(
          responseBody.error ?? "Something went wrong. Please try again.",
        );
      }

      trackLeadFormSubmitSuccess({
        formName: "home_footer_lead_form",
        pagePath: window.location.pathname,
        pageUrl: window.location.href,
        tracking: trackingFields,
      });

      setFormValues(INITIAL_FORM_VALUES);
      setSubmitState("success");

      if (responseBody.whatsappRedirectReady && responseBody.whatsappRedirectUrl) {
        setFeedbackMessage(
          "Thanks. Your details have been saved. Redirecting you to WhatsApp...",
        );
        window.setTimeout(() => {
          window.location.assign(responseBody.whatsappRedirectUrl!);
        }, 350);
        return;
      }

      setFeedbackMessage(
        responseBody.issues?.length
          ? `Thanks. Your details have been saved, but the final redirect is waiting on: ${formatIssues(responseBody.issues)}.`
          : "Thanks. Your details have been saved successfully, but WhatsApp redirect is not ready yet.",
      );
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
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      {HIDDEN_FIELD_NAMES.map((fieldName) => (
        <input
          key={fieldName}
          name={fieldName}
          suppressHydrationWarning
          type="hidden"
          value={trackingFields[fieldName as HiddenFieldName] ?? ""}
        />
      ))}

      <div className="grid gap-2 sm:grid-cols-2">
        <input
          autoComplete="name"
          className="w-full rounded bg-slate-800 px-4 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:ring-1 focus:ring-primary"
          name="name"
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Your name"
          required
          type="text"
          value={formValues.name}
        />
        <input
          autoComplete="tel"
          className="w-full rounded bg-slate-800 px-4 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:ring-1 focus:ring-primary"
          name="phone"
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="+60123456789"
          required
          type="tel"
          value={formValues.phone}
        />
      </div>

      <input
        autoComplete="email"
        className="w-full rounded bg-slate-800 px-4 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:ring-1 focus:ring-primary"
        name="email"
        onChange={(event) => updateField("email", event.target.value)}
        placeholder="Your email"
        required
        type="email"
        value={formValues.email}
      />

      <select
        className="w-full rounded bg-slate-800 px-4 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-primary"
        name="enquiry_type"
        onChange={(event) => updateField("enquiry_type", event.target.value)}
        required
        value={formValues.enquiry_type}
      >
        <option value="">Select enquiry type</option>
        {ENQUIRY_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <textarea
        className="min-h-24 w-full rounded bg-slate-800 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:ring-1 focus:ring-primary"
        name="message"
        onChange={(event) => updateField("message", event.target.value)}
        placeholder="Tell us what you would like help with"
        rows={3}
        value={formValues.message}
      />

      <Button
        className="h-11 w-full justify-center gap-2 rounded bg-primary text-sm font-bold text-white shadow-none"
        disabled={submitState === "submitting"}
        type="submit"
      >
        <MessageSquareMore className="size-4" />
        {submitState === "submitting" ? "Submitting..." : "Enquire on WhatsApp"}
      </Button>

      <p
        aria-live="polite"
        className={
          submitState === "error"
            ? "text-sm text-rose-300"
            : "text-sm text-slate-400"
        }
      >
        {feedbackMessage ||
          "Share your details to continue to WhatsApp once processing is complete."}
      </p>
    </form>
  );
}
