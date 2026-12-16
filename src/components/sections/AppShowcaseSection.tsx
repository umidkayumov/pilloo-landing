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
    tag: "3-Second OCR",
    title: "Bottle, Barcode & Lab PDF Scanner",
    summary:
      "Point your camera at any supplement bottle, UPC barcode, or bloodwork PDF — zero manual typing.",
    detail:
      "Cross-references the NIH Dietary Supplement Label Database (DSLD) and parses Vitamin D, Ferritin, B12, and Magnesium labs automatically.",
    screenImage: "/images/app-screens/scanner.webp",
    screenAlt:
      "Pilloo native iOS Bottle Scanner screen with instant NIH DSLD barcode lookup and label OCR modes",
    badgeLabel: "NIH DSLD · Barcode OCR",
    accentColor: "#A3C6FF",
    icon: ScanLine,
  },
  {
    id: "safety",
    tag: "Clinical Safety",
    title: "Rx Interaction & Upper-Limit Radar",
    summary:
      "Catches prescription conflicts and hidden overlapping nutrient totals across your whole cabinet.",
    detail:
      "Flags major drug interactions (like Warfarin + Vitamin K or Levothyroxine + Iron spacing) and warns before stacked bottles exceed NIH safe upper limits.",
    screenImage: "/images/app-screens/safety.webp",
    screenAlt:
      "Pilloo native iOS Rx Interaction Safety screen showing major Warfarin and Vitamin D3 + K2 NIH interaction warning",
    badgeLabel: "2 Rx Conflicts Flagged",
    accentColor: "#ED1F43",
    icon: ShieldAlert,
  },
  {
    id: "onetap",
    tag: "Zero Friction",
    title: "1-Tap Logging on Dynamic Island & Watch",
    summary:
      "Log or snooze doses straight from Lock Screen, Dynamic Island, Apple Watch, Siri, or NFC stickers.",
    detail:
      "Live Activities keep today’s active dose right on your Lock Screen with instant Take and +15m buttons — even without opening the app.",
    screenImage: "/images/app-screens/today.webp",
    screenAlt:
      "Pilloo native iOS Today dashboard showing Up Next Omega-3 Ultra Pure Take and Snooze actions and 50% Daily Progress dot-matrix card",
    badgeLabel: "Tap to log Omega-3",
    accentColor: "#D6FF80",
    icon: Smartphone,
  },
  {
    id: "timing",
    tag: "Absorption Science",
    title: "Smart Timing, Cycling & Travel Shift",
    summary:
      "Spaces competing minerals, pairs fat-soluble vitamins with meals, and adapts across time zones.",
    detail:
      "Supports cycling protocols (like 5 days on / 2 off) and calculates safe circadian shifts when flying so you never double-dose on jet lag.",
    screenImage: "/images/app-screens/schedule.webp",
    screenAlt:
      "Pilloo native iOS Schedule screen with weekly day strip and Morning and Afternoon luminous neon supplement cards",
    badgeLabel: "Smart Meal Anchors",
    accentColor: "#D992FF",
    icon: Clock,
  },
  {
    id: "experiments",
    tag: "N-of-1 Trials",
    title: "Self-Experiments & Apple Health Sync",
    summary:
      "Run 14- or 30-day structured trials to prove whether a supplement actually improves your sleep or energy.",
    detail:
      "Pairs 10-second daily feel check-ins with Apple Health sleep duration and HRV to deliver an objective Keep or Drop verdict.",
    screenImage: "/images/app-screens/insights.webp",
    screenAlt:
      "Pilloo native iOS Adherence Monitor Insights screen showing 100% Weekly Adherence, Daily Completion chart, and 8-day streak cards",
    badgeLabel: "100% Weekly Adherence",
    accentColor: "#A3C6FF",
    icon: FlaskConical,
  },
  {
    id: "clinical",
    tag: "Continuity & Care",
    title: "Streak Shield, Refill Radar & Doctor PDF",
    summary:
      "Pause guilt-free while sick or fasting, forecast exact bottle run-out dates, and share a 1-page clinician report.",
    detail:
      "Tracks bottle expiration & post-opening freshness, switches between family Care Profiles, and generates a clean PDF summary for doctor visits.",
    screenImage: "/images/app-screens/regimen.webp",
    screenAlt:
      "Pilloo native iOS My Supplements Regimen screen showing Vitamin D3 + K2 42 left and Omega-3 Ultra Pure 18 left Time to refill cards",
    badgeLabel: "Refill Radar · 18 left",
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
    isOneTap && liveTaken ? "All done · 100% taken" : active.badgeLabel;

  return (
    <section
      id="features"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        {/* Section Heading */}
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
              Every screen inside Pilloo is engineered around real supplement
              science — tap any feature below to inspect how it works in your
              hand.
            </p>
          </RevealBlock>
        </div>

        {/* 2-Column Interactive Showcase */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* LEFT: 3D Brushed Silver-Titanium iPhone Hardware Mockup displaying REAL native iOS Pilloo app screens */}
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

                  {/* Interactive hotspot aligned directly over the real iOS "Take" / "Undo" button on the Today screen */}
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

          {/* RIGHT: Clear, Structured 6-Feature Explanation List */}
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
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/60">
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
                            className="overflow-hidden pt-2 text-[12.5px] leading-relaxed text-white/60"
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
