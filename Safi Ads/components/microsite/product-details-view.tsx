"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Droplets,
  FlaskConical,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  StarHalf,
  SunMedium,
  type LucideIcon,
} from "lucide-react";

import { MicrositeHeader } from "@/components/microsite/navigation";
import { SafiLogo } from "@/components/microsite/shared";
import { Button } from "@/components/ui/button";
import {
  formatMyr,
  getSafiProduct,
  SAFI_PRODUCTS,
  type ProductIconKey,
  type SafiProductId,
} from "@/lib/products";

const iconMap: Record<ProductIconKey, LucideIcon> = {
  droplets: Droplets,
  flask: FlaskConical,
  shield: ShieldCheck,
  sparkles: Sparkles,
  sun: SunMedium,
};

const trustCards = [
  {
    title: "Clinically Tested",
    description:
      "Dermatologically tested formulas developed to fit everyday skin needs.",
    icon: FlaskConical,
  },
  {
    title: "Halal Certified",
    description:
      "Compliant with halal beauty standards for trusted daily care.",
    icon: Leaf,
  },
  {
    title: "Gentle Care",
    description:
      "Made to feel comfortable on skin with wearable daily textures.",
    icon: ShieldCheck,
  },
  {
    title: "Radiance Focused",
    description:
      "Safi formulas are designed to support healthy-looking, glowing skin.",
    icon: Sparkles,
  },
];

const productLinks = [
  { label: "Acne Solutions", href: "/shop" },
  { label: "Age Defy", href: "/science" },
  { label: "Expert Solutions", href: "/ingredients" },
  { label: "White Expert", href: "/reviews-results" },
];

const supportLinks = [
  { label: "Track Order", href: "/thank-you" },
  { label: "Shipping Policy", href: "/shop" },
  { label: "Return & Refunds", href: "/reviews-results" },
  { label: "FAQs", href: "/science" },
];

