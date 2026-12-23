"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { CrimsonArrowCTA, EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const FREE_FEATURES = [
  "Up to 5 active supplements with custom schedules & cycling",
  "Unlimited free NIH DSLD UPC/EAN barcode lookups (0 AI quota used)",
  "3 AI Supplement Facts photo scans per 30 days",
  "5 cloud Pilloo AI supplement questions per week",
  "Dynamic Island Live Activities, Home/Lock Screen & StandBy widgets",
  "Native Apple Watch companion app, Siri Shortcuts & NFC stickers",
  "Wake-Anchored schedule shifting & Sick-Day / Fasting Streak Shield",
  "Full JSON & CSV data export anytime",
];

const PRO_FEATURES = [
  "Unlimited active supplements, AI bottle scans & cloud Pilloo AI chat",
  "Private Offline AI Mode (on-device Gemma 4 — zero cloud sharing)",
  "Rx Medication Interaction Checker across 13 clinical classes",
  "Daily Nutrient Upper-Limit Radar across 20 NIH ceilings",
  "Smart Timing Optimizer, Coffee Buffer, Meal Windows & Jet-Lag Trip Packer",
  "AI Lab Report PDF Scanner & 14-marker Bloodwork Checkpoints timeline",
  "14- & 30-day N-of-1 Self-Experiments with read-only Apple Health Sleep & HRV",
  "1-page Doctor & Pharmacy Summary PDF, Stack Cost/Waste & Caregiver Circle",
];

export function PricingSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="pricing"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <RevealBlock preset="eyebrow">
            <EyebrowPill label="Pricing" />
          </RevealBlock>
          <BlurRevealText
            as="h2"
            lines={["Start free. Upgrade only", "if you want the full lab."]}
            className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.09] tracking-[-0.035em] text-white"
          />
          <RevealBlock preset="intro" delay={0.12}>
            <p className="mt-4 text-[13.5px] sm:text-sm text-[#9A9CA8]">
              Core daily tracking, Apple Watch, Dynamic Island, and NIH barcode
              scanning are free forever — no surprise paywall on day one.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Free Tier */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pf-bento-card flex flex-col justify-between p-7 sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                  Pilloo Free
                </p>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-white/70">
                  No card required
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-normal tracking-[-0.03em] text-white sm:text-5xl">
                  $0
                </span>
                <span className="text-sm text-[#8B8D98]">forever</span>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-[#9A9CA8]">
                Everything needed to build and keep a clean daily routine across
                iPhone and Apple Watch.
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                {FREE_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[13px] leading-relaxed text-white/80"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80">
                      <Check className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <a
                href="#waitlist"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/18 bg-white/[0.05] px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-white/12"
              >
                Join Free Early Access Waitlist
              </a>
            </div>
          </motion.div>

          {/* Pilloo Pro Tier */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="pf-neon-panel-crimson flex flex-col justify-between rounded-[36px] p-7 sm:rounded-[48px] sm:p-9"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/90">
                  Pilloo Pro
                </p>
                <span className="rounded-full bg-[#D6FF80] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#050506]">
                  Save 51% · 7-day free trial
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-4xl font-normal tracking-[-0.03em] text-white sm:text-5xl">
                  $69.99
                </span>
                <span className="text-sm text-white/75">
                  / year ($5.83/mo)
                </span>
              </div>
              <p className="mt-2 font-mono text-[11.5px] text-white/65">
                Or $11.99 / month · Billed via Apple App Store · Cancel anytime
              </p>

              <p className="mt-3 text-[13px] leading-relaxed text-white/80">
                Full Rx interaction screening, NIH upper-limit radar, lab PDF
                tracking, N-of-1 trials, and private on-device Gemma 4 AI.
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/[0.12] pt-6">
                {PRO_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[13px] leading-relaxed text-white/90"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D6FF80]/18 text-[#D6FF80]">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.12] pt-6">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CrimsonArrowCTA label="Join Waitlist" href="#waitlist" />
                <span className="text-[11.5px] text-white/60">
                  7-day trial starts only after iOS install
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
