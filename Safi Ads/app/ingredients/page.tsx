/* eslint-disable @next/next/no-img-element */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, Send } from "lucide-react";

import { MicrositeHeader } from "@/components/microsite/navigation";
import { Button } from "@/components/ui/button";
import {
  SafiLogo,
  SafiProductCard,
} from "@/components/microsite/shared";

export const metadata: Metadata = {
  title: "Safi | Ingredients",
  description:
    "A transparent look at the ingredients inside Safi Acne Solutions.",
};

const ingredients = [
  {
    title: "Salicylic Acid (BHA)",
    badge: "Clarifying",
    description:
      "A beta hydroxy acid that penetrates deep into pores to dissolve debris and excess sebum. Its oil-soluble nature makes it the gold standard for treating congestion.",
    bullets: [
      "Exfoliates inside the pore lining",
      "Reduces breakout frequency",
      "Calms redness and inflammation",
      "Refines overall skin texture",
    ],
    foundIn: "Found in Safi Acne Solutions Soothing Gel Moisturiser",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCFu75Kbcm_i1uOaZod7Wi2UI44jEgCyHOnWItna3-RzlHRu-LpcKzHO7M9wDwZK1sCTejvSrkcvQP9_X7Ii83yyxOfYafqaPwgCG1pRGzp26DpxLxp2rrPOvYFdaTJrjPOD-oU_GNepSNxMzrFwR4kmAbsN_GsELCz6tSQsF_Jf9oywzUvW-yJtwc_BToi4782FrVmPEn2vXd2mjyygv7ibhNuKlCqQdpg2bT4V08847ysgb-JvhOwSi7g0brjJMkKKMJGLKPZ4CMz",
  },
  {
    title: "Niacinamide",
    badge: "Restorative",
    description:
      "Also known as Vitamin B3, Niacinamide helps minimize enlarged pores, improve uneven skin tone, and soften the appearance of fine lines while supporting barrier function.",
    bullets: [
      "Strengthens the skin barrier",
      "Balances oil production",
      "Brightens dark spots",
      "Safe for sensitive skin types",
    ],
    foundIn: "Found in Safi brightening support blends",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDq6gAd6vO9J8CGV11W7QyfCfAWJHEGrOttMPouajOw-RUZUcXfLpCgZUkJRWmq1tN5riY-1AwBfUe6_aRg91-s-7XX0pZlSXp7GOqHTuX_TV_didKzSoQHeuDv3LeX-8wiMfvr2D0XzQmMzTfyya56Vo8cEycI3z-yTC8GWSZc5LrKNRTnR8l1PKxHW6gbME2TnFoGIqEaaj3377f5afOkweRk2Ky4ShiwBMojvLyLxnVHeNFYbrf3v31XmdzC861kOXB5yvPUoKCu",
  },
  {
    title: "Centella Asiatica",
    badge: "Soothing",
    description:
      "Known as Tiger Grass, Centella Asiatica is prized for healing and calming compromised skin. Rich in saponins, it provides relief to irritation-prone complexions.",
    bullets: [
      "Accelerates wound healing",
      "Boosts antioxidant activity",
      "Calms stinging and burning",
      "Stimulates collagen synthesis",
    ],
    foundIn: "Found in Safi calming and recovery formulas",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBwZV7l7fSOQ0L-R2DaNtcoYoKe53rI9BZs15b6lts_aR8JLfo1dUlZqJvL5kW9EF15kHQkeBC3rA2F9PdWPgehNCzNmNlyGEeHN1bTfq6wZzPnljy_XAA9OrQDPHUPGUfZ-iYl1XWjphuezdLPCQ84d-GvLJqozqpazd9FC_FuVee8GpC7Kf9QjfODG5zfBgWeI_31g6-wUiCFhXncmIJl6SZbUWIH_vwdWgPY4XwZyvWQEM9II3vu7sF-UVLQ2lNQ-B5ybKaVMPUN",
  },
];

