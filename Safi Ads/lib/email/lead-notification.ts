import "server-only";

import { Resend } from "resend";

import type { GoogleSheetsLeadPayload } from "@/lib/google-sheets";

const FALLBACK_LEAD_NOTIFICATION_FROM =
  "Alpha Online Class <onboarding@resend.dev>";
const FALLBACK_LEAD_NOTIFICATION_TO = "ava@locus-t.com.my";
const LEAD_NOTIFICATION_TIMEZONE = "Asia/Kuala_Lumpur";

type LeadNotificationField = {
  label: string;
  value: string;
  href?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatValue(value: string | null | undefined, fallback = "Not provided") {
  if (!value) {
    return fallback;
  }

  return value;
}

function formatLeadDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-MY", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: LEAD_NOTIFICATION_TIMEZONE,
    }).format(new Date(value));
  } catch {
    return value;
  }
}

function renderFieldValue(field: LeadNotificationField) {
  const safeValue = escapeHtml(field.value);

  if (field.href) {
    const safeHref = escapeHtml(field.href);
    return `<a href="${safeHref}" style="color:#d97706;text-decoration:none;word-break:break-word;">${safeValue}</a>`;
  }

  return `<span style="color:#0f172a;word-break:break-word;">${safeValue}</span>`;
}

function renderFieldsSection(title: string, fields: LeadNotificationField[]) {
  const rows = fields
    .map(
      (field) => `
        <tr>
          <td style="padding:14px 0;border-top:1px solid #f3eadf;width:180px;vertical-align:top;">
            <div style="color:#9a6d33;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
              ${escapeHtml(field.label)}
            </div>
          </td>
          <td style="padding:14px 0;border-top:1px solid #f3eadf;vertical-align:top;">
            <div style="color:#0f172a;font-size:14px;line-height:1.6;">
              ${renderFieldValue(field)}
            </div>
          </td>
        </tr>`,
    )
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #f3e2cd;border-radius:18px;overflow:hidden;">
      <tr>
        <td style="padding:18px 22px;background:linear-gradient(180deg,#fff7ee 0%,#fffdf9 100%);border-bottom:1px solid #f6e8d6;">
          <div style="color:#0f172a;font-size:16px;font-weight:700;">${escapeHtml(title)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:0 22px 2px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">
            ${rows}
          </table>
        </td>
      </tr>
    </table>`;
}

function buildLeadNotificationSubject(payload: GoogleSheetsLeadPayload) {
  const subjectName = payload.name ?? "New lead";
  const subjectType = payload.enquiry_type ?? "General enquiry";

  return `New Safi Ads lead: ${subjectName} (${subjectType})`;
}

function isProductionLikeEnvironment() {
  const vercelEnv = process.env.VERCEL_ENV;

  return (
    process.env.NODE_ENV === "production" ||
    vercelEnv === "production" ||
    vercelEnv === "preview"
  );
}

function getLeadNotificationFromEmail() {
  const value =
    process.env.RESEND_FROM_EMAIL ??
    process.env.RESEND_FROM_EMAIL_PROD ??
    process.env.RESEND_FROM_EMAIL_DEV;

  if (!value) {
    return FALLBACK_LEAD_NOTIFICATION_FROM;
  }

  return value.includes("<") ? value : `Alpha Online Class <${value}>`;
}

function getLeadNotificationToEmail() {
  return (
    process.env.RESEND_TO_EMAIL ??
    (isProductionLikeEnvironment()
      ? process.env.RESEND_TO_EMAIL_PROD
      : process.env.RESEND_TO_EMAIL_DEV) ??
    FALLBACK_LEAD_NOTIFICATION_TO
  );
}

export function renderLeadNotificationText(payload: GoogleSheetsLeadPayload) {
  const lines = [
    "New lead submitted from the Safi Ads landing page.",
    "",
    `Lead ID: ${payload.lead_id}`,
    `Submitted At: ${formatLeadDate(payload.created_at)} (${LEAD_NOTIFICATION_TIMEZONE})`,
    "Google Sheets Sync: Synced",
    "",
    "Contact Details",
    `Name: ${formatValue(payload.name)}`,
    `Phone: ${formatValue(payload.phone)}`,
    `Email: ${formatValue(payload.email)}`,
    "",
    "Enquiry Details",
    `Enquiry Type: ${formatValue(payload.enquiry_type)}`,
    `Message: ${formatValue(payload.message)}`,
    "",
    "Tracking Details",
    `Landing Page URL: ${formatValue(payload.landing_page_url)}`,
    `Referrer: ${formatValue(payload.referrer)}`,
    `UTM Source: ${formatValue(payload.utm_source)}`,
    `UTM Medium: ${formatValue(payload.utm_medium)}`,
    `UTM Campaign: ${formatValue(payload.utm_campaign)}`,
    `UTM Content: ${formatValue(payload.utm_content)}`,
    `UTM Term: ${formatValue(payload.utm_term)}`,
    `Click ID: ${formatValue(payload.click_id)}`,
  ];

  return lines.join("\n");
}

export function renderLeadNotificationHtml(payload: GoogleSheetsLeadPayload) {
  const summaryFields: LeadNotificationField[] = [
    { label: "Lead ID", value: payload.lead_id },
    {
      label: "Submitted At",
      value: `${formatLeadDate(payload.created_at)} (${LEAD_NOTIFICATION_TIMEZONE})`,
    },
    { label: "Google Sheets", value: "Synced" },
  ];

  const contactFields: LeadNotificationField[] = [
    { label: "Name", value: formatValue(payload.name) },
    { label: "Phone", value: formatValue(payload.phone) },
    { label: "Email", value: formatValue(payload.email) },
  ];

  const enquiryFields: LeadNotificationField[] = [
    { label: "Enquiry Type", value: formatValue(payload.enquiry_type) },
    { label: "Message", value: formatValue(payload.message) },
  ];

  const trackingFields: LeadNotificationField[] = [
    {
      label: "Landing Page URL",
      value: formatValue(payload.landing_page_url),
      href: payload.landing_page_url ?? undefined,
    },
    {
      label: "Referrer",
      value: formatValue(payload.referrer),
      href: payload.referrer ?? undefined,
    },
    { label: "UTM Source", value: formatValue(payload.utm_source) },
    { label: "UTM Medium", value: formatValue(payload.utm_medium) },
    { label: "UTM Campaign", value: formatValue(payload.utm_campaign) },
    { label: "UTM Content", value: formatValue(payload.utm_content) },
    { label: "UTM Term", value: formatValue(payload.utm_term) },
    { label: "Click ID", value: formatValue(payload.click_id) },
  ];

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${escapeHtml(buildLeadNotificationSubject(payload))}</title>
      </head>
      <body style="margin:0;background:#f8f4ee;color:#0f172a;font-family:Arial,'Helvetica Neue',Helvetica,sans-serif;">
        <div style="margin:0;padding:32px 16px;background:
          radial-gradient(circle at top left, rgba(246,163,74,0.18), transparent 26%),
          linear-gradient(180deg, #fffaf4 0%, #f8f4ee 100%);">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;margin:0 auto;border-collapse:collapse;">
            <tr>
              <td style="padding:0 0 18px;">
                <div style="display:inline-block;padding:8px 14px;border-radius:999px;background:#fff0dc;color:#b45309;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">
                  Safi Ads
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #f0ddc5;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px -40px rgba(15,23,42,0.28);">
                  <tr>
                    <td style="padding:28px 28px 24px;background:linear-gradient(135deg,#221910 0%,#37281a 60%,#4a3015 100%);">
                      <div style="color:#f6a34a;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;">
                        New Lead Notification
                      </div>
                      <div style="margin-top:12px;color:#ffffff;font-size:30px;font-weight:700;line-height:1.2;">
                        A new lead was submitted from the landing page.
                      </div>
                      <div style="margin-top:12px;color:#f8e5ce;font-size:15px;line-height:1.7;">
                        Ava, this alert was sent after the lead was saved to Supabase and synced successfully to Google Sheets.
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:28px;background:#fffdf9;">
                      ${renderFieldsSection("Submission Summary", summaryFields)}
                      <div style="height:16px;line-height:16px;font-size:16px;">&nbsp;</div>
                      ${renderFieldsSection("Contact Details", contactFields)}
                      <div style="height:16px;line-height:16px;font-size:16px;">&nbsp;</div>
                      ${renderFieldsSection("Enquiry Details", enquiryFields)}
                      <div style="height:16px;line-height:16px;font-size:16px;">&nbsp;</div>
                      ${renderFieldsSection("Tracking Details", trackingFields)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 28px 28px;background:#fffdf9;">
                      <div style="padding:18px 20px;border-radius:18px;background:#fff7ee;border:1px solid #f4dfc1;color:#7c5a2a;font-size:12px;line-height:1.7;">
                        This is an automated notification from the Safi Ads lead form. Email delivery errors are logged server-side and do not block the customer submission flow.
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </div>
      </body>
    </html>`;
}

export function isLeadNotificationConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendLeadNotificationEmail(
  payload: GoogleSheetsLeadPayload,
) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return {
      ok: false as const,
      skipped: true as const,
      reason: "missing_resend_api_key" as const,
    };
  }

  const resend = new Resend(apiKey);
  const response = await resend.emails.send({
    from: getLeadNotificationFromEmail(),
    to: [getLeadNotificationToEmail()],
    replyTo: payload.email,
    subject: buildLeadNotificationSubject(payload),
    html: renderLeadNotificationHtml(payload),
    text: renderLeadNotificationText(payload),
  });

  if (response.error) {
    throw new Error(response.error.message);
  }

  return {
    ok: true as const,
    skipped: false as const,
    id: response.data?.id ?? null,
  };
}

export const leadNotificationEmailSettings = {
  from: getLeadNotificationFromEmail(),
  to: getLeadNotificationToEmail(),
};
