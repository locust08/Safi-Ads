import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Instagram,
  Mail,
  SunMedium,
  Waves,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { HomeLeadForm } from "@/components/leads/home-lead-form";
import { MicrositeHeader } from "@/components/microsite/navigation";
import { Button } from "@/components/ui/button";

const formulaCards = [
  {
    title: "Anti-Acne Control",
    description:
      "Encapsulated Salicylic Acid penetrates deep into pores to dissolve debris and neutralize bacteria without irritation.",
    icon: BadgeCheck,
  },
  {
    title: "Deep 24H Hydration",
    description:
      "Multi-molecular Hyaluronic Acid locks moisture into multiple layers of the dermis, strengthening the skin barrier.",
    icon: Waves,
  },
  {
    title: "Post-Mark Correction",
    description:
      "Stabilized Vitamin C and Niacinamide work in tandem to fade dark spots and even out skin texture and tone.",
    icon: SunMedium,
  },
];

const clinicalStats = [
  {
    label: "Reduction in active breakouts",
    value: "98%",
    width: "98%",
  },
  {
    label: "Improvement in skin moisture levels",
    value: "40%",
    width: "40%",
  },
  {
    label: "Fading of post-acne pigmentation",
    value: "35%",
    width: "35%",
  },
];

const footerGroups = [
  {
    title: "Products",
    links: ["Moisturizers", "Cleansers", "Targeted Treatments", "Skin Bundles"],
  },
  {
    title: "Science",
    links: [
      "Ingredient Glossary",
      "Clinical Trials",
      "Dermatologist Q&A",
      "Skin Quiz",
    ],
  },
];

const socialLinks = [
  { label: "Insights", icon: BarChart3 },
  { label: "Instagram", icon: Instagram },
  { label: "Email", icon: Mail },
];

const safiLogo = "/brand-assets/safi-logo.png";
const productImage = "/brand-assets/safi-soothing-gel-moisturiser.jpg";

const beforeImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAy9SoTTCGqIwNzMLGzsuZjH9EaEIRQrJViW9u7306vZ5nzhGns3u6T_fLbuyZjXbvQRC8atz43uJH4ODviIqLt7eeB51vQN6AFWARlomeoO3qHwqCdcFxO6AHVaahVIv3SbZgV2kaBSX7GnFwBjhYyFfykUBMDX-PMhfxzHg8jtaBRcstfU1USrgnmxWY-EI1f5v7gdOMD41_AD9yDNfown9nYkL6cZD0IJn35givQgH-kydI6l8KXrjT5SoOthjPwH2ujO_Nz-5JM";

const afterImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCbNI51dlndP_xUsrvLsfqey2LMwYgiTA-b_Uw1ae4MO25idBfAjPMhMXNKfHFFR6ku9vC7S3vDcURgxxz5RZ-5qxNWBX3Cuy9o2QnzQ4dK8Pd06XUt8Vd-RGiZz_7IKUSRo3zoh-LfgqnCSRdaCXHUfXpz-jg1mSo1xJgfVqshFGcL-CtL_DapH1lApqvXgnT2CJTWiKgVbPl9v0a0FyzOw7ikQ9JqE7BUcaZcO1R4v-sqpltaazXw6dtvfyaPPvjDFCAqHq8J5n7l";

const testimonialImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAXzilDbyXWkXhx5GdCBC2XQxYVvhVLkHkXkdBCknxb6zAHAC16AYTyFzib1K3837C3O-wBc5RsfgiwmiZ5SH9IJ_yHdfLS5RHMoU_o0g0HHnknXVN2FNri7BEqnh_bA2U9iXplPZa9h_NhGUajYerHFRBlB3NkE2sOJQpp2ABeANPsYe4IqNmNyXftH-Y6JiRa3XNbM6biAwnwsKyyJiOMQFdxW9Aj-XKZ3retJ7R1lQRvmv4A1-KWxr92I15Ng_4mBb30TLx8rAxW";

