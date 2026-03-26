import { NextResponse } from "next/server";

import { submitLeadSubmission } from "@/lib/lead-submissions";
import { prepareShopCheckout, type ShopCheckoutPayload } from "@/lib/shop-checkout";

export async function POST(request: Request) {
  let payload: ShopCheckoutPayload;

  try {
    payload = (await request.json()) as ShopCheckoutPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const preparedCheckout = prepareShopCheckout(payload);

  if (!preparedCheckout.ok) {
    return NextResponse.json(
      { error: preparedCheckout.error },
      { status: 400 },
    );
  }

  const submissionResult = await submitLeadSubmission(
    preparedCheckout.data,
    request.headers.get("user-agent"),
  );

  if (!submissionResult.ok) {
    return NextResponse.json(
      { error: submissionResult.error },
      { status: submissionResult.status },
    );
  }

  const thankYouSearchParams = new URLSearchParams({
    order: preparedCheckout.orderId,
    product: preparedCheckout.productId,
    qty: String(preparedCheckout.quantity),
  });

  return NextResponse.json(
    {
      ...submissionResult,
      orderId: preparedCheckout.orderId,
      productId: preparedCheckout.productId,
      productName: preparedCheckout.productName,
      quantity: preparedCheckout.quantity,
      total: preparedCheckout.total,
      thankYouUrl: `/thank-you?${thankYouSearchParams.toString()}`,
    },
    { status: submissionResult.status },
  );
}
