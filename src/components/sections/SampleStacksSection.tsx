"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";
import {
  CURATED_SAMPLE_STACKS,
  formatClock,
} from "@/lib/sharedStack";

export function SampleStacksSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="stacks"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <RevealBlock preset="eyebrow">
              <EyebrowPill label="Sample Stacks" />
            </RevealBlock>
            <BlurRevealText
              as="h2"
              lines={["Inspect real protocols", "before you install."]}
              className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.08] tracking-[-0.035em] text-white"
            />
            <RevealBlock preset="intro" delay={0.12}>
              <p className="mt-3.5 text-[13.5px] sm:text-sm leading-relaxed text-[#8B8D98]">
                Every stack below opens as a live interactive Pilloo dossier
                with a 24-hour circadian map, absorption hints, and NIH safety
                summary — the same privacy-safe format you can share from iOS.
              </p>
            </RevealBlock>
          </div>

          <Link
            href="/s/foundational-daily"
            className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/28 hover:text-white"
          >
            <span>Open default dossier</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CURATED_SAMPLE_STACKS.map((stack, i) => (
            <motion.article
              key={stack.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pf-bento-card group flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                    {stack.goalTag}
                  </span>
                  <span className="font-mono text-[11px] text-white/45">
                    {stack.payload.items.length} daily doses
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-medium tracking-[-0.02em] text-white">
                  {stack.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#9A9CA8]">
                  {stack.summary}
                </p>

                {/* Actual scheduled doses preview */}
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4">
                  {stack.payload.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-3 text-[12.5px] leading-snug"
                    >
                      <span className="min-w-0 text-white/88">
                        {item.name}
                        {item.strength ? (
                          <span className="text-white/48">
                            {" "}
                            · {item.strength}
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-white/55">
                        {formatClock(item.timeOfDay)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#D6FF80]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>{stack.highlight}</span>
                </span>

                <Link
                  href={`/s/${stack.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 transition-colors hover:text-white"
                >
                  <span>Inspect live stack</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
