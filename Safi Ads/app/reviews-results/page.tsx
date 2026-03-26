import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Star,
  StarHalf,
} from "lucide-react";

import { MicrositeHeader } from "@/components/microsite/navigation";
import { Button } from "@/components/ui/button";
import {
  RemoteImageBlock,
  SafiLogo,
  SafiProductCard,
} from "@/components/microsite/shared";

export const metadata: Metadata = {
  title: "Safi | Reviews & Results",
  description: "Reviews, before-and-after results, and clinical validation.",
};

const ratingRows = [
  { label: "5", width: "92%", value: "92%" },
  { label: "4", width: "6%", value: "6%" },
  { label: "3", width: "1%", value: "1%" },
  { label: "2", width: "0.5%", value: "<1%" },
  { label: "1", width: "0.5%", value: "<1%" },
];

const transformations = [
  {
    title: "Radiance Restored",
    description:
      "The brightening system completely cleared dark spots in less than a month.",
    name: "Emma J.",
    meta: "Verified Buyer",
    initials: "EJ",
    before:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAV3P1tXmnSGTrHkzKdO99s0yyo7OrmMSf0HBVtI3_QNOp_PyKVeFuyAbhupvnUc1mokrDPRK5qT4eAas7YRqaoSmgHB9sk6P-oxf0dsAtElsjc2JF0RfCCURodBY2upgSianypuh3WKnIQYon-YnShO8IStSH7CCS7Rd_NQRgdm7EVAUjqacClEDUqov2TKJlkpl7eoRH1PotbbCBgnAMT19AlIetZr5dKp8n2Pbt_R-7Bh1KmhHXnjCNwn5LYOfCfE7Jm-4ZQJnWi",
    after:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyWf-LRBo42MCIhGTOxbyTtt1Oi5wgq6guPNjBoXLFgRvbhV_aFe2ApyhONM-Cf-W6t9VPyIhJxrNcml03Nc6lxZOQwVi_mNMw9GVYKa3XTsI2hg4wVmoCdnu8Lq0rFrQxZoJueqkF9uKIkyGTl7UjKYhK0pdDspAQQcz-vRF9D-55wk1fuMH5pExeOXkf4DcZeDDWgG2XW_RpM_G7yjok10P0NCS7XMYfqYTIAWjXPjKXwkDppICxQcJUFu4_XX0qUNR593t-bUxC",
    beforeLabel: "Day 0",
    afterLabel: "Day 30",
  },
  {
    title: "No More Redness",
    description:
      "A soothing routine that calmed visible redness without compromising hydration.",
    name: "Marcus L.",
    meta: "Verified Buyer",
    initials: "ML",
    before:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBz5b09F2xggJMObfKykOhbu2HGyMm9e2bhKdEOEnE7DAq_I9D-uENXAfasiSh8hd1P834IKRrBx-lPwGIIlasStm3ocufeUmb-D8ef-jUlIVmHDM2fk2SFuhZWk7htRjUAJgDYXpykDtsu6Fv-BrSB9xk0s0A7q8y4IG0YTTpGm5akVTwtzjTYCyVNMGmyCMRp22I8OVfvsypTOXEX1uiPZn9oOoybK8qo1R58dyn-8RPGiKMLJ8uy3xUhwmPlgXo8VBkbL94wC4kc",
    after:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBskXWrJ8gFAvF1KaOw3b0CjooaqHF4WhaQlrLah2ZH4kAIzc4_VSCO1z-A9SytcGaANiwbax8LDJ6VMnQn9k_3qxxQAyU174uWMqVmiK2PuQRIumyMa6A-MUpDw8VTBKJrpdnPFolsAIlHXDoyNfcrqy7WEOohyQKwWI2CmlgE6TK955I2osZUDaldGVv2oL7LDRCx00wqwhhA5u_9wtlqm0laZndDILEfX2lmc0JnUqma7svTTKLB-_5pSPL5Th7hbb2e95WJLY-S",
    beforeLabel: "Day 0",
    afterLabel: "Day 14",
  },
  {
    title: "Youthful Glow",
    description:
      "Hydration and tone visibly improved with steady use over the routine cycle.",
    name: "Sarah R.",
    meta: "Verified Buyer",
    initials: "SR",
    before:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuneE3N05Rwt114WYKouo48OWpmyM2x6MLAaJu68-qeiU2UTQb_EvfUs-0lf2tSWxkQWoacAHZHkfzVFpap79Gw3NoCTfDz5mSWabv2G_-4VWELU0RQij8E0YXItL-HXt0DYFX5mKv3ShbIZliUl7rOB1WuzkGf8JgZjcJrSqYg_fi1SW_aqNpp96_RNflJ4Rs6A7-LSBsgm8U0WBJU4dIj-tPHzq6Oh3hO-b488Y-kjBjNxY8kL5MXfciuvNAlcYddzHvVjagwrlL",
    after:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDE6jccU33oEWfbtYao9XA_fJfs31-2nGzaxH7moP1tnZ61w2_d2V3PvYR8vLovIUx6Yb56jGWSxZjGJPjlGVNddUrxHxSZYTP8X-tV34PyjW3Pz8x1BCAPMuHeXnMsWP2GqnkXGD6O-zUmq-EvDHtX24kH37TbvK-wGOVVIoXMRUVmDwH-BddNybxs2lUvA-Wa7yILPSMe7P3BIwd-B87-EIAaezFqs9ypaj9fzfq4eIFBTBdBh6Z3pnNXgnGAdglD4jxT3UJguim7",
    beforeLabel: "Day 0",
    afterLabel: "Day 60",
  },
];

