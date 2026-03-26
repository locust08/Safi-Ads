import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Gift,
  Sprout,
  XCircle,
} from "lucide-react";

import { ShopAnalyticsTracker } from "@/components/analytics/shop-analytics-tracker";
import { MicrositeHeader } from "@/components/microsite/navigation";
import { ShopCheckoutForm } from "@/components/shop/shop-checkout-form";
import { SafiLogoLink, SafiProductCard } from "@/components/microsite/shared";
import { Button } from "@/components/ui/button";
import { getSafiProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Safi | Shop",
  description:
    "Shop the Safi Acne Solutions routine with subscription tiers and a guided checkout flow.",
};

const planCards = [
  {
    name: "Starter",
    price: "RM29",
    cadence: "/mo",
    features: [
      "Safi Acne Solutions Soothing Gel Moisturiser",
      "Basic cleanser pairing guide",
      "Standard shipping",
    ],
    cta: "Add to Cart",
    featured: false,
  },
  {
    name: "Routine",
    price: "RM49",
    cadence: "/mo",
    features: [
      "2x Safi Acne Solutions Soothing Gel Moisturiser",
      "Weekly treatment planner",
      "Priority support",
      "Free monthly refill reminder",
    ],
    cta: "Select Routine",
    featured: true,
  },
  {
    name: "Pro",
    price: "RM79",
    cadence: "/mo",
    features: [
      "3x moisturiser bundle",
      "Bi-weekly replenishment",
      "Concierge skincare check-ins",
      "Free express shipping",
    ],
    cta: "Add to Cart",
    featured: false,
  },
];

const membershipPerks = [
  {
    title: "Eco-Friendly",
    description: "Sustainable packaging for every order, no exceptions.",
    icon: Sprout,
  },
  {
    title: "Cancel Anytime",
    description: "Flexible subscriptions. Pause or skip a month easily.",
    icon: XCircle,
  },
  {
    title: "Member Rewards",
    description: "Earn points on every box to redeem for full products.",
    icon: Gift,
  },
];

const footerLinks = ["Privacy", "Terms", "Contact"];

type ShopPageProps = {
  searchParams?: Promise<{
    product?: string | string[];
    qty?: string | string[];
  }>;
};

function readSingleValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const selectedProduct = getSafiProduct(readSingleValue(params?.product));
  const parsedQuantity = Number.parseInt(readSingleValue(params?.qty) ?? "1", 10);
  const quantity = Number.isFinite(parsedQuantity)
    ? Math.min(9, Math.max(1, parsedQuantity))
    : 1;
  const subtotal = selectedProduct.price * quantity;

  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <ShopAnalyticsTracker
          productId={selectedProduct.id}
          productName={selectedProduct.orderLabel}
          quantity={quantity}
          value={subtotal}
        />
        <MicrositeHeader currentPath="/shop" />

        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-12 lg:px-20">
          <section className="mb-16 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <h1 className="mb-4 font-domine text-5xl font-bold leading-tight tracking-tight text-slate-900">
                Elevate your routine
              </h1>
              <p className="text-lg text-slate-600">
                Select a curated subscription tier designed to nourish your
                skin and simplify your morning with the official Safi Acne
                Solutions moisturiser at the center of every plan.
              </p>
            </div>

            <div className="mx-auto w-full max-w-[420px] lg:mr-0">
              <SafiProductCard
                badge="Shop Best Seller"
                className="bg-white"
                imageClassName="object-contain p-8"
                priority
              />
            </div>
          </section>

          <section className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-3">
            {planCards.map((plan) => (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-xl bg-white p-8 transition-shadow ${
                  plan.featured
                    ? "z-10 scale-100 border-2 border-primary shadow-xl md:scale-105"
                    : "border border-primary/10 shadow-sm hover:shadow-md"
                }`}
              >
                {plan.featured ? (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-slate-900">
                    MOST POPULAR
                  </div>
                ) : null}

                <div className="mb-8">
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-primary">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-slate-900">
                      {plan.price}
                    </span>
                    <span className="font-medium text-slate-500">
                      {plan.cadence}
                    </span>
                  </div>
                </div>

                <ul className="mb-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-3 text-sm ${
                        plan.featured ? "font-semibold" : ""
                      }`}
                    >
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full py-4 text-sm font-bold ${
                    plan.featured
                      ? "text-slate-900"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {plan.cta}
                </Button>
              </article>
            ))}
          </section>

          <section className="mb-24 grid grid-cols-1 gap-6 md:grid-cols-3">
            {membershipPerks.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="flex flex-col items-center rounded-xl bg-primary/5 p-8 text-center"
              >
                <Icon className="mb-4 size-10 text-primary" />
                <h2 className="mb-2 font-domine text-xl font-bold">{title}</h2>
                <p className="text-sm text-slate-600">{description}</p>
              </article>
            ))}
          </section>

          <section className="mx-auto max-w-4xl border-t border-primary/10 pt-16">
            <h2 className="mb-10 text-center font-domine text-3xl font-bold">
              Secure Checkout
            </h2>

            <ShopCheckoutForm
              product={selectedProduct}
              quantity={quantity}
              subtotal={subtotal}
            />
          </section>
        </main>

        <footer className="mt-20 border-t border-primary/10 bg-white px-6 py-12 lg:px-20">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-3">
              <SafiLogoLink />
            </div>

            <div className="flex gap-8 text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
              {footerLinks.map((item) => (
                <Link
                  key={item}
                  className="transition-colors hover:text-primary"
                  href="#"
                >
                  {item}
                </Link>
              ))}
            </div>

            <p className="text-xs text-slate-400">
              © 2024 Safi Skincare. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
