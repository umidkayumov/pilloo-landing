"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, RefreshCw, Star } from "lucide-react";
import { DotMatrix, EyebrowPill, PillooMark } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const NEEDLE_BARS = [
  10, 14, 8, 22, 18, 38, 16, 12, 32, 22, 58, 28, 14, 46, 20, 12, 78, 42, 26,
  54, 18, 92, 64, 34, 20, 68, 42, 16, 30, 82, 38, 16, 44, 22, 12, 16, 10, 8,
];

const KPI_STRIP = [
  {
    eyebrow: "ACTIVE USERS",
    value: "20K+",
    copy: "People tracking daily supplements, streaks, and bloodwork across iOS and Apple Watch.",
  },
  {
    eyebrow: "APP RATING",
    value: "4.9",
    star: true,
    copy: "Native SwiftUI speed with Dynamic Island, Lock Screen widgets, and 1-tap logging.",
  },
  {
    eyebrow: "ADHERENCE",
    value: "92%",
    copy: "Members report sticking past 30 days thanks to smart absorption timing and Streak Shield.",
  },
];

function ProgressBarsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 16.5V12" />
      <path d="M12 16.5V7" />
      <path d="M16 16.5V10.5" />
    </svg>
  );
}

function ConnectedNodesIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="6.5" r="2.35" />
      <circle cx="6.5" cy="16" r="2.35" />
      <circle cx="17.5" cy="16" r="2.35" />
      <path d="M14.56 7.04 A 6.3 6.3 0 0 1 18.27 13.46" />
      <path d="M15.7 17.9 A 6.3 6.3 0 0 1 8.3 17.9" />
      <path d="M5.73 13.46 A 6.3 6.3 0 0 1 9.44 7.04" />
    </svg>
  );
}

function ChecklistBoxIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="4" width="16" height="16" rx="4.4" />
      <path d="M7.6 9.8 L8.75 10.95 L10.8 8.7" />
      <path d="M12.8 9.9 H16.3" />
      <path d="M7.6 14.3 L8.75 15.45 L10.8 13.2" />
      <path d="M12.8 14.4 H16.3" />
    </svg>
  );
}

function CalendarInspectIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8.5 3.8 V6.4" />
      <path d="M14.5 3.8 V6.4" />
      <path d="M18.5 11.1 V8.6 C18.5 6.8 17.2 5.5 15.4 5.5 H7.6 C5.8 5.5 4.5 6.8 4.5 8.6 V15.4 C4.5 17.2 5.8 18.5 7.6 18.5 H11.2" />
      <path d="M4.8 9.5 H18.2" />
      <circle cx="16.2" cy="16.2" r="2.65" />
      <path d="M18.2 18.2 L19.9 19.9" />
    </svg>
  );
}

