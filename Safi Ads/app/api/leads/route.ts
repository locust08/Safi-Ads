import { NextResponse } from "next/server";

import {
  isGoogleSheetsSyncConfigured,
  syncLeadToGoogleSheets,
} from "@/lib/google-sheets";
import {
  isLeadNotificationConfigured,
  sendLeadNotificationEmail,
} from "@/lib/email/lead-notification";
import { prepareLeadInsert, type LeadSubmissionPayload } from "@/lib/leads";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

type SupabaseErrorLike = {
  code?: string | null;
  message?: string | null;
};

function isMissingColumnError(
  error: SupabaseErrorLike | null,
  columnName: string,
) {
  return (
    error?.code === "PGRST204" &&
    Boolean(error.message?.includes(`'${columnName}' column`))
  );
}

export async function POST(request: Request) {
  let payload: LeadSubmissionPayload;

  try {
    payload = (await request.json()) as LeadSubmissionPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const preparedLead = prepareLeadInsert(
    payload,
    request.headers.get("user-agent"),
  );

  if (!preparedLead.ok) {
    return NextResponse.json(
      { error: preparedLead.error },
      { status: 400 },
    );
  }

  const leadData = preparedLead.data;
  const supabase = getSupabaseAdminClient();
  let { data, error } = await supabase
    .from("leads")
    .insert(leadData)
    .select("id, created_at")
    .single();

  if (isMissingColumnError(error, "enquiry_type")) {
    console.warn(
      "Supabase leads table is missing enquiry_type. Retrying insert without that column until the migration is applied.",
    );

    const legacyLeadData: Record<string, string | null> = { ...leadData };
    delete legacyLeadData.enquiry_type;

    ({ data, error } = await supabase
      .from("leads")
      .insert(legacyLeadData)
      .select("id, created_at")
      .single());
  }

  if (error || !data) {
    console.error("Supabase lead insert failed", error);

    return NextResponse.json(
      { error: "We could not save your details right now. Please try again." },
      { status: 500 },
    );
  }

  const insertedLead = data;

  let sheetSynced = false;
  let emailNotified = false;

  try {
    const sheetsResult = await syncLeadToGoogleSheets({
      lead_id: insertedLead.id,
      created_at: insertedLead.created_at,
      ...leadData,
    });

    if (sheetsResult.ok) {
      sheetSynced = true;

      const { error: updateError } = await supabase
        .from("leads")
        .update({ sheet_synced: true })
        .eq("id", insertedLead.id);

      if (updateError) {
        console.error("Supabase lead sheet_synced update failed", updateError);
        sheetSynced = false;
      }
    }
  } catch (sheetError) {
    console.error("Google Sheets sync failed", sheetError);
  }

  try {
    const emailResult = await sendLeadNotificationEmail({
      lead_id: insertedLead.id,
      created_at: insertedLead.created_at,
      ...leadData,
    });

    emailNotified = emailResult.ok;

    if (emailResult.ok) {
      const { error: updateError } = await supabase
        .from("leads")
        .update({ email_sent: true })
        .eq("id", insertedLead.id);

      if (updateError) {
        console.error("Supabase lead email_sent update failed", updateError);
        emailNotified = false;
      }
    }

    if (!emailResult.ok && emailResult.skipped) {
      console.warn(
        "Lead notification email skipped because Resend is not configured",
        {
          leadId: insertedLead.id,
        },
      );
    }
  } catch (emailError) {
    console.error("Lead notification email failed", {
      leadId: insertedLead.id,
      error: emailError,
    });
  }

  const sheetSyncConfigured = isGoogleSheetsSyncConfigured();
  const emailNotificationConfigured = isLeadNotificationConfigured();
  const whatsappRedirectReady = sheetSynced;
  const issues = [
    !sheetSyncConfigured ? "google_sheets_not_configured" : null,
    sheetSyncConfigured && !sheetSynced ? "google_sheets_sync_failed" : null,
  ].filter(Boolean);

  const whatsappRedirectParams = new URLSearchParams();

  if (leadData.enquiry_type) {
    whatsappRedirectParams.set("enquiry_type", leadData.enquiry_type);
  }

  const whatsappRedirectPath = `/api/leads/${insertedLead.id}/whatsapp${
    whatsappRedirectParams.size > 0
      ? `?${whatsappRedirectParams.toString()}`
      : ""
  }`;

  return NextResponse.json(
    {
      ok: true,
      leadId: insertedLead.id,
      sheetSynced,
      sheetSyncConfigured,
      emailNotified,
      emailNotificationConfigured,
      whatsappRedirectReady,
      whatsappRedirectUrl: whatsappRedirectReady ? whatsappRedirectPath : null,
      issues,
    },
    { status: 201 },
  );
}