export function ProductDetailsView() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedProductId, setSelectedProductId] = useState<SafiProductId>(
    SAFI_PRODUCTS[0].id,
  );

  const selectedProduct = getSafiProduct(selectedProductId);
  const totalPrice = selectedProduct.price * quantity;

  function handleDecrease() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function handleIncrease() {
    setQuantity((current) => Math.min(9, current + 1));
  }

  function handleAddToCart() {
    router.push(`/shop?product=${selectedProduct.id}&qty=${quantity}`);
  }

  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <MicrositeHeader currentPath="/product-details" />

        <main className="flex-1">
          <div className="mx-auto max-w-[1200px] px-4 py-8 md:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
              <div>
                <div className="overflow-hidden rounded-xl border border-primary/5 bg-white shadow-sm">
                  <div className="relative aspect-square w-full">
                    <Image
                      alt={selectedProduct.alt}
                      className={selectedProduct.imageClassName}
                      fill
                      priority
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      src={selectedProduct.image}
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
                  {SAFI_PRODUCTS.map((product) => (
                    <button
                      key={product.id}
                      aria-label={`Choose ${product.name}`}
                      className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white transition-all ${
                        selectedProductId === product.id
                          ? "border-2 border-primary shadow-sm"
                          : "border border-primary/10 hover:border-primary/30"
                      }`}
                      onClick={() => setSelectedProductId(product.id)}
                      type="button"
                    >
                      <Image
                        alt={product.alt}
                        className={product.thumbnailClassName}
                        fill
                        sizes="80px"
                        src={product.image}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                    {selectedProduct.seriesLabel}
                  </span>
                  <h1 className="font-domine text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
                    {selectedProduct.name}
                  </h1>
                  <div className="mt-2 flex items-center gap-1">
                    <Star className="size-5 fill-primary text-primary" />
                    <Star className="size-5 fill-primary text-primary" />
                    <Star className="size-5 fill-primary text-primary" />
                    <Star className="size-5 fill-primary text-primary" />
                    <StarHalf className="size-5 fill-primary text-primary" />
                    <span className="ml-2 text-sm text-slate-500">
                      {selectedProduct.ratingText}
                    </span>
                  </div>
                </div>

                <p className="text-lg leading-relaxed text-slate-600">
                  {selectedProduct.description}
                </p>

                <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
                  {selectedProduct.featureCards.map((card) => {
                    const Icon = iconMap[card.icon];

                    return (
                      <div
                        key={card.title}
                        className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 p-5"
                      >
                        <Icon className="size-8 text-primary" />
                        <div className="flex flex-col gap-1">
                          <h3 className="text-base font-bold text-slate-900">
                            {card.title}
                          </h3>
                          <p className="text-xs text-slate-600">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-4 border-t border-primary/10 pt-6">
                  <div className="flex items-center justify-between gap-6">
                    <div>
                      <span className="text-3xl font-bold text-slate-900">
                        {formatMyr(totalPrice)}
                      </span>
                      <p className="mt-1 text-sm text-slate-500">
                        {formatMyr(selectedProduct.price)} each
                      </p>
                    </div>

                    <div className="flex items-center overflow-hidden rounded-lg border border-primary/30">
                      <button
                        aria-label="Decrease quantity"
                        className="px-3 py-2 text-primary transition-colors hover:bg-primary/10"
                        onClick={handleDecrease}
                        type="button"
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="px-4 font-bold text-slate-700">
                        {quantity}
                      </span>
                      <button
                        aria-label="Increase quantity"
                        className="px-3 py-2 text-primary transition-colors hover:bg-primary/10"
                        onClick={handleIncrease}
                        type="button"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                  <Button
                    className="h-14 w-full rounded-xl text-lg uppercase tracking-[0.16em]"
                    onClick={handleAddToCart}
                  >
                    Add {quantity} to Cart
                  </Button>
                </div>
              </div>
            </div>

            <section className="mt-20 border-t border-primary/10 py-16">
              <div className="mb-12 text-center">
                <h2 className="font-domine text-3xl font-bold text-slate-900">
                  Why Choose Safi?
                </h2>
                <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                {trustCards.map(({ title, description, icon: Icon }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-primary/5 bg-white p-6 text-center shadow-sm"
                  >
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="size-8 text-primary" />
                    </div>
                    <h4 className="mb-2 text-lg font-bold">{title}</h4>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 overflow-hidden rounded-[1.5rem] bg-primary text-white">
              <div className="flex flex-col items-center md:flex-row">
                <div className="flex-1 p-8 md:p-16">
                  <h2 className="font-domine text-4xl font-bold">
                    Deep Dive: {selectedProduct.detailHeading}
                  </h2>
                  <ul className="mt-6 space-y-6">
                    {selectedProduct.detailPoints.map((point) => (
                      <li key={point.title} className="flex items-start gap-4">
                        <div className="rounded-lg bg-white/20 p-2">
                          <CheckCircle2 className="size-5" />
                        </div>
                        <div>
                          <p className="mb-1 text-xl font-bold">{point.title}</p>
                          <p className="text-white/80">{point.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative min-h-[400px] w-full md:w-2/5">
                  <Image
                    alt={selectedProduct.alt}
                    className={selectedProduct.imageClassName}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    src={selectedProduct.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/10 via-transparent to-primary/15" />
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="mt-12 border-t border-primary/10 bg-white px-6 py-12 md:px-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 md:grid-cols-4">
            <div className="col-span-1 flex flex-col gap-4 md:col-span-1">
              <div className="inline-flex w-fit rounded-lg bg-white">
                <SafiLogo className="h-10" />
              </div>
              <p className="text-sm text-slate-500">
                Advanced skincare science for the modern world. Halal, safe,
                and effective solutions for all skin types.
              </p>
            </div>

            <div>
              <h5 className="mb-4 font-bold text-slate-900">Products</h5>
              <ul className="space-y-2 text-sm text-slate-500">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      className="transition-colors hover:text-primary"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="mb-4 font-bold text-slate-900">Support</h5>
              <ul className="space-y-2 text-sm text-slate-500">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      className="transition-colors hover:text-primary"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="mb-4 font-bold text-slate-900">Newsletter</h5>
              <div className="flex">
                <input
                  className="w-full rounded-l-lg border border-primary/20 bg-primary/5 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Email address"
                  type="email"
                />
                <Button
                  asChild
                  className="rounded-l-none rounded-r-lg px-4 shadow-none"
                >
                  <Link href="/reviews-results">JOIN</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-12 flex max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-primary/5 pt-8 text-xs uppercase tracking-[0.18em] text-slate-400 md:flex-row">
            <span>© 2024 Safi. All rights reserved.</span>
            <div className="flex gap-6">
              <Link className="hover:text-primary" href="/science">
                Privacy Policy
              </Link>
              <Link className="hover:text-primary" href="/shop">
                Terms of Service
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
