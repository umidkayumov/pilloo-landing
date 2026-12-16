"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { EyebrowPill, PillooBrand } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const STORIES = [
  {
    id: "alex",
    firstName: "Alex",
    fullName: "Alex Morgan",
    role: "Marathon runner",
    quote: "28-day streak · Magnesium + HRV sync",
    image: "/images/story-alex.jpg",
    pillGradient:
      "linear-gradient(90deg, #094D82 0%, #1482CA 100%)",
    peekGradient:
      "linear-gradient(180deg, #062842 0%, #0E6295 100%)",
    ringColor: "#1482CA",
  },
  {
    id: "maya",
    firstName: "Sarah",
    fullName: "Sarah Brooks",
    role: "Longevity researcher",
    quote: "Lab PDF OCR · Vitamin D +14 ng/mL",
    image: "/images/story-maya.jpg",
    pillGradient:
      "linear-gradient(90deg, #165928 0%, #3E8E36 100%)",
    peekGradient:
      "linear-gradient(180deg, #0A3818 0%, #56732C 100%)",
    ringColor: "#3E8E36",
  },
  {
    id: "marcus",
    firstName: "Marcus",
    fullName: "Marcus Vance",
    role: "Endurance triathlete",
    quote: "1-tap Apple Watch & jet-lag shift",
    image: "/images/story-marcus.jpg",
    pillGradient:
      "linear-gradient(90deg, #8A161F 0%, #D43430 100%)",
    peekGradient:
      "linear-gradient(180deg, #6E1418 0%, #C73A26 100%)",
    ringColor: "#D43430",
  },
];

export function StoriesCarouselSection() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || prefersReduced) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % STORIES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isPlaying, prefersReduced]);

  const prevIdx = (index - 1 + STORIES.length) % STORIES.length;
  const nextIdx = (index + 1) % STORIES.length;
  const current = STORIES[index];
  const prevStory = STORIES[prevIdx];
  const nextStory = STORIES[nextIdx];

  return (
    <section
      id="stories"
      className="relative overflow-hidden bg-[#050506] py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        {/* Centered Header (exact match to Paceform Image 6) */}
        <div className="mx-auto max-w-2xl text-center px-2">
          <RevealBlock preset="eyebrow">
            <EyebrowPill label="User Stories" />
          </RevealBlock>
          <BlurRevealText
            as="h2"
            lines={["Every stack has a story."]}
            className="mt-5 text-3xl sm:text-[2.9rem] font-normal tracking-[-0.035em] text-white"
          />
          <RevealBlock preset="intro" delay={0.12}>
            <p className="mt-3.5 text-[13.5px] sm:text-sm text-[#8B8D98]">
              From deeper sleep to dialed-in lab markers, discover what keeps
              people moving forward.
            </p>
          </RevealBlock>
        </div>

        {/* Exact 3-Card Showcase with Left Green & Right Red Peeking Cards (Image 6!) */}
        <div className="mt-14 flex items-center justify-center gap-6">
          {/* Left Peeking Card */}
          <button
            type="button"
            onClick={() => setIndex(prevIdx)}
            aria-label={`View story from ${prevStory.fullName}`}
            style={{ background: prevStory.peekGradient }}
            className="hidden lg:flex relative h-[410px] w-48 shrink-0 items-center justify-end overflow-hidden rounded-[30px] border border-white/10 pr-6 text-right opacity-80 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #050506 0%, rgba(5,5,6,0.45) 45%, transparent 100%)",
              }}
            />
            <div className="relative z-10">
              <p className="text-sm font-medium text-white/75">
                {prevStory.fullName}
              </p>
              <p className="text-[11px] text-white/45">{prevStory.role}</p>
            </div>
          </button>

          {/* Center Hero Studio Portrait Card (exact Image 6 minimalism!) */}
          <div className="relative w-full max-w-[780px] overflow-hidden rounded-[32px] border border-white/15 bg-[#07263D] shadow-[0_32px_90px_-22px_rgba(0,0,0,0.9)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={
                  prefersReduced ? false : { opacity: 0, scale: 0.985 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[16/10] w-full"
              >
                <Image
                  src={current.image}
                  alt={current.fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 780px"
                  className="object-cover object-center"
                />

                {/* Subtle edge vignette keeping portrait razor-clean */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(85% 90% at 50% 45%, transparent 48%, rgba(5,5,6,0.48) 100%)",
                  }}
                />

                {/* Exact Paceform Crosshair Lines (Image 6!) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-[53%] h-px bg-white/15 hidden sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-8 left-[66%] w-px bg-white/15 hidden sm:block"
                />

                {/* Left midline brand + Right midline name/role (exact Image 6 positioning!) */}
                <div className="absolute inset-0 flex items-end sm:items-center justify-between p-6 sm:px-10">
                  <div className="sm:translate-y-4">
                    <PillooBrand size="md" />
                  </div>

                  <div className="text-right sm:text-left sm:w-[30%] sm:pl-4 sm:translate-y-7">
                    <p className="text-sm sm:text-[15px] font-medium text-white">
                      {current.fullName}
                    </p>
                    <p className="text-[11px] sm:text-xs text-white/65">
                      {current.role}
                    </p>
                    <p className="mt-1 hidden sm:block text-[10.5px] text-white/50">
                      {current.quote}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Peeking Card */}
          <button
            type="button"
            onClick={() => setIndex(nextIdx)}
            aria-label={`View story from ${nextStory.fullName}`}
            style={{ background: nextStory.peekGradient }}
            className="hidden lg:flex relative h-[410px] w-48 shrink-0 items-center justify-start overflow-hidden rounded-[30px] border border-white/10 pl-6 text-left opacity-80 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(270deg, #050506 0%, rgba(5,5,6,0.45) 45%, transparent 100%)",
              }}
            />
            <div className="relative z-10">
              <PillooBrand size="sm" />
            </div>
          </button>
        </div>

        {/* Exact Image 6 Bottom Pill Switcher (< | avatar | [▶ Name] | avatar | >) */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIndex(prevIdx)}
            aria-label="Previous user story"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition-colors hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {STORIES.map((story, idx) => {
              const active = idx === index;
              return active ? (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={
                    isPlaying
                      ? "Pause story rotation"
                      : "Play story rotation"
                  }
                  style={{ background: story.pillGradient }}
                  className="inline-flex items-center gap-3 rounded-full border border-white/25 pl-1.5 pr-5 py-1 text-xs font-medium text-white shadow-[0_10px_28px_-6px_rgba(20,130,202,0.55)] cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#07080A] text-white">
                    {isPlaying ? (
                      <Pause className="h-3 w-3" />
                    ) : (
                      <Play className="h-3 w-3 ml-0.5 fill-white" />
                    )}
                  </span>
                  <span>{story.firstName}</span>
                </button>
              ) : (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View ${story.fullName}'s story`}
                  style={{ borderColor: story.ringColor }}
                  className="h-9 w-9 overflow-hidden rounded-full border-2 opacity-85 transition-transform hover:scale-105 hover:opacity-100 cursor-pointer"
                >
                  <Image
                    src={story.image}
                    alt=""
                    width={36}
                    height={36}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIndex(nextIdx)}
            aria-label="Next user story"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition-colors hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
