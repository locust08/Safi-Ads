/* eslint-disable @next/next/no-img-element */

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  Beaker,
  CheckCircle2,
  Download,
  Microscope,
} from "lucide-react";

import { MicrositeHeader } from "@/components/microsite/navigation";
import { Button } from "@/components/ui/button";
import {
  RemoteImageBlock,
  SafiLogo,
  SafiProductCard,
} from "@/components/microsite/shared";

export const metadata: Metadata = {
  title: "Safi | The Science",
  description:
    "The science behind Safi Acne Solutions Soothing Gel Moisturiser.",
};

const labHero =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAtxCAriC-Sv9wwi2NRIsy3iwoENK4826kYhxbp_OFYmoNX6esXLwvNXZrpF44qFn1dUVMNzsY4-NlTh_2iluWn5aUX0gUH7-kHpIcLrv5-DEzwkeN0yc6Y6IdIoGOLUJPRYtmMIePyuOhsQjFR6kGYu1BjLaELR7cNfqTcFUYRBkdHyYDOF6rj4r3DDaK6RTX7_jRAe-WLJHHPug5lm5p5U0LHkP2mhAdB43xJmZwe-3cEIFbcjVU2XjZzgfNc8xvNFwcx2bxVsRpD";
const particleImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA2AeDwQr5RSCetltcidK2lDQfpfjrNFReqWC4cjGSXqtdnNQq8OjXuTBi6NKAhKws8qZLv_8n_pJ6IrGcR0TV6yHJgHiDxyag7TVqBq0MeUzOCMXsBIa8OynvMOgzT7k4BXfAHZb_a_7RwMlPWv-1i1uqzG1qtLvyJaTV1Y1Q2gVgGJzVovyjf85CsADO4SNQujfeGHSmhfrAeQ3T-0aKrEkqdr56KcXyBiUhvamIOOwnmL5RPzXXckxojMNHhGS3VWI1eUsIg5Vkp";
const methodologyImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD9vDS94vmd2XeWXzTr9Abuv_WbmX9tcn6coGpr8OU5g347z2oRpEA2MSe1zZojYiO_fZYiz4iTgYlsDGEIn8P2SJXkwij_iN_Irb3Jxe7n2YAJR3hRvRP7zq5SBBylqE-czpLEwjdfJbTRc6zZ2DKWbHDDHw_eEDqLL_VbEapoZUNLZ9R2xvVkYSQt71_WuM7o3wjF956avKP9JpKnIj4wYLdrxeExNWYRlhjQOe6kT1OEW2Eivd3C5xfTsOpuwwYCgGr3qhB0xhpt",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBtCHc1p0tRPf-xbZsLtnpAcOu9nX6maVA66cVnbxfjcnQaZkZ0iA5nXQ_G41vr5Rae3rEe6llCEwWDwoi_0DtI7Ijtc39WdCNA7Dfg_Z2t8cMQe1TST9Rmyiwyve5qcJUZ5PSMrq5cpST0HpJ86-leKnRhGgll4ZoS9cjbwgLcK0WNpe-xUyicd9WAi7kzc81Qx1l85ptodBwkPswJi2plHh10Tc4NOvWPtMH27tH9f8KGI3B744uznax3JMzed-ZzkBap4IMLaWDn",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCZasEcc0-Daa-Zmz4P52_h3y3jcZ06KWvRUsJzJdNss1I74xpBbMsEzTFhDV0N2Y-Fx7oOpUEAZApGuhF8_UpiwWnqa1AIMuPIzLuej8e_wGepMDQnujL_-pGxJyK6Wv_LX0BvEpnSVeqs8Dx_Ey2IswPggmvErAIQeqj923f2SYLRbh1MvwXvKBL9TOxcxjUOXFDpf38so0XCDYRHB5giQTpKkjDvPF2ZdxrNc96zO0mKv0e21Joo5iRZ8ll_7AVuYX_HWwz_7v5B",
];

