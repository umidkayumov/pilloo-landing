"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ScanLine,
  ShieldAlert,
  Smartphone,
  Clock,
  FlaskConical,
  FileText,
  Check,
} from "lucide-react";
import { EyebrowPill } from "@/components/PillooUI";
import { IPhoneMockup } from "@/components/IPhoneMockup";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

interface AppFeature {
  id: string;
  tag: string;
  title: string;
  summary: string;
  detail: string;
  screenImage: string;
  screenAlt: string;
  badgeLabel: string;
  accentColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const APP_FEATURES: AppFeature[] = [
  {
    id: "scanner",
    tag: "Free NIH DSLD",
    title: "Barcode, Label OCR & Lab PDF Scanner",
    summary:
      "Scan any UPC/EAN barcode for free via the NIH DSLD registry, photograph Supplement Facts panels, or import bloodwork PDFs.",
    detail:
      "Barcode lookups use zero AI scan quota. Lab PDF OCR extracts 14 core biomarkers — including 25-OH Vitamin D, Ferritin, B12, Folate, ApoB, and RBC Magnesium — straight into your timeline.",
    screenImage: "/images/app-screens/scanner.webp",
    screenAlt:
      "Pilloo native iOS Bottle Scanner screen with instant free NIH DSLD barcode lookup and Front label / Facts panel OCR modes",
    badgeLabel: "NIH DSLD · 0 AI quota used",
    accentColor: "#A3C6FF",
    icon: ScanLine,
  },
  {
    id: "safety",
    tag: "13 Rx · 20 UL",
    title: "Rx Interaction & NIH Upper-Limit Radar",
    summary:
      "Screens 13 clinical prescription–supplement interaction classes and totals overlapping nutrients across your entire cabinet.",
    detail:
      "Flags major cautions (Warfarin + Vitamin K, SSRIs + St. John’s Wort/5-HTP), 4-hour spacing rules (Levothyroxine + Iron/Calcium), and overlapping Vitamin D, Zinc, Iron, or B6 totals — citing NIH ODS fact sheets. Educational screen only.",
    screenImage: "/images/app-screens/safety.webp",
    screenAlt:
      "Pilloo native iOS Rx Interaction Safety screen showing Warfarin and Vitamin D3 + K2 NIH interaction caution",
    badgeLabel: "NIH-cited Rx screen",
    accentColor: "#ED1F43",
    icon: ShieldAlert,
  },
  {
    id: "onetap",
    tag: "Zero Friction",
    title: "1-Tap Logging on Dynamic Island, Watch & NFC",
    summary:
      "Log or snooze doses straight from Lock Screen, Dynamic Island, StandBy widgets, Apple Watch, Siri, or NFC pillbox stickers.",
    detail:
      "Dose cards render each pill’s real shape and two-tone color so you recognize what is in your hand, and offline-first logging syncs automatically once you’re back online.",
    screenImage: "/images/app-screens/today.webp",
    screenAlt:
      "Pilloo native iOS Today dashboard showing Up Next Omega-3 Take and Snooze actions and Daily Progress dot-matrix card",
    badgeLabel: "Tap to test 1-tap log",
    accentColor: "#D6FF80",
    icon: Smartphone,
  },
  {
    id: "timing",
    tag: "Absorption Science",
    title: "Coffee Buffer, Wake-Anchor & Travel Shift",
    summary:
      "Push iron and zinc 2 hours past coffee in one tap, adapt automatically when you sleep in, and shift doses across time zones.",
    detail:
      "Supports live Meal Windows for fat-soluble vitamins, on/off cycling schedules (like 5 days on / 2 off), Wake-Anchored adaptation from Apple Health sleep end times, and 1-tap reversible jet-lag shifts.",
    screenImage: "/images/app-screens/schedule.webp",
    screenAlt:
      "Pilloo native iOS Schedule screen with weekly day strip and Morning and Afternoon supplement schedule cards",
    badgeLabel: "Coffee Buffer & Wake Anchor",
    accentColor: "#D992FF",
    icon: Clock,
  },
  {
    id: "experiments",
    tag: "N-of-1 Trials",
    title: "14-Day Self-Experiments & Apple Health Sync",
    summary:
      "Run structured 14- or 30-day personal trials comparing sleep, overnight HRV, and daily feel against your prior baseline.",
    detail:
      "Pairs 10-second sleep, energy, focus, and digestion check-ins with read-only Apple Health Sleep Analysis and SDNN HRV — so you keep what measurably helps and stop paying for what doesn’t.",
    screenImage: "/images/app-screens/insights.webp",
    screenAlt:
      "Pilloo native iOS Adherence Monitor Insights screen showing Weekly Adherence, Daily Completion chart, and streak cards",
    badgeLabel: "Read-only Apple Health",
    accentColor: "#A3C6FF",
    icon: FlaskConical,
  },
  {
    id: "clinical",
    tag: "Continuity & Care",
    title: "Freshness, Cost, Caregiver Circle & Doctor PDF",
    summary:
      "Forecast refill dates, track monthly spend and opened-bottle potency, share routines with family, and export a 1-page clinician PDF.",
    detail:
      "Monitors post-opening freshness windows (60d probiotics, 90d fish oil), protects streaks during sick days or fasting with Streak Shield, supports cross-account Caregiver Circle alerts, and exports JSON, CSV, or Doctor PDFs.",
    screenImage: "/images/app-screens/regimen.webp",
    screenAlt:
      "Pilloo native iOS My Supplements Regimen screen showing Vitamin D3 + K2 inventory count and Omega-3 Time to refill badge",
    badgeLabel: "Refill Radar & Doctor PDF",
    accentColor: "#34D399",
    icon: FileText,
  },
];

export function AppShowcaseSection() {
  const [activeId, setActiveId] = useState<string>("onetap");
  const [liveTaken, setLiveTaken] = useState(false);
  const prefersReduced = useReducedMotion();

  const active =
    APP_FEATURES.find((f) => f.id === activeId) ?? APP_FEATURES[0];
  const ActiveIcon = active.icon;

  const isOneTap = active.id === "onetap";
  const currentScreenSrc =
    isOneTap && liveTaken
      ? "/images/app-screens/today-done.webp"
      : active.screenImage;
  const currentScreenAlt =
    isOneTap && liveTaken
      ? "Pilloo native iOS Today dashboard showing All done for today and 100% Daily Progress dot-matrix card"
      : active.screenAlt;

  const currentBadgeLabel =
    isOneTap && liveTaken ? "All done · Tap to undo" : active.badgeLabel;

  return (
    <section
      id="features"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="max-w-2xl">
          <RevealBlock preset="eyebrow">
            <EyebrowPill label="Inside Pilloo" />
          </RevealBlock>
          <BlurRevealText
            as="h2"
            lines={["Built for the moment you", "reach for the bottle."]}
            className="mt-5 text-3xl sm:text-[2.95rem] font-normal leading-[1.08] tracking-[-0.035em] text-white"
          />
          <RevealBlock preset="intro" delay={0.14}>
            <p className="mt-4 text-[13.5px] sm:text-[15px] leading-relaxed text-[#8B8D98]">
              Native SwiftUI speed across iPhone, Dynamic Island, and Apple
              Watch — select any capability below to inspect the real iOS
              screen.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <IPhoneMockup
              nativeScreen
              ambientGlow={active.accentColor}
              floatingBadge={{
                label: currentBadgeLabel,
                accent: active.accentColor,
                icon:
                  isOneTap && liveTaken ? (
                    <Check
                      className="h-3.5 w-3.5 text-[#131210]"
                      strokeWidth={2.5}
                    />
                  ) : (
                    <ActiveIcon className="h-3.5 w-3.5 text-[#131210]" />
                  ),
                onClick: isOneTap ? () => setLiveTaken((v) => !v) : undefined,
                title: isOneTap
                  ? liveTaken
                    ? "Undo live dose preview"
                    : "Tap to preview 1-tap dose completion"
                  : undefined,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreenSrc}
                  initial={
                    prefersReduced ? false : { opacity: 0, scale: 1.015 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReduced ? undefined : { opacity: 0, scale: 0.99 }
                  }
                  transition={{
                    type: "spring",
                    bounce: 0,
                    duration: 0.38,
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentScreenSrc}
                    alt={currentScreenAlt}
                    fill
                    unoptimized
                    priority={active.id === "onetap"}
                    sizes="(max-width: 1024px) 360px, 420px"
                    className="object-cover object-top select-none"
                  />

                  {isOneTap && (
                    <button
                      type="button"
                      onClick={() => setLiveTaken((v) => !v)}
                      aria-label={
                        liveTaken
                          ? "Undo Omega-3 dose on Today screen"
                          : "Take Omega-3 dose on Today screen"
                      }
                      className={`absolute z-10 rounded-full cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#D6FF80] ${
                        liveTaken
                          ? "top-[36.5%] left-[50%] h-[6.2%] w-[41%] hover:bg-white/10"
                          : "top-[36.5%] left-[9%] h-[6.2%] w-[40%] hover:bg-[#D6FF80]/15"
                      }`}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </IPhoneMockup>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            {APP_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              const selected = feat.id === active.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(feat.id)}
                  className={`relative w-full rounded-[24px] border p-5 text-left transition-all duration-200 cursor-pointer ${
                    selected
                      ? "border-white/20 bg-white/[0.05] shadow-[0_18px_48px_-18px_rgba(237,31,67,0.32)]"
                      : "border-white/[0.07] bg-[#09090B] hover:border-white/14 hover:bg-white/[0.025]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="pf-app-feature-bar"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                      className="absolute inset-y-4 left-0 w-[3px] rounded-full bg-gradient-to-b from-[#ED1F43] to-[#FF7A45]"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        selected
                          ? "border-white/25 bg-white/10 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/60"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[15px] font-medium tracking-[-0.015em] text-white">
                          <span className="mr-2 font-mono text-[11px] text-[#ED1F43]">
                            0{idx + 1}.
                          </span>
                          {feat.title}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/65">
                          {feat.tag}
                        </span>
                      </div>

                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A3B0]">
                        {feat.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {selected && (
                          <motion.p
                            initial={
                              prefersReduced
                                ? false
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={
                              prefersReduced
                                ? undefined
                                : { opacity: 0, height: 0 }
                            }
                            transition={{
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden pt-2 text-[12.5px] leading-relaxed text-white/65"
                          >
                            {feat.detail}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
