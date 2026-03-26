import "server-only";

export const DEFAULT_WHATSAPP_OPENING_LINE = "Hi, I would like to enquire.";

type WhatsAppLead = {
  id: string;
  created_at: string;
  name: string | null;
  phone: string | null;
  email: string;
  enquiry_type: string | null;
  message: string | null;
  landing_page_url: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  click_id: string | null;
};

function compactLines(lines: Array<string | null | undefined>) {
  return lines.filter((line) => typeof line === "string" && line.trim().length > 0);
}

function normalizeWhatsAppPhoneNumber(phoneNumber?: string) {
  if (!phoneNumber) {
    return null;
  }

  const digitsOnly = phoneNumber.replace(/[^\d]/g, "");

  if (!digitsOnly) {
    return null;
  }

  // Support Malaysia local mobile input like 011-61745814 -> 601161745814.
  if (digitsOnly.startsWith("0")) {
    return `60${digitsOnly.slice(1)}`;
  }

  return digitsOnly;
}

export function buildWhatsAppMessage(lead: WhatsAppLead) {
  const lines = compactLines([
    DEFAULT_WHATSAPP_OPENING_LINE,
    "",
    `Name: ${lead.name ?? "-"}`,
    `Phone: ${lead.phone ?? "-"}`,
    `Email: ${lead.email}`,
    `Enquiry Type: ${lead.enquiry_type ?? "-"}`,
    `Message: ${lead.message ?? "-"}`,
    "",
    lead.referrer ? `Referrer: ${lead.referrer}` : null,
    lead.utm_source ? `UTM Source: ${lead.utm_source}` : null,
    lead.utm_medium ? `UTM Medium: ${lead.utm_medium}` : null,
    lead.utm_campaign ? `UTM Campaign: ${lead.utm_campaign}` : null,
    lead.utm_term ? `UTM Term: ${lead.utm_term}` : null,
    lead.utm_content ? `UTM Content: ${lead.utm_content}` : null,
    lead.click_id ? `Click ID: ${lead.click_id}` : null,
    `Source URL: ${lead.landing_page_url ?? "-"}`,
  ]);

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string) {
  const encodedMessage = encodeURIComponent(message);
  const phoneNumber = normalizeWhatsAppPhoneNumber(
    process.env.WHATSAPP_PHONE_NUMBER,
  );

  if (phoneNumber) {
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  }

  return `https://wa.me/?text=${encodedMessage}`;
}

export function buildGenericWhatsAppUrl() {
  return buildWhatsAppUrl(DEFAULT_WHATSAPP_OPENING_LINE);
}
