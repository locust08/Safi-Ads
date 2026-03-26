import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  Sprout,
  XCircle,
} from "lucide-react";

import { MicrositeHeader } from "@/components/microsite/navigation";
import { SafiLogoLink, SafiProductCard } from "@/components/microsite/shared";
import { Button } from "@/components/ui/button";
import { formatMyr, getSafiProduct } from "@/lib/products";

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

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div className="space-y-8">
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs text-primary">
                      1
                    </span>
                    Shipping Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="First Name"
                      type="text"
                    />
                    <input
                      className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="Last Name"
                      type="text"
                    />
                    <input
                      className="col-span-2 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="Address"
                      type="text"
                    />
                    <input
                      className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="City"
                      type="text"
                    />
                    <input
                      className="col-span-1 rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="Postal Code"
                      type="text"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs text-primary">
                      2
                    </span>
                    Payment Method
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border border-primary bg-primary/5 p-4">
                      <div className="flex items-center gap-3">
                        <CreditCard className="size-5 text-primary" />
                        <span className="text-sm font-medium">
                          Credit / Debit Card
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <div
                          aria-label="Visa card icon placeholder"
                          className="h-5 w-8 rounded bg-slate-200"
                        />
                        <div
                          aria-label="Mastercard icon placeholder"
                          className="h-5 w-8 rounded bg-slate-200"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <input
                        className="rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                        placeholder="Card Number"
                        type="text"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          className="rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                          placeholder="MM/YY"
                          type="text"
                        />
                        <input
                          className="rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                          placeholder="CVC"
                          type="text"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="h-fit rounded-xl border border-primary/5 bg-slate-100 p-8">
                <h3 className="mb-6 text-lg font-bold">Order Summary</h3>

                <div className="mb-8 space-y-4">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-white ring-1 ring-primary/10">
                        <Image
                          alt={selectedProduct.alt}
                          className="object-contain p-1"
                          fill
                          sizes="56px"
                          src={selectedProduct.image}
                        />
                      </div>
                      <div>
                        <p className="font-bold uppercase tracking-tight">
                          {selectedProduct.orderLabel}
                        </p>
                        <p className="text-slate-500">
                          Qty {quantity} • {selectedProduct.shippingLabel}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold">{formatMyr(subtotal)}</span>
                  </div>
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span>{formatMyr(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Shipping</span>
                    <span className="text-xs font-bold uppercase text-green-600">
                      Free
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold">
                    <span>Total Today</span>
                    <span>{formatMyr(subtotal)}</span>
                  </div>
                </div>

                <Button
                  asChild
                  className="mt-8 flex w-full items-center justify-center gap-2 py-4 text-slate-900"
                >
                  <Link
                    href={`/thank-you?product=${selectedProduct.id}&qty=${quantity}`}
                  >
                    <Lock className="size-4" />
                    Complete Purchase
                  </Link>
                </Button>

                <p className="mt-4 text-center text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  Secure 256-bit SSL Encrypted Payment
                </p>
              </aside>
            </div>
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
