"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pill, ScanLine, Clock, TrendingUp } from "lucide-react";
import { DotMatrix, EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const STEPS = [
  {
    num: "01.",
    title: "Scan Your Bottles & Labs",
    desc: "Point your camera at supplement bottles, barcodes, or bloodwork PDFs. Pilloo extracts every active dose and biomarker in seconds.",
    pillTitle: "Bottle & Lab Scan",
    pillRatio: "3/3",
    cardTitle: "Stack Coverage",
    metric: "98%",
    delta: "↗ 100% NIH DSLD verified",
    nextLabel: "Next scan synced",
    nextTitle: "Vitamin D3 5000 IU + K2",
    path: "M 0 54 C 38 52, 68 28, 108 32 C 142 36, 174 16, 212 22 C 232 25, 248 16, 260 18",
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
    title: "Get Your Personal Stack Plan",
    desc: "Pilloo spaces competing minerals like Iron and Calcium, flags Rx conflicts automatically, and ties reminders to your real meal anchors.",
    pillTitle: "Smart Schedule",
    pillRatio: "4/4",
    cardTitle: "Timing Alignment",
    metric: "4.6",
    delta: "↗ 0 absorption conflicts",
    nextLabel: "Next window",
    nextTitle: "With dinner · Omega-3 + D3",
    path: "M 0 48 C 42 46, 74 20, 122 24 C 156 27, 184 48, 218 32 C 236 24, 248 26, 260 24",
    nodes: [
      { x: 64, y: 30, dark: true },
      { x: 122, y: 24, peak: true },
      { x: 168, y: 36, dark: true },
      { x: 218, y: 32, dark: false },
      { x: 252, y: 24, dark: true },
    ],
    icon: Clock,
  },
  {
    num: "03.",
    title: "Take, Track, and Keep Improving",
    desc: "Log doses in one tap from Dynamic Island or Apple Watch, and watch how your stack shifts real sleep, HRV, and energy over time.",
    pillTitle: "Daily Stack",
    pillRatio: "3/5",
    cardTitle: "Stack Activity",
    metric: "4.9",
    delta: "↗ 12% from yesterday",
    nextLabel: "Next dose",
    nextTitle: "Magnesium Glycinate · 9:30 PM",
    path: "M 0 46 C 36 45, 62 22, 102 24 C 122 25, 134 14, 152 16 C 172 18, 178 46, 204 42 C 224 38, 232 22, 260 22",
    nodes: [
      { x: 76, y: 26, dark: true },
      { x: 152, y: 16, peak: true },
      { x: 186, y: 38, dark: true },
      { x: 216, y: 38, dark: false },
      { x: 246, y: 22, dark: true },
    ],
    icon: Pill,
  },
];

export function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState(2);
  const prefersReduced = useReducedMotion();
  const active = STEPS[activeIdx];
  const PillIcon = active.icon;
  const peakNode = active.nodes.find((n) => n.peak) ?? active.nodes[1];

  return (
    <section
      id="how-it-works"
      className="relative bg-[#050506] pt-24 pb-20 sm:pt-32 sm:pb-24 text-white"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left 3-Step Selector (exact match to Paceform Image 4!) */}
          <div className="lg:col-span-5">
            <RevealBlock preset="eyebrow">
              <EyebrowPill label="How It Works" />
            </RevealBlock>
            <BlurRevealText
              as="h2"
              lines={["Your Progress", "Starts Here."]}
              className="mt-5 text-3xl sm:text-[2.95rem] font-normal leading-[1.08] tracking-[-0.035em] text-white"
            />
            <RevealBlock preset="intro" delay={0.12}>
              <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#8B8D98]">
                A few simple steps to build your supplement rhythm, catch
                interactions, and make progress that actually lasts.
              </p>
            </RevealBlock>

            {/* Numbered Step List matching Image 4 */}
            <div className="mt-12">
              {STEPS.map((step, i) => {
                const isSelected = i === activeIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className="relative block w-full border-t border-white/[0.08] py-5 text-left transition-colors cursor-pointer group"
                  >
                    {/* Glowing crimson active hairline directly above selected step (Image 4!) */}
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

          {/* Right Atmospheric Tunnel Frame with Stacked Glass Widgets (exact match to Image 4!) */}
          <div className="lg:col-span-7">
            <div className="relative flex min-h-[470px] sm:min-h-[530px] items-center justify-center overflow-hidden rounded-[34px] border border-white/10 bg-[#140907] p-6 sm:p-10">
              <Image
                src="/images/steps-motion.jpg"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="pointer-events-none object-cover object-center opacity-90"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(16,8,6,0.12) 0%, rgba(5,5,6,0.62) 100%)",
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
                  className="relative z-10 w-full max-w-[330px] space-y-2.5"
                >
                  {/* Top Frosted Bronze-Taupe Translucent Pill (matches "Training Plan · 3/5 ↗") */}
                  <div className="flex items-center justify-between rounded-full border border-white/28 bg-gradient-to-r from-[#5A4036]/70 via-[#886855]/65 to-[#C6A285]/65 p-2.5 backdrop-blur-2xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65)]">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/[0.08] text-white">
                        <PillIcon className="h-4 w-4" />
                      </span>
                      <span className="text-[13px] font-medium text-white">
                        {active.pillTitle}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FDE047]/70 bg-black/20 text-[11px] font-mono text-white">
                        {active.pillRatio}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#070709] shadow">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Main Glowing Crimson-Ember Card (matches "Training Activity · 4.9") */}
                  <div className="pf-card-ember rounded-[34px] p-6 text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.08]">
                        <TrendingUp className="h-4 w-4 text-white" />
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
                      <span className="text-[11px] font-medium text-white/85">
                        {active.delta}
                      </span>
                    </div>

                    {/* Ultra-delicate Spline Graph with Dotted Guides + Glowing Peak Beam */}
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
                        {/* Vertical highlight drop line at peak node */}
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
                      <p className="text-[10px] text-white/60">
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

      {/* Signature Peach-to-Crimson Glowing Bottom Horizon Accent Bar (Image 4!) */}
      <div
        aria-hidden="true"
        className="mt-20 h-[4px] w-full bg-gradient-to-r from-[#FFDFC8] via-[#FF7C5C] to-[#EA1848] opacity-90 shadow-[0_0_24px_rgba(234,24,72,0.55)]"
      />
    </section>
  );
}