function BackgroundImageCard({
  image,
  className,
  alt,
  children,
}: {
  image: string;
  className: string;
  alt: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: `url("${image}")`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <MicrositeHeader currentPath="/" />

        <main className="flex-1">
          <section className="mx-auto flex max-w-7xl px-6 py-12 md:px-20 md:py-20">
            <div className="flex w-full flex-col items-center gap-10 lg:flex-row">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-200 shadow-2xl">
                  <Image
                    alt="Safi Acne Solutions Soothing Gel Moisturiser product image"
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    src={productImage}
                  />
                  <div className="absolute top-4 left-4 rounded bg-primary px-4 py-1 text-xs font-bold uppercase tracking-[0.22em] text-white">
                    Best Seller
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col gap-8 lg:w-1/2">
                <div className="flex flex-col gap-4">
                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                    Dermatologist Recommended
                  </span>
                  <h1 className="font-display text-5xl leading-[1.1] font-bold tracking-tight text-slate-900 md:text-6xl">
                    Safi 3-in-1 <br />
                    <span className="text-primary">Acne Solution</span> Gel
                  </h1>
                  <p className="max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl">
                    A high-performance clinical moisturizer designed to clear
                    active acne, provide 24H hydration, and visibly fade
                    post-blemish marks.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="min-w-[180px] flex-1 md:flex-none"
                  >
                    <Link href="/shop">
                      Shop Now
                      <ArrowRight className="size-5" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-w-[180px] flex-1 md:flex-none"
                  >
                    <Link href="/science">View Clinical Trial</Link>
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                  <div>
                    <p className="font-display text-3xl font-bold text-primary">
                      98%
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Clearer Skin
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-primary">
                      +40%
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Hydration
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-primary">
                      7 Days
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Visible Results
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white px-6 py-20 md:px-20">
            <div className="mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                <h2 className="font-display text-3xl font-bold text-slate-900 md:text-4xl">
                  The Triple Action Formula
                </h2>
                <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
                <p className="mx-auto mt-6 max-w-2xl text-slate-600">
                  Our proprietary technology targets the three main concerns of
                  acne-prone skin in a single, lightweight step.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                {formulaCards.map(({ title, description, icon: Icon }) => (
                  <div
                    key={title}
                    className="group rounded-xl border border-transparent bg-background-light p-8 transition-all hover:border-primary/20 hover:bg-primary/5"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                      <Icon className="size-7 stroke-[2.1]" />
                    </div>
                    <h3 className="mb-3 font-display text-xl font-bold text-slate-900">
                      {title}
                    </h3>
                    <p className="leading-relaxed text-slate-600">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-background-light px-6 py-20 md:px-20">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row">
              <div className="w-full lg:w-1/2">
                <h2 className="mb-8 text-center font-display text-3xl font-bold text-slate-900 md:text-4xl lg:text-left">
                  Clinically Proven Efficacy
                </h2>
                <div className="space-y-6">
                  {clinicalStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <div className="mb-2 flex items-end justify-between gap-4">
                        <span className="font-bold text-slate-800">
                          {stat.label}
                        </span>
                        <span className="text-2xl font-bold text-primary">
                          {stat.value}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full bg-primary"
                          style={{ width: stat.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs italic text-slate-400">
                  *Based on a 4-week clinical study with 50 participants aged
                  18-35.
                </p>
              </div>

              <div className="relative w-full lg:w-1/2">
                <div className="rounded-2xl bg-primary/10 p-4 md:p-8">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <BackgroundImageCard
                        alt="Microscopic view of healthy skin cells texture"
                        image={beforeImage}
                        className="aspect-square rounded-lg bg-slate-300"
                      />
                      <span className="text-center text-xs font-bold uppercase text-slate-500">
                        Before
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <BackgroundImageCard
                        alt="Close up of smooth clear glowing skin texture"
                        image={afterImage}
                        className="aspect-square rounded-lg border-2 border-primary bg-slate-300"
                      />
                      <span className="text-center text-xs font-bold uppercase text-primary">
                        After 14 Days
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 rounded-xl border border-primary/20 bg-white p-6">
                    <p className="mb-4 font-display text-lg italic text-slate-700">
                      &ldquo;My skin cleared up faster than with any
                      prescription I&apos;ve tried. The best part is it
                      didn&apos;t leave my face feeling dry or
                      flaky.&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <BackgroundImageCard
                        alt="Portrait of a woman with clear skin"
                        image={testimonialImage}
                        className="h-10 w-10 rounded-full bg-slate-200"
                      />
                      <div>
                        <p className="text-sm font-bold">Sarah J.</p>
                        <p className="text-xs text-slate-500">Verified Buyer</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-slate-900 px-6 py-16 text-slate-300 md:px-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
            <div className="md:col-span-1">
              <div className="mb-6 inline-flex rounded-lg bg-white px-3 py-2">
                <Image
                  alt="Safi logo"
                  className="h-10 w-auto"
                  height={72}
                  src={safiLogo}
                  width={120}
                />
              </div>
              <p className="mb-6 text-sm leading-relaxed">
                Advanced dermatological solutions for acne-prone skin.
                Science-led, results-driven, clinical skincare.
              </p>
              <div className="flex gap-4">
                {socialLinks.map(({ label, icon: Icon }) => (
                  <a
                    key={label}
                    aria-label={label}
                    className="transition-colors hover:text-primary"
                    href="#"
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>

            {footerGroups.map((group) => (
              <div key={group.title}>
                <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-white">
                  {group.title}
                </h4>
                <ul className="space-y-4 text-sm">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a className="transition-colors hover:text-primary" href="#">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-white">
                Newsletter
              </h4>
              <p className="mb-4 text-sm">
                Join for exclusive clinical insights and early access to new
                launches.
              </p>
              <HomeLeadForm />
            </div>
          </div>

          <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-slate-800 pt-12 text-xs text-slate-500 md:flex-row">
            <p>© 2024 Safi. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="hover:text-slate-300" href="#">
                Privacy Policy
              </a>
              <a className="hover:text-slate-300" href="#">
                Terms of Service
              </a>
              <a className="hover:text-slate-300" href="#">
                Shipping Info
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
