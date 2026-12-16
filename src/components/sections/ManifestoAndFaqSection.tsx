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

const MANIFESTO_WORDS = ["Scan.", "Time.", "Track.", "Recover.", "Improve."];

const FAQS = [
  {
    q: "What is Pilloo, and how does it work?",
    a: "Pilloo brings your daily supplements, bloodwork PDFs, and Apple Health recovery signals together in one place. It helps you time absorption intelligently, avoid prescription conflicts, and build a stack you actually stick to.",
    defaultOpen: true,
  },
  {
    q: "How does Pilloo AI personalize my supplement routine?",
    a: "Scan any bottle or blood panel with your camera and Pilloo identifies active ingredients, checks NIH upper limits, flags nutrient competition (like Iron vs. Calcium), and helps you run 14-day N-of-1 trials against your real sleep and HRV.",
  },
  {
    q: "Can I connect my Apple Watch, Dynamic Island, and Apple Health?",
    a: "Yes. Pilloo ships with a native Apple Watch companion app, interactive Lock Screen & Home Screen widgets, Dynamic Island Live Activities, Siri Shortcuts, NFC bottle sticker logging, and seamless Apple Health sync.",
  },
  {
    q: "How does Pilloo track whether a supplement actually works?",
    a: "Pair 10-second daily energy and sleep check-ins with Apple Health HRV and bloodwork checkpoints. Pilloo compares your on-stack days against baseline so you keep what works and drop what doesn’t.",
  },
  {
    q: "Can I use Pilloo for family stacks, travel, or cycling protocols?",
    a: "Yes — switch between care profiles in one tap, schedule cycling protocols (like 5 days on / 2 days off), pause guilt-free with Streak Shield, and auto-shift doses across time zones when you travel.",
  },
];

export function ManifestoAndFaqSection() {
  const [activeWord, setActiveWord] = useState(2); // "Track." illuminated like Image 1
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Full-Bleed Sunset Motion-Blur Kinetic Manifesto Band (matches Paceform Image 1!) */}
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

            {/* Stacked 5-Word Kinetic Column (Scan. / Time. / Track. / Recover. / Improve.) */}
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

      {/* Accessible Smooth Accordion FAQ Section (exact match to Paceform Image 3!) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative bg-[#050506] py-24 sm:py-32 text-white"
      >
        <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Heading + Bottom-Pinned Contact CTA (exact Image 3 layout!) */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <RevealBlock preset="eyebrow">
                  <EyebrowPill label="FAQs" />
                </RevealBlock>
                <BlurRevealText
                  as="h2"
                  id="faq-heading"
                  lines={["Got questions?", "We’ve got answers."]}
                  className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.035em] text-white"
                />
                <RevealBlock preset="intro" delay={0.12}>
                  <p className="mt-4 max-w-[320px] text-[13px] leading-relaxed text-[#8B8D98]">
                    Everything you need to know about Pilloo and how it helps
                    you get more out of your daily stack.
                  </p>
                </RevealBlock>
              </div>

              <div className="mt-12 lg:mt-24">
                <p className="text-[12px] leading-relaxed text-[#8B8D98]">
                  Didn&apos;t find your answer?
                  <br />
                  Contact us for more information.
                </p>
                <div className="mt-4">
                  <CrimsonArrowCTA label="Contact Us" href="#footer-cta" />
                </div>
              </div>
            </div>

            {/* Right Native <details> Accordion with Bottom Fade Mask (exact Image 3!) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pf-faq relative lg:col-span-7"
            >
              {FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  open={item.defaultOpen}
                  className={`group py-6 first:pt-2 transition-opacity ${
                    idx === FAQS.length - 1 ? "opacity-55 hover:opacity-100 open:opacity-100" : ""
                  }`}
                >
                  <summary className="flex items-center justify-between gap-6 text-left text-base sm:text-[17px] font-normal tracking-[-0.015em] text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED1F43]">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] transition-colors group-hover:border-white/30"
                    >
                      <span className="h-[1.2px] w-3 bg-white/75" />
                      <span className="faq-plus-v absolute h-3 w-[1.2px] bg-white/75 transition-all duration-200" />
                    </span>
                  </summary>
                  <p className="pt-3.5 pr-12 text-[13px] leading-[1.65] text-[#8B8D98]">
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
