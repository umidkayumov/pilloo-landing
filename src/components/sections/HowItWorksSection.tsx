"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Clock, FlaskConical, ScanLine, ShieldCheck } from "lucide-react";
import { DotMatrix, EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const STEPS = [
  {
    num: "01.",
    title: "Scan Bottles, Barcodes & Lab PDFs",
    desc: "Scan any UPC/EAN barcode for free against the NIH DSLD database, photograph a Supplement Facts panel, or upload bloodwork PDFs. Review and confirm every dose before saving.",
    pillTitle: "NIH DSLD Barcode",
    pillBadge: "FREE",
    cardTitle: "AI Scan Credits Used",
    metric: "0",
    delta: "100% NIH DSLD verified",
    nextLabel: "Extracted & ready to confirm",
    nextTitle: "Vitamin D3 2,000 IU + K2 100 mcg",
    path: "M 0 54 C 38 52, 68 30, 108 32 C 142 34, 174 16, 212 22 C 232 25, 248 16, 260 18",
    nodes: [
      { x: 56, y: 38, dark: true },
      { x: 108, y: 32, dark: false },
      { x: 174, y: 20, peak: true },
      { x: 212, y: 22, dark: true },
      { x: 248, y: 18, dark: false },
    ],
    icon: ScanLine,
  },
  {
    num: "02.",
    title: "Screen Interactions & Fix Timing",
    desc: "Pilloo flags prescription conflicts across 13 clinical classes, totals overlapping nutrients across bottles, and spaces competing minerals like Iron vs. Calcium or morning coffee.",
    pillTitle: "Absorption & Rx Check",
    pillBadge: "0 FLAGS",
    cardTitle: "Coffee & Mineral Buffer",
    metric: "2:00",
    delta: "Iron spaced 2h past espresso",
    nextLabel: "Auto-adjusted slot",
    nextTitle: "Iron Bisglycinate + Vit C · 10:30 AM",
    path: "M 0 48 C 42 46, 74 22, 122 24 C 156 26, 184 44, 218 30 C 236 22, 248 24, 260 22",
    nodes: [
      { x: 64, y: 30, dark: true },
      { x: 122, y: 24, peak: true },
      { x: 168, y: 36, dark: true },
      { x: 218, y: 30, dark: false },
      { x: 252, y: 22, dark: true },
    ],
    icon: Clock,
  },
  {
    num: "03.",
    title: "Log in 1 Tap & Prove What Works",
    desc: "Tap Take from Dynamic Island, Apple Watch, Siri, or an NFC sticker. Run 14-day N-of-1 trials paired with Apple Health Sleep & HRV so you keep what works and cut waste.",
    pillTitle: "N-of-1 Trial Active",
    pillBadge: "14D",
    cardTitle: "Trial Window",
    metric: "14",
    delta: "Days · Sleep & HRV vs. baseline",
    nextLabel: "Next scheduled dose",
    nextTitle: "Magnesium Glycinate · 9:00 PM",
    path: "M 0 46 C 36 44, 62 26, 102 26 C 126 26, 140 16, 160 18 C 180 20, 198 34, 224 24 C 238 18, 248 18, 260 16",
    nodes: [
      { x: 76, y: 28, dark: true },
      { x: 160, y: 18, peak: true },
      { x: 196, y: 30, dark: true },
      { x: 224, y: 24, dark: false },
      { x: 248, y: 18, dark: true },
    ],
    icon: FlaskConical,
  },
];

export function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = STEPS[activeIdx];
  const PillIcon = active.icon;
  const peakNode = active.nodes.find((n) => n.peak) ?? active.nodes[1];

  return (
    <section
      id="how-it-works"
      className="relative bg-[#050506] pt-24 pb-20 sm:pt-32 sm:pb-24 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealBlock preset="eyebrow">
              <EyebrowPill label="How It Works" />
            </RevealBlock>
            <BlurRevealText
              as="h2"
              lines={["From bottle label to", "daily routine in 60 seconds."]}
              className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.08] tracking-[-0.035em] text-white"
            />
            <RevealBlock preset="intro" delay={0.12}>
              <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#8B8D98]">
                No spreadsheets, no manual typing, and no guesswork about what
                to take together or when to stop.
              </p>
            </RevealBlock>

            <div className="mt-10">
              {STEPS.map((step, i) => {
                const isSelected = i === activeIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className="relative block w-full border-t border-white/[0.08] py-5 text-left transition-colors cursor-pointer group"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="pf-step-crimson-line"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 -top-px h-[2px] bg-gradient-to-r from-[#ED1F43] via-[#FF4F5A] to-transparent shadow-[0_0_12px_rgba(237,31,67,0.8)]"
                      />
                    )}

                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] font-medium text-[#ED1F43]">
                        {step.num}
                      </span>
                      <span
                        className={`text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                          isSelected
                            ? "text-white"
                            : "text-white/75 group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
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
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden pl-7 pt-2.5 text-[12.5px] leading-relaxed text-[#8B8D98]"
                        >
                          {step.desc}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Supplement Studio Frame (replaces tunnel runner) */}
          <div className="lg:col-span-7">
            <div className="relative flex min-h-[470px] sm:min-h-[530px] items-center justify-center overflow-hidden rounded-[34px] border border-white/10 bg-[#0D0A0B] p-6 sm:p-10">
              <Image
                src="/images/post-absorption.webp"
                alt=""
                aria-hidden="true"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="pointer-events-none object-cover object-center opacity-55"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(16,8,10,0.22) 0%, rgba(5,5,6,0.78) 100%)",
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.num}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 16, scale: 0.97 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -12, scale: 0.97 }
                  }
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 w-full max-w-[340px] space-y-2.5"
                >
                  <div className="flex items-center justify-between rounded-full border border-white/24 bg-gradient-to-r from-[#3B2620]/82 via-[#5E3A2F]/75 to-[#7D4F3E]/72 p-2.5 pr-4 backdrop-blur-2xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65)]">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.08] text-white">
                        <PillIcon className="h-4 w-4" />
                      </span>
                      <span className="text-[13px] font-medium text-white">
                        {active.pillTitle}
                      </span>
                    </div>
                    <span className="rounded-full border border-[#D6FF80]/60 bg-black/35 px-3 py-1 font-mono text-[10px] font-medium text-[#D6FF80]">
                      {active.pillBadge}
                    </span>
                  </div>

                  <div className="pf-card-ember rounded-[34px] p-6 text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.08]">
                        <ShieldCheck className="h-4 w-4 text-white" />
                      </span>
                      <span className="text-[13px] font-medium text-white/95">
                        {active.cardTitle}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-3">
                      <DotMatrix
                        value={active.metric}
                        height={34}
                        color="#FFFFFF"
                        glowColor="rgba(255,235,210,0.5)"
                      />
                      <span className="text-[11px] font-medium text-white/88">
                        {active.delta}
                      </span>
                    </div>

                    <div className="relative mt-5 h-24 w-full">
                      <svg
                        viewBox="0 0 260 72"
                        className="h-full w-full overflow-visible"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="16"
                          x2="260"
                          y2="16"
                          stroke="rgba(255,255,255,0.22)"
                          strokeDasharray="2 4"
                        />
                        <line
                          x1="0"
                          y1="40"
                          x2="260"
                          y2="40"
                          stroke="rgba(255,255,255,0.18)"
                          strokeDasharray="2 4"
                        />
                        <line
                          x1="0"
                          y1="62"
                          x2="260"
                          y2="62"
                          stroke="rgba(255,255,255,0.2)"
                          strokeDasharray="2 4"
                        />
                        <line
                          x1={peakNode.x}
                          y1={peakNode.y}
                          x2={peakNode.x}
                          y2="72"
                          stroke="rgba(255,255,255,0.65)"
                          strokeWidth="1"
                        />
                        <motion.path
                          d={active.path}
                          fill="none"
                          stroke="rgba(255,255,255,0.88)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          initial={prefersReduced ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 0.65,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                        {active.nodes.map((n, idx) => (
                          <circle
                            key={idx}
                            cx={n.x}
                            cy={n.y}
                            r={n.peak ? 4 : 3}
                            fill={
                              n.peak
                                ? "#FDE047"
                                : n.dark
                                  ? "#120A0A"
                                  : "#FFFFFF"
                            }
                            stroke="#FFFFFF"
                            strokeWidth="1.4"
                            style={
                              n.peak
                                ? {
                                    filter:
                                      "drop-shadow(0 0 8px rgba(253,224,71,0.95))",
                                  }
                                : undefined
                            }
                          />
                        ))}
                      </svg>
                    </div>

                    <div className="mt-4">
                      <p className="text-[10px] text-white/65">
                        {active.nextLabel}
                      </p>
                      <p className="mt-0.5 text-[12.5px] font-medium text-white">
                        {active.nextTitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-20 h-[4px] w-full bg-gradient-to-r from-[#FFDFC8] via-[#FF7C5C] to-[#EA1848] opacity-90 shadow-[0_0_24px_rgba(234,24,72,0.55)]"
      />
    </section>
  );
}
