"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";
import { JOURNAL_ARTICLES } from "@/lib/journal";

const CATEGORIES = ["All", "Absorption", "N-of-1 Trials", "Biomarkers"] as const;

export function PostsSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const prefersReduced = useReducedMotion();

  const visiblePosts =
    filter === "All"
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((p) => p.category === filter);

  return (
    <section
      id="journal"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <RevealBlock preset="eyebrow">
              <EyebrowPill label="Evidence Playbooks" />
            </RevealBlock>
            <BlurRevealText
              as="h2"
              lines={["Supplement science,", "cited to the source."]}
              className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.08] tracking-[-0.035em] text-white"
            />
            <RevealBlock preset="intro" delay={0.1}>
              <p className="mt-3.5 text-[13.5px] sm:text-sm text-[#8B8D98]">
                Practical guides on mineral spacing, 14-day self-experiments,
                and bloodwork retesting — each citing primary NIH Office of
                Dietary Supplements fact sheets.
              </p>
            </RevealBlock>
          </div>

          <div
            role="group"
            aria-label="Filter playbooks"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "border-white/25 bg-white text-[#050506]"
                      : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visiblePosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#09090B] transition-colors hover:border-white/22"
            >
              <Link
                href={`/journal/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E12] block"
              >
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,5,6,0.06) 0%, rgba(5,5,6,0.65) 100%)",
                  }}
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: post.accent }}
                  />
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-white/45">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[17px] font-medium leading-snug tracking-[-0.02em] text-white">
                    <Link
                      href={`/journal/${post.slug}`}
                      className="transition-colors hover:text-white/90"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#8B8D98]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-white/45">
                    <BookOpen className="h-3 w-3" />
                    {post.sources.length} NIH citations
                  </span>
                  <Link
                    href={`/journal/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-medium text-white/85 transition-colors hover:text-white"
                  >
                    <span>Read playbook</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
