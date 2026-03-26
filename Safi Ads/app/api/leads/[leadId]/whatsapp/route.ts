import { NextResponse } from "next/server";

import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ leadId: string }> },
) {
  const { leadId } = await params;
  const enquiryType = new URL(request.url).searchParams.get("enquiry_type");
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .select(
      "id, created_at, name, phone, email, message, landing_page_url, referrer, utm_source, utm_medium, utm_campaign, utm_term, utm_content, click_id, sheet_synced",
    )
    .eq("id", leadId)
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Lead not found for WhatsApp redirect." },
      { status: 404 },
    );
  }

  if (!data.sheet_synced) {
    return NextResponse.json(
      {
        error:
          "WhatsApp redirect is blocked because the lead has not completed Google Sheets sync yet.",
      },
      { status: 409 },
    );
  }

  const message = buildWhatsAppMessage({
    ...data,
    enquiry_type: enquiryType,
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  const { error: updateError } = await supabase
    .from("leads")
    .update({ whatsapp_redirected: true })
    .eq("id", leadId);

  if (updateError) {
    console.error("Supabase lead whatsapp_redirected update failed", updateError);

    return NextResponse.json(
      {
        error:
          "WhatsApp redirect was blocked because the lead status could not be updated.",
      },
      { status: 500 },
    );
  }

  return NextResponse.redirect(whatsappUrl, 307);
}
