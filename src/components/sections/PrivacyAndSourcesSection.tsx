"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Download,
  HeartHandshake,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const PRIVACY_PILLARS = [
  {
    icon: Cpu,
    title: "Private Offline Mode (Gemma 4)",
    body: "Prefer zero cloud AI on your health stack? Enable Private Offline Mode to run Pilloo’s 42-topic NIH local engine and optional on-device Gemma 4 weights directly on your iPhone.",
  },
  {
    icon: HeartHandshake,
    title: "Read-Only Apple Health",
    body: "HealthKit access is strictly optional and read-only for Sleep Analysis and SDNN HRV. Your health signals are never sold, shared with advertisers, or used for ad targeting.",
  },
  {
    icon: Lock,
    title: "Redacted Stack Sharing",
    body: "Public stack links (pilloo.app/s/…) automatically strip personal notes, bottle prices, prescription medications, and lab PDFs. Revoke any shared link or caregiver invite in one tap.",
  },
  {
    icon: Download,
    title: "Export & Delete Anytime",
    body: "Your routine belongs to you. Export your full backup as JSON, spreadsheets as CSV, or a 1-page Doctor & Pharmacy PDF — or permanently delete your account from Settings.",
  },
];

export function PrivacyAndSourcesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="privacy"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="max-w-2xl">
          <RevealBlock preset="eyebrow">
            <EyebrowPill label="Privacy & Clinical Sources" />
          </RevealBlock>
          <BlurRevealText
            as="h2"
            lines={["Built for prescriptions and", "bloodwork — without surveillance."]}
            className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.09] tracking-[-0.035em] text-white"
          />
          <RevealBlock preset="intro" delay={0.12}>
            <p className="mt-4 text-[13.5px] sm:text-sm leading-relaxed text-[#9A9CA8]">
              Putting medications and lab results into an app requires clear
              boundaries. Here is exactly how Pilloo handles your data and where
              its reference rules come from.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PRIVACY_PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pf-bento-card p-6 sm:p-7"
              >
                <span className="pf-icon-badge flex h-12 w-12 items-center justify-center text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[17px] font-medium tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#9A9CA8]">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Scientific Sources & Educational Disclaimer Callout */}
        <div className="mt-6 rounded-[28px] border border-white/12 bg-[#09090C] p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4 max-w-3xl">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#ED1F43]/35 bg-[#ED1F43]/12 text-[#FF6B81]">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Evidence Base &amp; Medical Disclaimer
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/82">
                  Barcode ingredient lookups use the{" "}
                  <strong className="font-medium text-white">
                    NIH Dietary Supplement Label Database (DSLD)
                  </strong>
                  . Nutrient upper limits, mineral spacing tips, and
                  prescription interaction cautions cite{" "}
                  <strong className="font-medium text-white">
                    NIH Office of Dietary Supplements (ODS)
                  </strong>{" "}
                  fact sheets.
                </p>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#8B8D98]">
                  Pilloo is an educational routine organizer and reference
                  screening tool — not medical advice, diagnosis, or treatment.
                  Always review scanned labels, doses, and prescription
                  interactions with your physician or pharmacist.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 lg:pt-1">
              <Link
                href="/privacy"
                className="rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/28 hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/28 hover:text-white"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