const scienceCards = [
  {
    title: "Encapsulated Salicylic Acid",
    description:
      "Our BHA active is wrapped in a sub-micron lipid sphere so it bypasses surface irritation and releases deeper in the pore over 12 hours.",
    cta: "Learn more about lipid delivery",
    icon: Atom,
    ctaIcon: ArrowRight,
  },
  {
    title: "pH Balanced Formula (5.5)",
    description:
      "Every Safi formula is calibrated to the acidity of a healthy skin mantle to support the microbiome and reduce inflammatory responses.",
    cta: "Download pH integrity study",
    icon: Beaker,
    ctaIcon: Download,
  },
];

const stats = [
  { value: "98%", label: "Stability Rating" },
  { value: "12hr", label: "Active Release" },
  { value: "0.0", label: "Irritation Score" },
  { value: "240+", label: "Clinical Trials" },
];

const methods = [
  "Double-blind placebo testing",
  "Independent dermatological audits",
  "Real-time stability monitoring",
];

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <MicrositeHeader currentPath="/science" />

        <main className="flex-1">
          <section className="relative overflow-hidden bg-slate-900">
            <RemoteImageBlock
              alt="High-tech modern laboratory with scientific equipment"
              className="absolute inset-0 opacity-35"
              image={labHero}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/20" />
            <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-20">
              <div>
                <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                  Clinical Excellence
                </span>
                <h1 className="font-domine max-w-3xl text-5xl font-bold leading-tight text-white md:text-7xl">
                  The Molecular <br /> Future of Skin.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                  Safi leverages proprietary encapsulation technologies to
                  deliver bio-active ingredients precisely where they are needed
                  most, ensuring maximum efficacy with zero compromise.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button
                    asChild
                    className="h-14 px-8 text-sm uppercase tracking-[0.16em]"
                  >
                    <Link href="/ingredients">Explore Technology</Link>
                  </Button>
                  <Button
                    asChild
                    className="h-14 border-white/30 bg-white/10 px-8 text-sm uppercase tracking-[0.16em] text-white hover:bg-white/20 hover:text-white"
                    variant="outline"
                  >
                    <Link href="/reviews-results">View Papers</Link>
                  </Button>
                </div>
              </div>

              <div className="mx-auto w-full max-w-[420px] lg:ml-auto">
                <SafiProductCard
                  badge="Acne Solutions"
                  className="border-white/10 bg-white/95"
                  imageClassName="object-contain p-8"
                  priority
                />
              </div>
            </div>
          </section>

          <section className="bg-background-light px-6 py-24 lg:px-20">
            <div className="mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                <h2 className="font-domine text-4xl font-bold text-slate-900">
                  Precision Encapsulation
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-slate-600">
                  Our breakthrough delivery systems protect sensitive actives
                  from oxidation and ensure controlled release across the day.
                </p>
              </div>
              <div className="grid items-center gap-12 md:grid-cols-2">
                <div className="space-y-8">
                  {scienceCards.map((card) => {
                    const Icon = card.icon;
                    const CtaIcon = card.ctaIcon;
                    return (
                      <div
                        key={card.title}
                        className="flex gap-6 rounded-xl border border-primary/10 bg-white p-6 shadow-sm"
                      >
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon className="size-7" />
                        </div>
                        <div>
                          <h3 className="mb-2 text-xl font-bold">
                            {card.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-600">
                            {card.description}
                          </p>
                          <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-tight text-primary">
                            <span>{card.cta}</span>
                            <CtaIcon className="size-4" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="group relative">
                  <div className="absolute -inset-4 rounded-xl bg-primary/5 transition-all group-hover:bg-primary/10" />
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      alt="Abstract microscopic view of golden spheres in liquid"
                      className="aspect-square w-full rounded-xl object-cover shadow-2xl"
                      loading="lazy"
                      src={particleImage}
                    />
                    <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/50 bg-white/85 p-4 backdrop-blur">
                      <div className="flex items-center gap-3">
                        <Microscope className="size-5 text-primary" />
                        <p className="text-sm font-semibold text-slate-700">
                          Encapsulated delivery keeps actives stable until
                          contact with skin.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4 lg:px-20">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="mb-2 text-4xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="px-6 py-24 lg:px-20">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-8 lg:grid-cols-3">
                <div>
                  <h2 className="font-domine mb-6 text-3xl font-bold">
                    Scientific Methodology
                  </h2>
                  <p className="mb-8 leading-relaxed text-slate-600">
                    We don&apos;t just follow trends; we define them through
                    rigorous peer-reviewed research and pharmacological
                    standards.
                  </p>
                  <ul className="space-y-4">
                    {methods.map((method) => (
                      <li
                        key={method}
                        className="flex items-center gap-3 text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2 className="size-5 text-primary" />
                        {method}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 lg:col-span-2 sm:grid-cols-2">
                  <RemoteImageBlock
                    alt="Laboratory technician working with professional pipette"
                    className="h-64 rounded-xl"
                    image={methodologyImages[0]}
                  />
                  <RemoteImageBlock
                    alt="Close up of pharmaceutical vials and chemicals"
                    className="h-64 rounded-xl"
                    image={methodologyImages[1]}
                  />
                  <RemoteImageBlock
                    alt="Modern clean scientific research facility interior"
                    className="h-64 rounded-xl sm:col-span-2"
                    image={methodologyImages[2]}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-primary/10 bg-primary/5 px-6 py-24">
            <div className="mx-auto max-w-3xl text-center">
              <Microscope className="mx-auto mb-6 size-12 text-primary" />
              <h2 className="font-domine text-4xl font-bold text-slate-900">
                Stay Informed on Skin Science
              </h2>
              <p className="mb-10 mt-4 text-slate-600">
                Receive monthly digests of our latest clinical trials and
                formulation breakthroughs.
              </p>
              <form className="flex flex-col gap-3 sm:flex-row">
                <input
                  className="flex-grow rounded-lg border border-slate-200 bg-white px-6 py-4 text-sm outline-none focus:border-primary"
                  placeholder="professional@email.com"
                  type="email"
                />
                <Button className="h-14 whitespace-nowrap bg-slate-900 px-8 text-white hover:bg-slate-800">
                  Subscribe to Journal
                </Button>
              </form>
              <p className="mt-4 text-xs text-slate-400">
                By subscribing, you agree to our professional data handling
                policy.
              </p>
            </div>
          </section>
        </main>

        <footer className="bg-slate-900 px-6 py-16 text-slate-400 lg:px-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="mb-6 rounded-lg bg-white px-3 py-2 w-fit">
                <SafiLogo className="h-10" />
              </div>
              <p className="max-w-sm text-sm leading-relaxed">
                Safi is a research-first skincare laboratory dedicated to the
                science of biocompatible formulas and high-performance active
                delivery.
              </p>
            </div>
            <div>
              <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-white">
                Navigation
              </h4>
              <ul className="space-y-4 text-sm">
                {[
                  "Our Lab",
                  "Patent Portfolio",
                  "Ingredients Glossary",
                  "Ethics & Standards",
                ].map((item) => (
                  <li key={item}>
                    <a className="transition-colors hover:text-primary" href="#">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-white">
                Resources
              </h4>
              <ul className="space-y-4 text-sm">
                {[
                  "Clinical Reports",
                  "Dermatologist Login",
                  "Safety Data Sheets",
                  "Contact Lab",
                ].map((item) => (
                  <li key={item}>
                    <a className="transition-colors hover:text-primary" href="#">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-6 border-t border-slate-800 pt-8 text-xs uppercase tracking-[0.16em] md:flex-row">
            <p>© 2024 Safi Science Laboratories. All rights reserved.</p>
            <div className="flex gap-8">
              <a className="transition-colors hover:text-white" href="#">
                Privacy Protocol
              </a>
              <a className="transition-colors hover:text-white" href="#">
                Compliance
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
