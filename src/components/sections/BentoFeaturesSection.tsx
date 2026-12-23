"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Coffee, ShieldCheck, Sunrise, Users } from "lucide-react";
import { DotMatrix, EyebrowPill, PillooMark } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const NEEDLE_BARS = [
  62, 74, 88, 92, 85, 100, 96, 78, 84, 92, 100, 94, 88, 96, 100, 90, 95, 100,
  92, 88, 96, 100, 94, 90, 96, 100, 92, 95, 100, 94, 96, 100,
];

const PRODUCT_PROOF_STRIP = [
  {
    eyebrow: "NIH DSLD BARCODES",
    value: "Free",
    copy: "Instant UPC/EAN barcode lookups straight from the NIH Dietary Supplement Label Database — zero AI scan quota used.",
  },
  {
    eyebrow: "SAFETY ENGINE",
    value: "13 + 20",
    copy: "Screens 13 clinical Rx–supplement interaction classes and totals 20 overlapping nutrients against NIH adult upper limits.",
  },
  {
    eyebrow: "LAB BIOMARKERS",
    value: "14",
    copy: "Bloodwork markers parsed from Quest, LabCorp, or clinic PDFs — including Vitamin D, Ferritin, B12, ApoB, and hs-CRP.",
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

export function BentoFeaturesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-pilloo"
      className="relative bg-[#050506] py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <RevealBlock preset="eyebrow">
            <EyebrowPill label="Why Pilloo" />
          </RevealBlock>
          <BlurRevealText
            as="h2"
            lines={["More than a reminder alarm", "for your pill cabinet."]}
            className="mt-5 text-3xl sm:text-[2.95rem] font-normal leading-[1.09] tracking-[-0.035em] text-white"
          />
          <RevealBlock preset="intro" delay={0.14}>
            <p className="mt-4 text-[13.5px] sm:text-sm text-[#9A9CA8]">
              Most reminder apps just buzz at 8:00 AM. Pilloo knows what is
              inside every bottle, what conflicts with coffee or prescriptions,
              and when your real morning actually starts.
            </p>
          </RevealBlock>
        </div>

        {/* 2-Column Asymmetric Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* LEFT TALL VISUAL CARD (5 cols) */}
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

            {/* Floating Berry-Crimson Adherence Card (adherence %, not pills/day) */}
            <div className="pf-card-berry relative z-10 mx-auto mt-2 w-full max-w-[304px] rounded-[42px] p-5 sm:p-6 text-white">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/55 bg-white/[0.06] shadow-[0_0_16px_-2px_rgba(255,255,255,0.34),inset_0_1px_1px_rgba(255,255,255,0.45)]">
                  <ProgressBarsIcon className="h-5 w-5 text-white" />
                </span>
                <span className="text-[13.5px] font-medium tracking-[-0.01em] text-white/95">
                  Weekly Adherence
                </span>
              </div>

              <div className="mt-6">
                <p className="text-[10.5px] text-white/75">
                  Scheduled doses logged on time
                </p>
                <div className="mt-2">
                  <DotMatrix value="94%" height={34} color="#FFFFFF" />
                </div>
                <p className="mt-2.5 text-[11px] text-white/82">
                  30 of 32 doses · Streak Shield ready
                </p>
              </div>

              <div
                className="mt-6 flex h-12 items-end justify-between border-b border-dotted border-white/28 pb-1"
                aria-hidden="true"
              >
                {NEEDLE_BARS.map((h, i) => {
                  const edgeFade =
                    i < 4 || i > NEEDLE_BARS.length - 5
                      ? "bg-white/40"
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
              <div className="mt-1.5 flex justify-between text-[9px] text-white/60">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>

              {/* Real clickable link to live interactive shared stack */}
              <div className="mt-5 flex items-center gap-2.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/24 bg-black/25 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                  <PillooMark className="h-4 w-4" color="#FFFFFF" />
                </span>
                <Link
                  href="/s/foundational-daily"
                  className="group/pill flex flex-1 items-center justify-between rounded-full border border-white/24 bg-black/30 pl-4 pr-1.5 py-1.5 text-[11.5px] font-medium text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition-colors hover:bg-black/45"
                >
                  <span className="flex-1 text-center">Live Sample Stack</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#070709] shadow-sm transition-transform group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <h3 className="text-[1.28rem] font-medium leading-[1.25] tracking-[-0.02em] text-white">
                Consistency Without Streak Guilt
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-white/75">
                Visual pill shapes match what is in your hand, offline-first
                logging works on flights, and Streak Shield pauses routines for
                sick days, fasting, or pre-lab washouts.
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 cols) */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Top-Right Wide Card: Live Coffee Buffer & Wake-Anchored Schedule */}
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
              <div className="sm:col-span-6 sm:py-8">
                <span className="pf-icon-badge flex h-[54px] w-[54px] items-center justify-center text-white">
                  <Sunrise className="h-[22px] w-[22px]" />
                </span>
                <h3 className="mt-7 text-[1.35rem] font-medium leading-[1.2] tracking-[-0.022em] text-white">
                  Timing That Adapts
                  <br />
                  to Real Life
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#9A9CA8]">
                  Tap Coffee Buffer to push iron and zinc out 2 hours, open a
                  Meal Window for fat-soluble D3 and Omega-3, or let
                  Wake-Anchored scheduling shift your stack automatically when
                  you sleep in.
                </p>
              </div>

              <div className="relative flex flex-col items-center justify-center gap-4 sm:col-span-6 sm:h-full sm:justify-between">
                <div
                  aria-hidden="true"
                  className="hidden lg:flex -mt-9 h-[74px] w-[80%] items-end gap-3 overflow-hidden rounded-full border border-[#5B8DEF]/30 bg-gradient-to-b from-[#173668]/70 via-[#0E203F]/85 to-[#0A1426]/95 px-5 pb-3 shadow-[inset_0_-1px_12px_rgba(95,152,255,0.28)] opacity-60"
                >
                  <span className="h-9 w-9 shrink-0 rounded-full bg-white/10 blur-[2px]" />
                  <span className="h-7 w-7 shrink-0 rounded-full bg-[#6FA1FF]/25 blur-[2px]" />
                  <span className="mb-2 h-2.5 w-24 rounded-full bg-white/15 blur-[1.5px]" />
                </div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="pf-pill-olive relative z-10 flex w-full max-w-[330px] items-center gap-3.5 rounded-full py-3.5 pl-4 pr-5"
                >
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#1C1F1A] via-[#0B0D0A] to-[#040504] shadow-[inset_0_1px_1px_rgba(255,255,255,0.26),0_8px_22px_rgba(0,0,0,0.62)]">
                    <Coffee className="h-5 w-5 text-[#D6FF80]" />
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-white">
                      Coffee Buffer · 2h Gap
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/80">
                      Iron &amp; Zinc shifted to 10:30 AM
                    </p>
                  </div>
                </motion.div>

                <div className="relative flex w-full justify-center lg:-mb-7">
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex h-[74px] w-[80%] items-start gap-3 overflow-hidden rounded-full border border-[#E07A55]/30 bg-gradient-to-r from-[#50241A]/85 via-[#3B131C]/90 to-[#290B16]/92 px-5 pt-3 shadow-[inset_0_1px_12px_rgba(245,140,95,0.28)] opacity-85"
                  >
                    <span className="h-9 w-9 shrink-0 rounded-full bg-black/50 blur-[2px]" />
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#FF8A4C]/55 blur-[3px]" />
                  </div>
                  <a
                    href="#features"
                    className="group/btn lg:absolute lg:-top-1 lg:left-1/2 lg:-translate-x-1/2 flex items-center justify-between gap-4 rounded-full border border-white/24 bg-[#3D261C]/90 pl-5 pr-1.5 py-1.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,235,215,0.34),0_12px_28px_rgba(0,0,0,0.65)] transition-colors hover:bg-[#4d3024]"
                  >
                    <span className="whitespace-nowrap text-[11.5px] font-medium text-white/95">
                      Explore All Features
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#070709] shadow-sm transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Bottom-Right Two Equal Cards */}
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
                  <ShieldCheck className="h-[22px] w-[22px]" />
                </span>
                <div className="mt-9">
                  <h3 className="text-[1.28rem] font-medium leading-[1.22] tracking-[-0.022em] text-white">
                    Rx &amp; Upper-Limit
                    <br />
                    Safety Radar
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#9A9CA8]">
                    Flags major drug conflicts (Warfarin + K2, Levothyroxine +
                    Iron, SSRIs + 5-HTP) and catches hidden multi-bottle
                    overlaps before crossing NIH upper limits.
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
                  <Users className="h-[22px] w-[22px]" />
                </span>
                <div className="mt-9">
                  <h3 className="text-[1.28rem] font-medium leading-[1.22] tracking-[-0.022em] text-white">
                    Spend, Freshness &amp;
                    <br />
                    Caregiver Circle
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#9A9CA8]">
                    Tracks monthly stack spend, warns when opened fish oil (90d)
                    or probiotics (60d) lose potency, packs exact trip pill
                    counts, and shares daily check-ins with family via invite
                    codes.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Real, Verifiable Product Proof Strip (replaces fabricated 20K+/4.9/92% claims) */}
        <div className="mt-24 grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {PRODUCT_PROOF_STRIP.map((item) => (
            <div
              key={item.eyebrow}
              className="py-6 sm:px-8 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/45">
                {item.eyebrow}
              </p>
              <div className="mt-4 text-3xl sm:text-[2.25rem] font-normal tracking-[-0.03em] text-white">
                {item.value}
              </div>
              <p className="mt-2.5 max-w-[290px] text-[12.5px] leading-relaxed text-[#9A9CA8]">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