export function BentoFeaturesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-pilloo"
      className="relative bg-[#050506] py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <RevealBlock preset="eyebrow">
            <EyebrowPill label="Why Pilloo" />
          </RevealBlock>
          <BlurRevealText
            as="h2"
            lines={["Everything you need to", "feel better, every day."]}
            className="mt-5 text-3xl sm:text-[2.95rem] font-normal leading-[1.09] tracking-[-0.035em] text-white"
          />
          <RevealBlock preset="intro" delay={0.14}>
            <p className="mt-4 text-[13.5px] sm:text-sm text-[#9A9CA8]">
              From smarter supplement timing to clinical Rx safety, we&apos;ve
              got everything you need to stay consistent.
            </p>
          </RevealBlock>
        </div>

        {/* 2-Column Asymmetric Bento Grid with Luminous Neon Borders & Squircle Radii */}
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* LEFT TALL VISUAL BENTO CARD (5 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pf-bento-card pf-bento-card-photo group flex min-h-[600px] flex-col justify-between overflow-hidden bg-[#080608] p-6 sm:p-8 lg:col-span-5"
          >
            <Image
              src="/images/bento-progress.jpg"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="pointer-events-none object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(240,188,166,0.16) 0%, rgba(16,8,12,0.12) 45%, rgba(6,5,7,0.96) 90%)",
              }}
            />

            {/* Floating Translucent Berry-Crimson Neon Glass Card */}
            <div className="pf-card-berry relative z-10 mx-auto mt-2 w-full max-w-[304px] rounded-[42px] p-5 sm:p-6 text-white">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/55 bg-white/[0.06] shadow-[0_0_16px_-2px_rgba(255,255,255,0.34),inset_0_1px_1px_rgba(255,255,255,0.45)]">
                  <ProgressBarsIcon className="h-5 w-5 text-white" />
                </span>
                <span className="text-[13.5px] font-medium tracking-[-0.01em] text-white/95">
                  Weekly Progress
                </span>
              </div>

              <div className="mt-6">
                <p className="text-[10.5px] text-white/70">
                  Avg. doses logged per day
                </p>
                <div className="mt-2">
                  <DotMatrix value="4.8" height={34} color="#FFFFFF" />
                </div>
                <p className="mt-2.5 text-[11px] text-white/80">
                  <span className="text-white/95">↗ 29%</span> from last week
                </p>
              </div>

              {/* Hair-thin vertical needle bars */}
              <div
                className="mt-6 flex h-12 items-end justify-between border-b border-dotted border-white/28 pb-1"
                aria-hidden="true"
              >
                {NEEDLE_BARS.map((h, i) => {
                  const edgeFade =
                    i < 5 || i > NEEDLE_BARS.length - 6
                      ? "bg-white/35"
                      : "bg-white/85";
                  return (
                    <motion.span
                      key={i}
                      initial={prefersReduced ? false : { scaleY: 0.15 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.012,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`w-[1.5px] origin-bottom rounded-full ${edgeFade}`}
                      style={{ height: `${h}%` }}
                    />
                  );
                })}
              </div>
              <div className="mt-1.5 flex justify-between text-[9px] text-white/55">
                <span>Oct 18</span>
                <span>Oct 25</span>
                <span>Nov 1</span>
                <span>Nov 8</span>
              </div>

              {/* Bottom Pill Row inside floating glass card */}
              <div className="mt-5 flex items-center gap-2.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/24 bg-black/25 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                  <PillooMark className="h-4 w-4" color="#FFFFFF" />
                </span>
                <div className="flex flex-1 items-center justify-between rounded-full border border-white/24 bg-black/25 pl-4 pr-1.5 py-1.5 text-[11.5px] font-medium text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                  <span className="flex-1 text-center">My Progress</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#070709] shadow-sm">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Caption inside Tall Bento Frame */}
            <div className="relative z-10 mt-8">
              <h3 className="text-[1.28rem] font-medium leading-[1.25] tracking-[-0.02em] text-white">
                Progress You Can See
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-white/70">
                See how your stack is working with clear insights into every
                streak, biomarker, and personal best.
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 cols) */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Top-Right Wide Card ("All Your Data, Together") */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pf-bento-card grid grid-cols-1 items-center gap-6 overflow-hidden px-7 py-7 sm:grid-cols-12 sm:py-0 sm:min-h-[304px] sm:px-8"
            >
              <div className="sm:col-span-5 sm:py-8">
                <span className="pf-icon-badge flex h-[54px] w-[54px] items-center justify-center text-white">
                  <ConnectedNodesIcon className="h-[22px] w-[22px]" />
                </span>
                <h3 className="mt-7 text-[1.35rem] font-medium leading-[1.2] tracking-[-0.022em] text-white">
                  All Your Data,
                  <br />
                  Together
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#9A9CA8]">
                  Keep your supplement logs, bloodwork PDFs, and Apple Health
                  signals connected in one calm place.
                </p>
              </div>

              {/* 3-Capsule Vertical Stack clipped cleanly under the luminous top/bottom border */}
              <div className="relative flex flex-col items-center justify-center gap-4 sm:col-span-7 sm:h-full sm:justify-between">
                {/* Top peeking blurred sapphire capsule clipped right at the top border */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex -mt-9 h-[74px] w-[72%] items-end gap-3 overflow-hidden rounded-full border border-[#5B8DEF]/30 bg-gradient-to-b from-[#173668]/70 via-[#0E203F]/85 to-[#0A1426]/95 px-5 pb-3 shadow-[inset_0_-1px_12px_rgba(95,152,255,0.28)] opacity-60"
                >
                  <span className="h-9 w-9 shrink-0 rounded-full bg-white/10 blur-[2px]" />
                  <span className="h-7 w-7 shrink-0 rounded-full bg-[#6FA1FF]/25 blur-[2px]" />
                  <span className="mb-2 h-2.5 w-24 rounded-full bg-white/15 blur-[1.5px]" />
                </div>

                {/* Center HERO Illuminated Olive-Lime Neon Capsule */}
                <motion.div
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="pf-pill-olive relative z-10 flex w-full max-w-[348px] items-center gap-4 rounded-full py-4 pl-4 pr-6"
                >
                  {/* Glossy pitch-black circular Pilloo emblem */}
                  <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#1C1F1A] via-[#0B0D0A] to-[#040504] shadow-[inset_0_1px_1px_rgba(255,255,255,0.26),0_8px_22px_rgba(0,0,0,0.62)]">
                    <PillooMark className="h-5 w-5" color="#FFFFFF" />
                  </span>

                  {/* Circular avatar inside double concentric dotted sync rings */}
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2.5 rounded-full border border-dotted border-white/25"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-6 rounded-full border border-dotted border-white/12"
                    />
                    <Image
                      src="/images/story-alex.jpg"
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      className="relative z-10 h-10 w-10 rounded-full border border-white/40 object-cover shadow-md"
                    />
                  </div>

                  <div className="relative z-10 min-w-0">
                    <p className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-white">
                      Apple Health &amp; Watch
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/80">
                      <RefreshCw className="h-3 w-3 motion-safe:animate-spin [animation-duration:4s]" />
                      Syncing…
                    </p>
                  </div>
                </motion.div>

                {/* Bottom peeking crimson-amber capsule clipped right at bottom border + overlaid frosted glass "All Integrations" pill */}
                <div className="relative flex w-full justify-center sm:-mb-7">
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex h-[74px] w-[72%] items-start gap-3 overflow-hidden rounded-full border border-[#E07A55]/30 bg-gradient-to-r from-[#50241A]/85 via-[#3B131C]/90 to-[#290B16]/92 px-5 pt-3 shadow-[inset_0_1px_12px_rgba(245,140,95,0.28)] opacity-85"
                  >
                    <span className="h-9 w-9 shrink-0 rounded-full bg-black/50 blur-[2px]" />
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#FF8A4C]/55 blur-[3px]" />
                  </div>
                  <div className="sm:absolute sm:-top-1 sm:left-1/2 sm:-translate-x-1/2 flex items-center justify-between gap-4 rounded-full border border-white/24 bg-[#3D261C]/88 pl-5 pr-1.5 py-1.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,235,215,0.34),0_12px_28px_rgba(0,0,0,0.65)]">
                    <span className="whitespace-nowrap text-[11.5px] font-medium text-white/92">
                      All Integrations
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#070709] shadow-sm">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bottom-Right Two Equal Square Cards */}
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pf-bento-card flex flex-col justify-between p-7 sm:p-8"
              >
                <span className="pf-icon-badge flex h-[54px] w-[54px] items-center justify-center text-white">
                  <ChecklistBoxIcon className="h-[22px] w-[22px]" />
                </span>
                <div className="mt-9">
                  <h3 className="text-[1.28rem] font-medium leading-[1.22] tracking-[-0.022em] text-white">
                    Safety That Keeps You
                    <br />
                    Covered
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#9A9CA8]">
                    Automatic Rx interaction alerts, NIH nutrient upper-limit
                    radar, and smart refill warnings before bottles run out.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pf-bento-card flex flex-col justify-between p-7 sm:p-8"
              >
                <span className="pf-icon-badge flex h-[54px] w-[54px] items-center justify-center text-white">
                  <CalendarInspectIcon className="h-[22px] w-[22px]" />
                </span>
                <div className="mt-9">
                  <h3 className="text-[1.28rem] font-medium leading-[1.22] tracking-[-0.022em] text-white">
                    Timing That
                    <br />
                    Gets You
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#9A9CA8]">
                    Schedules tailored to absorption science, meal anchors, and
                    14-day N-of-1 trials. No more guessing what works.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Clean 3-Column Metrics Strip */}
        <div className="mt-24 grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {KPI_STRIP.map((item) => (
            <div
              key={item.eyebrow}
              className="py-6 sm:px-8 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/45">
                {item.eyebrow}
              </p>
              <div className="mt-4 flex items-center gap-2 text-3xl sm:text-[2.25rem] font-normal tracking-[-0.03em] text-white">
                <span>{item.value}</span>
                {item.star && (
                  <Star className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
                )}
              </div>
              <p className="mt-2.5 max-w-[260px] text-[12px] leading-relaxed text-[#9A9CA8]">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
