import { parsePhoneNumberFromString } from "libphonenumber-js";

type NullableString = string | null;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

function normalizeOptionalString(value: unknown): NullableString {
  if (typeof value !== "string") {
    return null;
  }

  const trimmedValue = value.trim();

  return trimmedValue.length > 0 ? trimmedValue : null;
}

export type LeadSubmissionPayload = {
  name?: string;
  phone?: string;
  email?: string;
  enquiry_type?: string;
  message?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  click_id?: string;
  gclid?: string;
  fbclid?: string;
  ttclid?: string;
  msclkid?: string;
  landing_page_url?: string;
  referrer?: string;
};

export type PreparedLeadInsert = {
  name: NullableString;
  phone: NullableString;
  email: string;
  enquiry_type: NullableString;
  message: NullableString;
  utm_source: NullableString;
  utm_medium: NullableString;
  utm_campaign: NullableString;
  utm_content: NullableString;
  utm_term: NullableString;
  click_id: NullableString;
  landing_page_url: NullableString;
  referrer: NullableString;
  user_agent: NullableString;
};

function normalizePhoneNumber(value: unknown): NullableString {
  const rawPhone = normalizeOptionalString(value);

  if (!rawPhone) {
    return null;
  }

  const parsedPhoneNumber =
    parsePhoneNumberFromString(rawPhone) ??
    parsePhoneNumberFromString(rawPhone, "MY");

  if (!parsedPhoneNumber?.isValid()) {
    return null;
  }

  return parsedPhoneNumber.number;
}

export function prepareLeadInsert(
  payload: LeadSubmissionPayload,
  userAgent?: string | null,
): { ok: true; data: PreparedLeadInsert } | { ok: false; error: string } {
  const name = normalizeOptionalString(payload.name);
  const phone = normalizePhoneNumber(payload.phone);
  const email = normalizeOptionalString(payload.email);
  const enquiryType = normalizeOptionalString(payload.enquiry_type);

  if (!name) {
    return { ok: false, error: "Name is required." };
  }

  if (!phone) {
    return {
      ok: false,
      error: "Please enter a valid phone number with country code.",
    };
  }

  if (!email) {
    return { ok: false, error: "Email is required." };
  }

  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (!enquiryType) {
    return { ok: false, error: "Please select an enquiry type." };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      email: email.toLowerCase(),
      enquiry_type: enquiryType,
      message: normalizeOptionalString(payload.message),
      utm_source: normalizeOptionalString(payload.utm_source),
      utm_medium: normalizeOptionalString(payload.utm_medium),
      utm_campaign: normalizeOptionalString(payload.utm_campaign),
      utm_content: normalizeOptionalString(payload.utm_content),
      utm_term: normalizeOptionalString(payload.utm_term),
      click_id:
        normalizeOptionalString(payload.click_id) ??
        normalizeOptionalString(payload.gclid) ??
        normalizeOptionalString(payload.fbclid) ??
        normalizeOptionalString(payload.ttclid) ??
        normalizeOptionalString(payload.msclkid),
      landing_page_url: normalizeOptionalString(payload.landing_page_url),
      referrer: normalizeOptionalString(payload.referrer),
      user_agent: normalizeOptionalString(userAgent),
    },
  };
}
