import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  UTM_COOKIE_MAX_AGE,
  UTM_COOKIE_NAME,
  extractTrackingParams,
  hasTrackingParams,
  mergeUtmPayload,
  parseUtmPayload,
  serializeUtmPayload,
} from "@/lib/utm";

export function proxy(request: NextRequest) {
  const incomingUtmParams = extractTrackingParams(request.nextUrl.searchParams);

  if (!hasTrackingParams(incomingUtmParams)) {
    return NextResponse.next();
  }

  const existingCookie = request.cookies.get(UTM_COOKIE_NAME)?.value;
  const existingPayload = parseUtmPayload(
    existingCookie ? decodeURIComponent(existingCookie) : null,
  ) ?? {};
  const nextPayload = mergeUtmPayload(existingPayload, {
    ...incomingUtmParams,
    captured_at: new Date().toISOString(),
    landing_page_url: request.nextUrl.href,
    referrer: request.headers.get("referer") ?? existingPayload.referrer,
  });
  const response = NextResponse.next();

  response.cookies.set({
    name: UTM_COOKIE_NAME,
    value: encodeURIComponent(serializeUtmPayload(nextPayload)),
    httpOnly: false,
    maxAge: UTM_COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