export default function IngredientsPage() {
  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <MicrositeHeader currentPath="/ingredients" />

        <main className="flex-1">
          <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1fr_340px] md:py-24">
            <div className="flex flex-col gap-6 md:max-w-2xl">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Clean Science
              </span>
              <h1 className="font-domine text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
                Transparent by Design
              </h1>
              <p className="text-lg leading-relaxed text-slate-600">
                We believe you should know exactly what goes on your skin. Our
                formulations are built around clinically proven actives,
                ethically sourced and mindfully blended.
              </p>
            </div>
            <div className="md:justify-self-end">
              <SafiProductCard
                badge="Main Character"
                className="max-w-[340px]"
                imageClassName="object-contain p-8"
                priority
              />
            </div>
          </section>

          <section className="mx-auto mb-12 max-w-7xl px-6">
            <div className="flex flex-col items-center justify-between gap-4 border-y border-primary/10 py-6 md:flex-row">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="w-full rounded-xl border border-primary/20 bg-white px-10 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Search ingredients..."
                  type="text"
                />
              </div>
              <div className="flex w-full gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0">
                {[
                  { label: "All Actives", active: true },
                  { label: "Exfoliants" },
                  { label: "Soothing" },
                  { label: "Brightening" },
                ].map((filter) => (
                  <button
                    key={filter.label}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
                      filter.active
                        ? "bg-primary text-white"
                        : "bg-primary/10 transition-colors hover:bg-primary/20"
                    }`}
                    type="button"
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 pb-24">
            <div className="grid gap-12">
              {ingredients.map((item) => (
                <div
                  key={item.title}
                  className="group relative flex flex-col items-start gap-8 border-b border-primary/10 pb-12 transition-all md:flex-row"
                >
                  <div className="h-48 w-full overflow-hidden rounded-xl bg-slate-200 md:w-72">
                    <img
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      src={item.image}
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-domine text-3xl font-bold">
                        {item.title}
                      </h2>
                      <span className="rounded bg-primary/10 px-2 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-lg leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {item.bullets.map((bullet) => (
                        <div
                          key={bullet}
                          className="flex items-start gap-3 text-sm font-medium"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 text-primary" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-2 font-bold text-primary">
                      <span>{item.foundIn}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-primary/5 py-24">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <h2 className="font-domine mb-6 text-3xl font-bold">
                Unsure where to start?
              </h2>
              <p className="mx-auto mb-10 max-w-xl text-slate-600">
                Take our 2-minute skin quiz and let our algorithm build the
                perfect active routine for your unique skin profile.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild className="h-14 rounded-xl px-8">
                  <Link href="/routine">Take the Skin Quiz</Link>
                </Button>
                <Button
                  asChild
                  className="h-14 rounded-xl border-primary bg-transparent px-8 text-primary hover:bg-primary/10"
                  variant="outline"
                >
                  <Link href="/science">Download Guide</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-slate-900 py-16 text-slate-400">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-4">
            <div className="flex flex-col gap-4">
              <div className="w-fit rounded-lg bg-white px-3 py-2">
                <SafiLogo className="h-10" />
              </div>
              <p className="text-sm leading-relaxed">
                Clean, ethical, and effective skincare for the modern
                minimalist.
              </p>
            </div>
            <div>
              <h3 className="mb-6 font-bold text-white">Shop</h3>
              <ul className="flex flex-col gap-4 text-sm">
                {["New Arrivals", "Best Sellers", "Kits & Sets"].map((item) => (
                  <li key={item}>
                    <a className="hover:text-primary" href="#">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-6 font-bold text-white">Support</h3>
              <ul className="flex flex-col gap-4 text-sm">
                {["Shipping Policy", "Returns", "Contact Us"].map((item) => (
                  <li key={item}>
                    <a className="hover:text-primary" href="#">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-6 font-bold text-white">Newsletter</h3>
              <div className="flex gap-2">
                <input
                  className="w-full rounded-lg bg-slate-800 px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Your email"
                  type="email"
                />
                <Button className="rounded-lg px-3 shadow-none">
                  <Send className="size-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-16 max-w-7xl border-t border-slate-800 px-6 pt-8 text-xs text-slate-400">
            © 2024 Safi Skincare. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}
