import { NextResponse } from "next/server";

import { submitLeadSubmission } from "@/lib/lead-submissions";
import type { LeadSubmissionPayload } from "@/lib/leads";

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

  const submissionResult = await submitLeadSubmission(
    payload,
    request.headers.get("user-agent"),
  );

  if (!submissionResult.ok) {
    return NextResponse.json(
      { error: submissionResult.error },
      { status: submissionResult.status },
    );
  }

  return NextResponse.json(submissionResult, { status: submissionResult.status });
}
