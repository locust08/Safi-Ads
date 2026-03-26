"use client";

/* eslint-disable @next/next/no-img-element */

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Droplets,
  HeartHandshake,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  SunMedium,
  type LucideIcon,
} from "lucide-react";

import { MicrositeHeader } from "@/components/microsite/navigation";
import { SafiLogo, SafiProductCard } from "@/components/microsite/shared";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "safi-routine-progress";

const cleanseImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDj6M4iUDBcCI-OCntipbIX6wi91LGelgVqZ7UjlMhYdHzlID9RKnXfMKMqRcQJJ5NOdiWDYHPLYBTJiBqhlPxL8VdzhAYSfFgtwrQpTuoG0XBz6WSZADXGyrl41E8a2L5jONN_Xoz-x9Sj2hDy1k5FqYdhkOAEOgGw0oetGAHFGVO7qwjXvaKlaZYqztjF6tZZC71P6a9Y6y775CPcPWM7F4t-wotRLgjxWSl3tk9XwtX3qWsMfrRzqXUb7lVsfaJMfshTlYZ4zdUm";
const sunscreenImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBH00oHkhCZ2DE_9V42Lh_gjllD0OjqT5v0guZebbhMc3yN4lx5QuZrLnz8RbMzZyw8IHnMO-W86qFkwA7saPDcS6FsaP4E3x9Qm3I3FfQfeukRl1g8DdN0XQU8yqrWnTp2nDc1mLC7w3QzVwB0bW5YwFbjtz8j0B6SRTQaHMvB0IA7qGGyAFoMsMOLIG9WJkmO8SOW5Ht2UxfJVloPsLgJ2oVOaUjjH71hfs3200eSNjNCE7vJRYJpg6GQsIYJ7sOA9toVVrhoPTva";

type RoutineStep = {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: LucideIcon;
  cardTitle: string;
  cardDescription: string;
  badge: string;
  image?: string;
  duration: string;
  bestFor: string;
  keyResult: string;
  instructions: string[];
};

const steps: RoutineStep[] = [
  {
    id: "cleanse",
    title: "Step 1: Cleanse",
    shortTitle: "Cleanse",
    subtitle: "Purify your skin of impurities and oils.",
    icon: Check,
    cardTitle: "Gentle Purifying Cleanse",
    cardDescription:
      "Splash face with lukewarm water. Massage a dime-sized amount of cleanser in circular motions for 60 seconds.",
    badge: "Morning",
    image: cleanseImage,
    duration: "60 seconds",
    bestFor: "Starting with a fresh canvas",
    keyResult: "Removes excess oil so actives can absorb evenly.",
    instructions: [
      "Wet your face with lukewarm water to soften the skin.",
      "Massage cleanser across the forehead, cheeks, and chin for 60 seconds.",
      "Rinse fully and pat dry, leaving the skin slightly damp.",
    ],
  },
  {
    id: "apply-gel",
    title: "Step 2: Apply Safi Gel",
    shortTitle: "Apply Gel",
    subtitle: "Deep hydration and nutrient delivery.",
    icon: Droplets,
    cardTitle: "Safi Soothing Gel Moisturiser",
    cardDescription:
      "Apply a pea-sized amount to damp skin. Gently press into the face and neck until fully absorbed.",
    badge: "Hydrate",
    duration: "30 seconds",
    bestFor: "Daily barrier support and breakout care",
    keyResult: "Locks in hydration while targeting blemishes and post-acne marks.",
    instructions: [
      "Dispense a pea-sized amount into clean fingertips.",
      "Press the gel into damp skin across the face and neck.",
      "Let it absorb fully before layering the next step.",
    ],
  },
  {
    id: "protect",
    title: "Step 3: Protect",
    shortTitle: "Protect",
    subtitle: "Lock in moisture and shield from UV.",
    icon: SunMedium,
    cardTitle: "Broad Spectrum SPF",
    cardDescription:
      "Apply liberally to all exposed areas. Reapply every 2 hours if outdoors for optimal protection.",
    badge: "Protect",
    image: sunscreenImage,
    duration: "20 seconds",
    bestFor: "Preventing UV-triggered dark marks",
    keyResult: "Helps defend new skin from irritation and pigmentation.",
    instructions: [
      "Apply sunscreen generously over your face, neck, and ears.",
      "Wait a few moments before makeup or sun exposure.",
      "Reapply every 2 hours when outdoors or after sweating.",
    ],
  },
];

function getFirstIncompleteStep(progress: boolean[]) {
  const index = progress.findIndex((step) => !step);
  return index === -1 ? steps.length - 1 : index;
}

