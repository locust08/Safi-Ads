import "server-only";

import type { PreparedLeadInsert } from "@/lib/leads";

export type GoogleSheetsLeadPayload = PreparedLeadInsert & {
  lead_id: string;
  created_at: string;
};

export function isGoogleSheetsSyncConfigured() {
  return Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
}

export async function syncLeadToGoogleSheets(payload: GoogleSheetsLeadPayload) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    return { ok: false, skipped: true as const };
  }

  const webhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      secret: webhookSecret,
      lead: payload,
    }),
    cache: "no-store",
  });

  const responseText = await response.text();
  let responseBody: { ok?: boolean; error?: string } | null = null;

  if (responseText) {
    try {
      responseBody = JSON.parse(responseText) as {
        ok?: boolean;
        error?: string;
      };
    } catch {
      responseBody = null;
    }
  }

  if (!response.ok) {
    throw new Error(
      responseBody?.error ??
        `Google Sheets sync failed with status ${response.status}.`,
    );
  }

  if (responseBody?.ok === false) {
    throw new Error(responseBody.error ?? "Google Sheets sync failed.");
  }

  return { ok: true as const, skipped: false as const };
}
