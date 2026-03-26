import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Gift,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

import { ThankYouAnalyticsTracker } from "@/components/analytics/thank-you-analytics-tracker";
import { MicrositeHeader } from "@/components/microsite/navigation";
import { SafiLogoLink, SafiProductCard } from "@/components/microsite/shared";
import { Button } from "@/components/ui/button";
import { formatMyr, getSafiProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Safi | Thank You",
  description:
    "Order confirmation for the Safi Acne Solutions microsite purchase flow.",
};

const nextSteps = [
  {
    title: "Order Confirmed",
    description: "Your order details have been confirmed and recorded successfully.",
    icon: CheckCircle2,
  },
  {
    title: "Packed with Care",
    description:
      "Your Safi routine is being prepared in our clean, climate-controlled facility.",
    icon: PackageCheck,
  },
  {
    title: "Delivery Window",
    description: "Estimated arrival: 3-5 business days with free tracked shipping.",
    icon: Clock3,
  },
];

const perks = [
  {
    title: "Subscriber Bonus",
    description: "Your next refill includes an exclusive treatment-planning guide.",
    icon: Gift,
  },
  {
    title: "Protected Purchase",
    description: "Every order is backed by our secure checkout and support team.",
    icon: ShieldCheck,
  },
];

type ThankYouPageProps = {
  searchParams?: Promise<{
    order?: string | string[];
    product?: string | string[];
    qty?: string | string[];
  }>;
};

function readSingleValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const orderId =
    readSingleValue(params?.order) ??
    `SF-${randomUUID().slice(0, 8).toUpperCase()}`;
  const selectedProduct = getSafiProduct(readSingleValue(params?.product));
  const parsedQuantity = Number.parseInt(readSingleValue(params?.qty) ?? "1", 10);
  const quantity = Number.isFinite(parsedQuantity)
    ? Math.min(9, Math.max(1, parsedQuantity))
    : 1;
  const total = selectedProduct.price * quantity;

  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <ThankYouAnalyticsTracker
          orderId={orderId}
          productId={selectedProduct.id}
          productName={selectedProduct.orderLabel}
          quantity={quantity}
          value={total}
        />
        <MicrositeHeader currentPath="/thank-you" />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-12 lg:px-20">
          <section className="mb-16 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex rounded-full border border-primary/15 bg-white/80 px-4 py-1 text-sm font-bold uppercase tracking-[0.2em] text-primary shadow-[0_16px_34px_-28px_rgba(246,163,74,0.7)] backdrop-blur-md">
                Thank You
              </span>
              <h1 className="mb-4 font-domine text-5xl font-bold leading-tight tracking-tight text-slate-900">
                Your Safi order is confirmed.
              </h1>
              <p className="text-lg leading-relaxed text-slate-600">
                Your checkout is complete and your routine is officially on the
                way. We&apos;re excited for you to experience the calming,
                hydrating, and brightening power of Safi Acne Solutions.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild className="min-w-[180px]">
                  <Link href="/reviews-results">
                    See Real Results
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild className="min-w-[180px]" variant="outline">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[420px] lg:mr-0">
              <SafiProductCard
                badge={`Order #${orderId}`}
                className="bg-white"
                imageAlt={selectedProduct.alt}
                imageSrc={selectedProduct.image}
                imageClassName="object-contain p-8"
                priority
              />
            </div>
          </section>

          <section className="mb-16 grid gap-6 md:grid-cols-3">
            {nextSteps.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="microsite-soft-panel rounded-2xl p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>
                <h2 className="mb-2 text-xl font-bold text-slate-900">
                  {title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </section>

          <section className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="microsite-panel rounded-3xl p-8">
              <div className="mb-8 flex items-start justify-between gap-6">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                    Order Summary
                  </p>
                  <h2 className="mt-2 font-domine text-3xl font-bold text-slate-900">
                    {selectedProduct.orderLabel}
                  </h2>
                </div>
                <div className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                  Paid
                </div>
              </div>

              <div className="space-y-4 border-y border-primary/10 py-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Plan</span>
                  <span className="font-semibold text-slate-900">
                    {selectedProduct.shippingLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Includes</span>
                  <span className="font-semibold text-slate-900">
                    {quantity}x {selectedProduct.orderLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Shipping</span>
                  <span className="font-semibold text-slate-900">
                    Free tracked delivery
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Total Today</span>
                  <span className="text-lg font-bold text-slate-900">
                    {formatMyr(total)}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  Need to make changes? Our support team can help with shipping
                  updates, refills, and subscription management.
                </p>
              </div>
            </div>

            <aside className="microsite-soft-panel rounded-3xl p-8">
              <div className="mb-6">
                <SafiLogoLink />
              </div>

              <div className="space-y-5">
                {perks.map(({ title, description, icon: Icon }) => (
                  <div
                    key={title}
                    className="rounded-2xl bg-white/90 p-5 shadow-[0_18px_38px_-28px_rgba(15,23,42,0.34)] ring-1 ring-primary/10"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mb-1 text-base font-bold text-slate-900">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-600">{description}</p>
                  </div>
                ))}
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}