export function RoutineFlow() {
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(
    () => steps.map(() => false),
  );
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isRestoringProgress, setIsRestoringProgress] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    let frame = 0;

    if (!stored) {
      frame = window.requestAnimationFrame(() => {
        setIsHydrated(true);
        setIsRestoringProgress(false);
      });
    } else {
      try {
        const parsed = JSON.parse(stored);
        if (
          Array.isArray(parsed?.completedSteps) &&
          parsed.completedSteps.length === steps.length
        ) {
          const nextProgress = parsed.completedSteps.map(Boolean);
          frame = window.requestAnimationFrame(() => {
            setCompletedSteps(nextProgress);
            setActiveStepIndex(getFirstIncompleteStep(nextProgress));
            setIsHydrated(true);
            setIsRestoringProgress(false);
          });
        } else {
          frame = window.requestAnimationFrame(() => {
            setIsHydrated(true);
            setIsRestoringProgress(false);
          });
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
        frame = window.requestAnimationFrame(() => {
          setIsHydrated(true);
          setIsRestoringProgress(false);
        });
      }
    }

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ completedSteps }),
    );
  }, [completedSteps, isHydrated]);

  const completedCount = useMemo(
    () => completedSteps.filter(Boolean).length,
    [completedSteps],
  );

  const progressPercent = useMemo(
    () => Math.round((completedCount / steps.length) * 100),
    [completedCount],
  );

  const allComplete = completedCount === steps.length;
  const currentStepIndex = useMemo(
    () => getFirstIncompleteStep(completedSteps),
    [completedSteps],
  );
  const activeStep = steps[activeStepIndex];

  function isUnlocked(index: number) {
    return index === 0 || completedSteps[index - 1] || completedSteps[index];
  }

  function handleSelectStep(index: number) {
    if (isRestoringProgress || !isUnlocked(index)) return;
    setActiveStepIndex(index);
    setIsHydrated(true);
  }

  function handleCompleteStep(index: number) {
    if (isRestoringProgress || !isUnlocked(index)) return;

    setCompletedSteps((current) => {
      const next = [...current];
      next[index] = true;
      const nextStepIndex = getFirstIncompleteStep(next);
      setActiveStepIndex(nextStepIndex);
      return next;
    });
    setIsHydrated(true);
  }

  function handleResetFlow() {
    if (isRestoringProgress) return;
    const reset = steps.map(() => false);
    setCompletedSteps(reset);
    setActiveStepIndex(0);
    setIsHydrated(true);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  const progressLabel = allComplete
    ? "100% Complete"
    : isRestoringProgress
      ? "Syncing"
      : `${progressPercent}% Complete`;
  const progressText = isRestoringProgress
    ? "Restoring your saved ritual progress..."
    : allComplete
    ? "All 3 steps are complete. Your full morning ritual is ready to repeat tomorrow."
    : `Step ${currentStepIndex + 1} of ${steps.length}: ${steps[currentStepIndex].shortTitle} is ready.`;

  return (
    <div className="min-h-screen bg-background-light text-slate-900">
      <div className="flex min-h-screen flex-col">
        <MicrositeHeader currentPath="/routine" />

        <main className="flex flex-1 justify-center px-4 py-8 md:px-0">
          <div className="flex max-w-[1100px] flex-1 flex-col">
            <div className="mb-6 grid gap-6 p-4 lg:grid-cols-[1fr_280px] lg:items-center">
              <div className="flex min-w-72 flex-col gap-3">
                <h1 className="font-domine text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
                  Your Daily Ritual
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-slate-600">
                  A simple, effective 3-step guide to achieving healthy,
                  glowing skin with Safi&apos;s acne-care ritual.
                </p>
              </div>
              <div className="lg:justify-self-end">
                <SafiProductCard
                  badge={`Focus: ${activeStep.shortTitle}`}
                  className="max-w-[280px]"
                  imageClassName="object-contain p-6"
                  priority
                />
              </div>
            </div>

            <div className="mx-4 mb-8 rounded-xl border border-primary/5 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-primary" />
                    <p className="text-base font-semibold text-slate-900">
                      Today&apos;s Progress
                    </p>
                  </div>
                  <p className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                    {progressLabel}
                  </p>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="text-sm font-medium text-slate-500">
                  {progressText}
                </p>
              </div>
            </div>

            <div className="mb-12 grid grid-cols-[48px_1fr] gap-x-4 px-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const unlocked = isUnlocked(index);
                const complete = completedSteps[index];
                const isCurrent = !complete && index === currentStepIndex;
                const isActive = index === activeStepIndex;

                return (
                  <Fragment key={step.id}>
                    <div
                      className="flex flex-col items-center"
                    >
                      <button
                        aria-label={`Open ${step.title}`}
                        className={`flex size-10 items-center justify-center rounded-full transition-colors ${
                          complete
                            ? "bg-primary text-white"
                            : isCurrent || isActive
                              ? "border-2 border-primary bg-white text-primary"
                              : unlocked
                                ? "bg-primary/10 text-primary"
                                : "bg-slate-100 text-slate-400"
                        }`}
                        disabled={isRestoringProgress}
                        onClick={() => handleSelectStep(index)}
                        type="button"
                      >
                        <Icon className="size-5" />
                      </button>
                      {index < steps.length - 1 ? (
                        <div
                          className={`h-16 w-[2px] ${
                            completedSteps[index] ? "bg-primary" : "bg-slate-200"
                          }`}
                        />
                      ) : null}
                    </div>
                    <button
                      className={`flex flex-col pt-1 text-left ${
                        index < steps.length - 1 ? "pb-10" : ""
                      }`}
                      disabled={isRestoringProgress}
                      onClick={() => handleSelectStep(index)}
                      type="button"
                    >
                      <h3
                        className={`font-domine text-lg font-bold ${
                          unlocked ? "text-slate-900" : "text-slate-400"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-base ${
                          unlocked ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {step.subtitle}
                      </p>
                    </button>
                  </Fragment>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-3">
              {steps.map((step, index) => {
                const unlocked = isUnlocked(index);
                const complete = completedSteps[index];
                const isCurrent = !complete && index === currentStepIndex;
                const isActive = index === activeStepIndex;

                let buttonLabel = "Locked";
                let ButtonIcon: LucideIcon = Lock;
                let buttonClassName =
                  "cursor-not-allowed bg-slate-50 text-slate-400";

                if (complete) {
                  buttonLabel = "Review Step";
                  ButtonIcon = CheckCircle2;
                  buttonClassName =
                    "bg-slate-100 text-slate-900 hover:bg-primary hover:text-white";
                } else if (isCurrent) {
                  buttonLabel = index === steps.length - 1 ? "Finish Ritual" : "Mark as Done";
                  ButtonIcon = CheckCircle2;
                  buttonClassName = "bg-primary text-white hover:bg-primary/90";
                } else if (unlocked) {
                  buttonLabel = "Open Step";
                  ButtonIcon = ChevronRight;
                  buttonClassName =
                    "bg-primary/10 text-primary hover:bg-primary/20";
                }

                return (
                  <div
                    key={step.cardTitle}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white ${
                      isCurrent || isActive
                        ? "scale-[1.02] border-2 border-primary/20 shadow-md"
                        : !unlocked
                          ? "border-slate-100 opacity-70 shadow-sm"
                          : "border-slate-100 shadow-sm"
                    }`}
                  >
                    {isCurrent ? (
                      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-black uppercase tracking-tight text-white shadow-lg">
                        Current Step
                      </div>
                    ) : null}

                    <button
                      className="relative aspect-square overflow-hidden text-left"
                      disabled={isRestoringProgress}
                      onClick={() => handleSelectStep(index)}
                      type="button"
                    >
                      {step.image ? (
                        <img
                          alt={step.cardTitle}
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            !unlocked ? "grayscale-[0.5]" : ""
                          }`}
                          loading="lazy"
                          src={step.image}
                        />
                      ) : (
                        <SafiProductCard
                          className="h-full rounded-none border-0 shadow-none"
                          imageClassName="object-contain p-6"
                        />
                      )}
                      <div
                        className={`absolute left-4 top-4 rounded px-3 py-1 shadow-sm ${
                          isCurrent
                            ? "bg-primary/90 text-white"
                            : "bg-white/90 text-slate-500 backdrop-blur"
                        }`}
                      >
                        <span className="text-xs font-bold uppercase tracking-widest">
                          {step.badge}
                        </span>
                      </div>
                    </button>

                    <div className="flex flex-grow flex-col gap-2 p-5">
                      <h4 className="font-domine text-lg font-bold text-slate-900">
                        {step.cardTitle}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {step.cardDescription}
                      </p>
                      <button
                        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-2 font-bold transition-colors ${buttonClassName}`}
                        disabled={!unlocked || isRestoringProgress}
                        onClick={() => {
                          if (complete || (!complete && unlocked && !isCurrent)) {
                            handleSelectStep(index);
                            return;
                          }
                          if (isCurrent) {
                            handleCompleteStep(index);
                          }
                        }}
                        type="button"
                      >
                        <ButtonIcon className="size-4" />
                        {buttonLabel}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <section className="mx-4 mt-12 rounded-[1.75rem] border border-primary/10 bg-white p-8 shadow-sm">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      {activeStep.badge}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      {activeStep.duration}
                    </span>
                  </div>
                  <h2 className="font-domine text-3xl font-bold text-slate-900">
                    {activeStep.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                    {activeStep.cardDescription}
                  </p>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl bg-primary/5 p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        Best For
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {activeStep.bestFor}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-primary/5 p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        Key Result
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {activeStep.keyResult}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="mb-4 text-lg font-bold text-slate-900">
                      How to do this step
                    </h3>
                    <ul className="space-y-3">
                      {activeStep.instructions.map((instruction) => (
                        <li
                          key={instruction}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-600"
                        >
                          <Circle className="mt-1 size-3 fill-primary text-primary" />
                          <span>{instruction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[1.5rem] bg-slate-50 p-6">
                  <div>
                    <div className="mb-4 flex items-center gap-2 text-primary">
                      <Sparkles className="size-5" />
                      <p className="text-sm font-bold uppercase tracking-[0.18em]">
                        Ritual Control
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Move through the steps in order, review completed ones any
                      time, and reset the full routine whenever you want to start
                      fresh.
                    </p>

                    <div className="mt-6 space-y-3">
                      {steps.map((step, index) => (
                        <div
                          key={step.id}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 ${
                            index === activeStepIndex
                              ? "bg-white ring-1 ring-primary/20"
                              : "bg-white/70"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {step.shortTitle}
                            </p>
                            <p className="text-xs text-slate-500">
                              {completedSteps[index]
                                ? "Completed"
                                : isUnlocked(index)
                                  ? "Ready"
                                  : "Locked"}
                            </p>
                          </div>
                          {completedSteps[index] ? (
                            <CheckCircle2 className="size-5 text-primary" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    <div className="flex gap-3">
                      <Button
                        className="flex-1"
                        disabled={activeStepIndex === 0 || isRestoringProgress}
                        onClick={() =>
                          setActiveStepIndex((current) => Math.max(0, current - 1))
                        }
                        variant="outline"
                      >
                        <ChevronLeft className="size-4" />
                        Previous
                      </Button>
                      {allComplete ? (
                        <Button asChild className="flex-1">
                          <Link href="/shop">
                            Shop Routine
                            <ArrowRight className="size-4" />
                          </Link>
                        </Button>
                      ) : completedSteps[activeStepIndex] ? (
                        <Button
                          className="flex-1"
                          disabled={isRestoringProgress}
                          onClick={() =>
                            setActiveStepIndex(
                              Math.min(steps.length - 1, activeStepIndex + 1),
                            )
                          }
                        >
                          Next Step
                          <ChevronRight className="size-4" />
                        </Button>
                      ) : (
                        <Button
                          className="flex-1"
                          disabled={isRestoringProgress}
                          onClick={() => handleCompleteStep(activeStepIndex)}
                        >
                          {activeStepIndex === steps.length - 1
                            ? "Finish Ritual"
                            : "Complete Step"}
                          <CheckCircle2 className="size-4" />
                        </Button>
                      )}
                    </div>

                    <Button
                      className="w-full"
                      disabled={isRestoringProgress}
                      onClick={handleResetFlow}
                      variant="ghost"
                    >
                      <RotateCcw className="size-4" />
                      Restart Flow
                    </Button>
                  </div>
                </div>
              </div>

              {allComplete ? (
                <div className="mt-8 rounded-[1.5rem] border border-primary/15 bg-primary/5 p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="rounded-full bg-primary p-2 text-white">
                        <ShieldCheck className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-domine text-2xl font-bold text-slate-900">
                          Ritual complete
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          You finished all 3 steps. Your skin is prepped, hydrated,
                          and protected for the day.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild>
                        <Link href="/reviews-results">
                          See Results
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                      <Button asChild variant="outline">
                        <Link href="/shop">Shop Full Routine</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}
            </section>

            <div className="mx-4 mt-12 flex flex-col items-center gap-8 rounded-[1.25rem] bg-primary/5 p-8 md:flex-row">
              <div className="shrink-0 rounded-full border border-primary/10 bg-white p-4 shadow-inner">
                <HeartHandshake className="size-12 text-primary" />
              </div>
              <div>
                <h5 className="font-domine mb-2 text-xl font-bold text-slate-900">
                  Pro Tip for Radiant Skin
                </h5>
                <p className="leading-relaxed text-slate-600">
                  Consistency is key. Performing this routine every morning
                  helps maintain your skin&apos;s natural barrier and ensures
                  long-term results with Safi&apos;s active ingredients.
                </p>
              </div>
            </div>

            <footer className="mt-20 border-t border-slate-100 px-4 py-10 text-center">
              <div className="mb-5 flex justify-center">
                <SafiLogo className="h-10" />
              </div>
              <p className="text-sm text-slate-400">
                © 2024 Safi Botanical Skincare. All rights reserved.
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