const reviewCards = [
  {
    title: "Absolute Game Changer",
    body:
      "I've tried every luxury brand out there and nothing compares. My skin feels calm, clear, and the glow is undeniable.",
    name: "Chloe Thompson",
    age: "2 days ago",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAwhe0Gh9gB7ZUBao_g3s3Ea8Y-XeasMukLZkZxBneGCvZUfKkAtJVc8Hm9LCjytHzKgLJMFTI_7vCDR0RxPjR8bvO_ygKJOKV8vrkIzYWS5jdhXwuLG_bFWb98umPNB86zILwnrMjrT4mc6x4CUv2QQywrv_IBqd8nFgYbbPQTAZygxiVRZFxbPp4DZac1TNXuuBkQ5YwEmbEwEadAb47ggdxYCKI4TrPDO3OTjT4HfmE-9OVtu2kvExH5v89tS5IhnWxCggtb8koW",
    stars: 5,
  },
  {
    title: "Finally, sensitive skin approved",
    body:
      "I was hesitant to try clinical products because I have very reactive skin. No dryness, no sting, just results.",
    name: "David Chen",
    age: "1 week ago",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDxA1JVj8o2MsKl_vn12EfNCqjAwmU5lavajRDnLlMch6kSsPU7LQGc_KxMSHQm8fQLpi0gn-aO5IznB1mTOTULpHjrKhA5604vk3yKosrIHOIWfVZ1b1vMDh3l8fe_RGyaxvZtd9DCgSA8qju8eexWPPRFCAnR4TaD7q_2GA3RW4zT6WrWazyOVxs4c2a9fdNp4MgCFVtTcvq2FugxePUSIBKAruhqYa467lbz1L4dfTvW-YHt15S5sKELpmytkQOvBQ_wemV2yGsl",
    stars: 5,
  },
  {
    title: "Hydration in a bottle",
    body:
      "The texture is my favorite part. It disappears into skin and leaves everything feeling refreshed without grease.",
    name: "Sophia Rossi",
    age: "2 weeks ago",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCFQQvU6ZjKjoZ7ghY8ChqiVfzprhY3ZeoSjvrYn8oMAvAqLw0_NUY3IWh0ILKQRfdWlMnXpOByZ_Iq_Ai90D85vp589gxjAzKgjBWz0AneOjpAOrKOky9gTZuIwXwcDjsvN57r7wqJbb39wKxH9FeFStd7StWMx2Ch75CDllhY4vcOOVhzRSeOxoOAWNSaQg4OmWrEiqm8ADQvf-w2kxC8qDIf5K0Kq0vAxwowxvbmrzA6kFXMXHUOfXgIuYbmbxi5Ej843cTm4MjI",
    stars: 4.5,
  },
  {
    title: "Worth every penny",
    body:
      "I've noticed a massive difference in tone and texture. Safi feels like an investment in confidence, not just another product.",
    name: "Isabella Grant",
    age: "1 month ago",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4EsDKoAosUHnFyCeWUONhi0glKbeZKt0Agx3k4yUYM_uzoyHy3sSvSq6e6enRMtIcgmTgK7ndS5f6HLv9BMoIPv2KqXjoQw57FdR9b5kjM1Y3YnaA-K_gCEFCAd_MQmhBGJTtSwahCyYmP2sd1AOrigSaQNb-kjSW0ECMZmOV_7SKVk70vBYO-2EKjo40BansE6OMaUyVJSIQ4kiJpjKHJFI1AtVNckjvU6eUYXAwif1dIkzDGPgm5jP-YtW_kyB2I82gmd0wBxdu",
    stars: 5,
  },
];

