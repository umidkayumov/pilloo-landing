"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  CrimsonArrowCTA,
  EyebrowPill,
  PillooBrand,
} from "@/components/PillooUI";
import {
  BlurRevealText,
  PICO_TEXT_SPRING,
  PICO_VIEWPORT,
  RevealBlock,
} from "@/components/TextReveal";

const MANIFESTO_WORDS = ["Scan.", "Check.", "Time.", "Log.", "Verify."];

const FAQS = [
  {
    q: "What makes Pilloo different from Apple Medications or a basic reminder app?",
    a: "Basic reminders only tell you to take a pill at a fixed clock time. Pilloo reads actual active ingredients from NIH DSLD barcodes or bottle photos, totals overlapping nutrients across bottles against 20 NIH upper limits, screens 13 prescription interaction classes, adapts timing around coffee, meals, and your real Apple Health wake time, and tracks 14-day N-of-1 trials against Sleep and HRV.",
    defaultOpen: true,
  },
  {
    q: "What’s included for free vs. what requires Pilloo Pro?",
    a: "Pilloo Free includes up to 5 active supplements, unlimited free NIH DSLD barcode lookups, 3 AI photo label scans per 30 days, 5 cloud AI questions per week, Dynamic Island, Home/Lock Screen widgets, Apple Watch, Siri Shortcuts, NFC sticker logging, Wake-Anchored shifting, Streak Shield pauses, and JSON/CSV exports. Pilloo Pro ($69.99/year with a 7-day free trial, or $11.99/month) unlocks unlimited supplements/scans/chat, Private Offline AI (Gemma 4), Rx interaction screening, NIH upper-limit radar, lab PDF scanning, N-of-1 HealthKit trials, Doctor PDFs, Cost/Waste tracking, and Caregiver Circle.",
  },
  {
    q: "How is my prescription and bloodwork data kept private?",
    a: "Account data is protected with row-level access controls and iOS Keychain session storage. Apple Health sync is optional and strictly read-only (Sleep & HRV only) and never sold or shared with advertisers. On Pilloo Pro, you can switch on Private Offline Mode to run the 42-topic NIH local engine and optional Gemma 4 weights directly on your iPhone with zero cloud LLM calls.",
  },
  {
    q: "Where do the Rx interaction warnings and upper limits come from — is this medical advice?",
    a: "Pilloo’s barcode registry uses the NIH Dietary Supplement Label Database (DSLD), and its nutrient upper limits and 13 prescription–supplement screening classes cite NIH Office of Dietary Supplements (ODS) fact sheets with clickable source links in-app. Pilloo is strictly an educational screening and organization tool — not medical advice. Always confirm interactions and dose changes with your pharmacist or doctor.",
  },
  {
    q: "Which devices are supported? Is Android planned, and does it work offline?",
    a: "Pilloo launches first as a native SwiftUI app for iPhone (iOS 17+) and Apple Watch (watchOS). Dose logging, Take/Undo, cached routines, and Private Offline AI work offline and sync automatically when reconnected. If you want Android, select 'Android updates' in the waitlist below so we can prioritize it and notify you.",
  },
  {
    q: "Can I export my data or cancel Pro anytime?",
    a: "Yes. Subscriptions are billed through your Apple Account and can be cancelled anytime in iOS Settings (at least 24 hours before renewal). Whether you are on Free or Pro, you can export your full history as JSON or CSV, or permanently delete your account from Settings in one tap.",
  },
];

export function ManifestoAndFaqSection() {
  const [activeWord, setActiveWord] = useState(2);
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Full-Bleed Sunset Motion-Blur Kinetic Manifesto Band */}
      <section className="relative overflow-hidden bg-[#050506]">
        <div className="relative min-h-[420px] sm:min-h-[500px] flex items-center">
          <Image
            src="/images/manifesto-motion.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="pointer-events-none object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,140,120,0.08) 0%, rgba(16,8,14,0.22) 55%, #050506 100%)",
            }}
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <PillooBrand size="lg" />
            </div>

            <motion.div
              initial={prefersReduced ? false : "hidden"}
              whileInView="visible"
              viewport={PICO_VIEWPORT}
              className="lg:col-span-6 flex flex-col items-start lg:pl-16"
            >
              {MANIFESTO_WORDS.map((word, idx) => {
                const isLit = idx === activeWord;
                return (
                  <motion.div
                    key={word}
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: {
                              opacity: 0,
                              y: 20,
                              filter: "blur(8px)",
                            },
                            visible: {
                              opacity: 1,
                              y: 0,
                              filter: "blur(0px)",
                              transition: {
                                ...PICO_TEXT_SPRING,
                                delay: idx * 0.06,
                              },
                            },
                          }
                    }
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveWord(idx)}
                      onFocus={() => setActiveWord(idx)}
                      onClick={() => setActiveWord(idx)}
                      className={`text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.08] tracking-[-0.035em] transition-all duration-300 cursor-pointer ${
                        isLit
                          ? "text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.45)]"
                          : "text-white/32 hover:text-white/70"
                      }`}
                    >
                      {word}
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Accessible Smooth Accordion FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative bg-[#050506] py-24 sm:py-32 text-white"
      >
        <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <RevealBlock preset="eyebrow">
                  <EyebrowPill label="FAQs" />
                </RevealBlock>
                <BlurRevealText
                  as="h2"
                  id="faq-heading"
                  lines={["Straight answers", "before you join."]}
                  className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.035em] text-white"
                />
                <RevealBlock preset="intro" delay={0.12}>
                  <p className="mt-4 max-w-[340px] text-[13.5px] leading-relaxed text-[#8B8D98]">
                    Pricing, privacy, clinical sources, and platform support —
                    everything you need to know about Pilloo.
                  </p>
                </RevealBlock>
              </div>

              <div className="mt-12 lg:mt-20">
                <p className="text-[12.5px] leading-relaxed text-[#8B8D98]">
                  Have a question about your stack, beta access, or privacy?
                  <br />
                  Email us directly at{" "}
                  <a
                    href="mailto:support@pilloo.app"
                    className="text-white/90 underline underline-offset-4 hover:text-white"
                  >
                    support@pilloo.app
                  </a>
                  .
                </p>
                <div className="mt-4">
                  <CrimsonArrowCTA
                    label="Email Support"
                    href="mailto:support@pilloo.app"
                  />
                </div>
              </div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pf-faq relative lg:col-span-7"
            >
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  open={item.defaultOpen}
                  className="group py-6 first:pt-2"
                >
                  <summary className="flex items-center justify-between gap-6 text-left text-base sm:text-[17px] font-normal tracking-[-0.015em] text-white/92 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED1F43]">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] transition-colors group-hover:border-white/30"
                    >
                      <span className="h-[1.2px] w-3 bg-white/75" />
                      <span className="faq-plus-v absolute h-3 w-[1.2px] bg-white/75 transition-all duration-200" />
                    </span>
                  </summary>
                  <p className="pt-3.5 pr-12 text-[13.5px] leading-[1.68] text-[#9A9CA8]">
                    {item.a}
                  </p>
                </details>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