const validationPoints = [
  "98% of participants showed significant improvement in hydration after 24 hours.",
  "Dermatologist-tested on sensitive skin and shown to reduce redness by 40%.",
  "Formulated without endocrine disruptors or synthetic fragrances.",
];

const validationStats = [
  { value: "92%", label: "Noticeably Brighter" },
  { value: "87%", label: "Reduced Fine Lines" },
  { value: "95%", label: "Improved Texture" },
  { value: "100%", label: "Clean Formula" },
];

function ReviewStars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value % 1 !== 0;

  return (
    <div className="flex gap-0.5 text-primary">
      {Array.from({ length: full }).map((_, index) => (
        <Star key={`full-${index}`} className="size-4 fill-primary" />
      ))}
      {half ? <StarHalf className="size-4 fill-primary" /> : null}
      {Array.from({ length: 5 - full - (half ? 1 : 0) }).map((_, index) => (
        <Star key={`empty-${index}`} className="size-4" />
      ))}
    </div>
  );
}

export default function ReviewsResultsPage() {
  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <MicrositeHeader currentPath="/reviews-results" />

        <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 py-10 lg:px-10">
          <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
            <div className="flex flex-col gap-4">
              <h1 className="font-domine text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
                Proven Results. Real Stories.
              </h1>
              <p className="max-w-2xl text-lg text-slate-600">
                Discover how Safi&apos;s clinical-grade formulas have transformed
                skin across thousands of real customers.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <SafiProductCard
                badge="Best Seller"
                className="max-w-[320px]"
                imageClassName="object-contain p-8"
                priority
              />
            </div>
          </div>

          <div className="mb-16 grid grid-cols-1 items-start gap-12 rounded-xl border border-primary/5 bg-white p-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              <div className="flex items-center gap-2">
                <span className="font-domine text-6xl font-bold text-slate-900">
                  4.9
                </span>
                <div className="flex flex-col">
                  <ReviewStars value={5} />
                  <p className="text-sm font-medium text-slate-500">
                    Based on 2,450 reviews
                  </p>
                </div>
              </div>
              <p className="text-sm italic text-slate-600">
                &quot;The highest customer satisfaction rating in clinical
                botanical skincare.&quot;
              </p>
            </div>
            <div className="grid w-full grid-cols-[30px_1fr_45px] items-center gap-y-3 lg:col-span-8">
              {ratingRows.map((row) => (
                <Fragment key={row.label}>
                  <p className="text-sm font-bold text-slate-600">
                    {row.label}
                  </p>
                  <div className="flex h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="rounded-full bg-primary"
                      style={{ width: row.width }}
                    />
                  </div>
                  <p className="text-right text-sm text-slate-500">
                    {row.value}
                  </p>
                </Fragment>
              ))}
            </div>
          </div>

          <div className="sticky top-[73px] z-40 mb-10 bg-background-light/90 backdrop-blur-md">
            <div className="flex gap-8 border-b border-primary/10">
              {["All Reviews", "Before & After", "Clinical Studies"].map(
                (item, index) => (
                  <a
                    key={item}
                    className={`flex flex-col items-center justify-center px-2 pb-3 pt-4 ${
                      index === 0
                        ? "border-b-2 border-primary text-primary"
                        : "text-slate-500 transition-colors hover:text-primary"
                    }`}
                    href="#"
                  >
                    <span className="text-sm font-bold tracking-wide">
                      {item}
                    </span>
                  </a>
                ),
              )}
            </div>
          </div>

          <section className="mb-20">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="font-domine text-2xl font-bold">
                Visible Transformations
              </h3>
              <button
                className="flex items-center gap-1 text-sm font-bold text-primary"
                type="button"
              >
                Submit Yours <ArrowRight className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {transformations.map((item) => (
                <div key={item.title} className="group flex flex-col gap-4">
                  <div className="flex gap-1 overflow-hidden rounded-xl border border-primary/10">
                    <div className="relative aspect-[3/4] w-1/2 bg-slate-200">
                      <RemoteImageBlock
                        alt={`${item.title} before`}
                        className="absolute inset-0"
                        image={item.before}
                      />
                      <span className="absolute left-2 top-2 rounded bg-black/40 px-2 py-0.5 text-[10px] font-bold uppercase text-white backdrop-blur-md">
                        {item.beforeLabel}
                      </span>
                    </div>
                    <div className="relative aspect-[3/4] w-1/2 bg-slate-200">
                      <RemoteImageBlock
                        alt={`${item.title} after`}
                        className="absolute inset-0"
                        image={item.after}
                      />
                      <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        {item.afterLabel}
                      </span>
                    </div>
                  </div>
                  <div className="px-2">
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.description}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex size-6 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                        {item.initials}
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        {item.name} • {item.meta}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="relative mb-20 overflow-hidden rounded-xl bg-background-dark p-8 text-slate-100 lg:p-12">
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-primary/10 blur-[100px]" />
            <div className="relative z-10 flex flex-col items-center gap-10 md:flex-row">
              <div className="md:w-1/2">
                <div className="mb-4 flex items-center gap-2 text-primary">
                  <ShieldCheck className="size-5" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em]">
                    Clinical Validation
                  </span>
                </div>
                <h3 className="font-domine mb-6 text-3xl font-bold">
                  Scientific precision. Nature&apos;s potency.
                </h3>
                <div className="space-y-4">
                  {validationPoints.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-5 text-primary" />
                      <p className="text-slate-300">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 md:w-1/2">
                {validationStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center rounded-lg border border-white/10 bg-white/5 p-6 text-center"
                  >
                    <span className="mb-1 text-3xl font-bold text-primary">
                      {stat.value}
                    </span>
                    <span className="text-[10px] uppercase text-slate-400">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-20 flex flex-col gap-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <h3 className="font-domine text-2xl font-bold">Latest Reviews</h3>
              <select className="rounded border border-primary/20 bg-white px-4 py-2 text-sm">
                <option>Most Recent</option>
                <option>Highest Rating</option>
                <option>With Photos</option>
              </select>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {reviewCards.map((review) => (
                <div
                  key={review.title}
                  className="flex flex-col gap-4 rounded-xl border border-primary/5 bg-white p-6"
                >
                  <div className="flex items-start justify-between">
                    <ReviewStars value={review.stars} />
                    <span className="text-xs text-slate-400">{review.age}</span>
                  </div>
                  <p className="font-bold text-slate-900">{review.title}</p>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {review.body}
                  </p>
                  <div className="mt-auto flex items-center gap-3 border-t border-primary/5 pt-4">
                    <RemoteImageBlock
                      alt={review.name}
                      className="size-8 rounded-full"
                      image={review.avatar}
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">{review.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-tight text-primary">
                        Verified Buyer
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild className="mx-auto mt-6 rounded-full px-10 py-3">
              <Link href="/shop">Load More Reviews</Link>
            </Button>
          </section>

          <section className="mb-20 border-t border-primary/10 py-16 text-center">
            <h3 className="font-domine mb-4 text-4xl font-bold">
              Ready to start your journey?
            </h3>
            <p className="mx-auto mb-8 max-w-lg text-slate-600">
              Join the 10,000+ people who have transformed their skin with
              Safi&apos;s acne-care routine.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild className="h-14 px-12">
                <Link href="/shop">Shop All Products</Link>
              </Button>
              <Button
                asChild
                className="h-14 bg-primary/10 px-12 text-primary hover:bg-primary/20"
                variant="outline"
              >
                <Link href="/routine">Skin Quiz</Link>
              </Button>
            </div>
          </section>
        </main>

        <footer className="border-t border-primary/5 bg-slate-100 px-6 py-12 lg:px-40">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            <div className="flex flex-col gap-4">
              <div className="w-fit rounded-lg bg-white px-3 py-2">
                <SafiLogo className="h-10" />
              </div>
              <p className="text-sm text-slate-500">
                Botanical clinical skincare formulated for maximum efficacy and
                minimal irritation.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.16em]">
                Shop
              </h4>
              {["New Arrivals", "Best Sellers", "Skin Sets"].map((item) => (
                <a key={item} className="text-sm text-slate-500 hover:text-primary" href="#">
                  {item}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.16em]">
                Company
              </h4>
              {["Our Story", "Science & Clinicals", "Sustainability"].map(
                (item) => (
                  <a
                    key={item}
                    className="text-sm text-slate-500 hover:text-primary"
                    href="#"
                  >
                    {item}
                  </a>
                ),
              )}
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.16em]">
                Newsletter
              </h4>
              <div className="flex">
                <input
                  className="w-full rounded-l border border-primary/20 bg-white px-4 py-2 text-sm"
                  placeholder="Your email"
                  type="email"
                />
                <Button className="rounded-l-none rounded-r px-4 shadow-none">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-primary/5 pt-8 text-xs text-slate-400">
            <span>© 2024 Safi Skincare. All rights reserved.</span>
            <div className="flex gap-4">
              <a className="hover:text-primary" href="#">
                Terms
              </a>
              <a className="hover:text-primary" href="#">
                Privacy
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
