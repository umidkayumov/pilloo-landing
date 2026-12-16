"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Heart,
  Moon,
  Sparkles,
  Watch,
  Smartphone,
  FlaskConical,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  CrimsonArrowCTA,
  DotMatrix,
  EyebrowPill,
} from "@/components/PillooUI";
import {
  BlurRevealText,
  PICO_BLOCK_SPRING,
  RevealBlock,
} from "@/components/TextReveal";

const SCORE_MODES = [
  {
    title: "Daily Score",
    score: "94",
    status: "Optimal routine!",
    m1Val: "4 / 4",
    m1Lbl: "Doses",
    m2Val: "68 ms",
    m2Lbl: "HRV",
    m3Val: "7h 24m",
    m3Lbl: "Sleep",
    angle: 42,
  },
  {
    title: "Streak Score",
    score: "98",
    status: "28-day protected streak",
    m1Val: "28 d",
    m1Lbl: "Streak",
    m2Val: "2 left",
    m2Lbl: "Shields",
    m3Val: "0",
    m3Lbl: "Conflicts",
    angle: 18,
  },
  {
    title: "Lab Readiness",
    score: "88",
    status: "Vitamin D +14 ng/mL",
    m1Val: "54 ng",
    m1Lbl: "Vit D",
    m2Val: "620 pg",
    m2Lbl: "B12",
    m3Val: "100%",
    m3Lbl: "On time",
    angle: 64,
  },
];

const ECOSYSTEM_LOGOS = [
  { name: "Apple Health", icon: Heart },
  { name: "Apple Watch", icon: Watch },
  { name: "Dynamic Island", icon: Smartphone },
  { name: "NIH DSLD", icon: FlaskConical },
  { name: "Rx Shield", icon: ShieldCheck },
  { name: "Pilloo AI", icon: Sparkles },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [modeIdx, setModeIdx] = useState(0);
  const current = SCORE_MODES[modeIdx];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section id="top" ref={sectionRef} className="relative bg-[#050506]">
      {/* Full-bleed Paceform Hero matching Image 7 */}
      <div className="relative min-h-[90vh] lg:min-h-[94vh] flex flex-col justify-center overflow-hidden pt-28 pb-20 sm:pt-32">
        {/* Background Stravo Motion Hero Image with subtle parallax */}
        <motion.div
          style={prefersReduced ? undefined : { y: bgY }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Image
            src="/images/hero-stravo.webp"
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[60%_22%] sm:object-[center_20%] scale-[1.04]"
          />
          {/* Subtle top navbar readability scrim + left atmospheric contrast shade + seamless bottom pitch-black fade into #050506 */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,6,0.52) 0%, rgba(5,5,6,0.12) 22%, rgba(5,5,6,0.1) 62%, rgba(5,5,6,0.72) 88%, #050506 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(10,14,18,0.62) 0%, rgba(10,14,18,0.28) 44%, rgba(5,5,6,0.2) 100%)",
            }}
          />
        </motion.div>

        {/* Seamless bottom pitch-black fade pinned outside parallax so scaled image never peeks below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-64"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(5,5,6,0.78) 58%, #050506 94%, #050506 100%)",
          }}
        />

        {/* Subtle Architectural Vertical Guide Lines (signature Paceform detail from Image 7!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[5] w-full max-w-[1180px] -translate-x-1/2 border-x border-white/[0.08]"
        />

        {/* Hero Grid Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 pb-4">
              <RevealBlock preset="eyebrow" mode="mount" delay={0}>
                <EyebrowPill label="AI-Powered Routine" lightGlass />
              </RevealBlock>

              <BlurRevealText
                as="h1"
                mode="mount"
                stagger={0.05}
                delay={0.04}
                lines={["Make every", "dose", "count."]}
                className="mt-6 text-[clamp(3.25rem,6.5vw,5.4rem)] font-normal leading-[1.03] tracking-[-0.04em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.22)]"
              />

              {/* Hairline divider directly under headline (Image 7 signature detail) */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ ...PICO_BLOCK_SPRING, delay: 0.22 }}
                className="mt-7 h-px w-full max-w-[340px] origin-left bg-white/15"
              />

              <RevealBlock preset="intro" mode="mount" delay={0.24}>
                <p className="mt-5 max-w-[340px] text-[13.5px] leading-[1.6] text-white/78">
                  Track your supplements, understand your biomarkers, and get
                  personalized guidance to help you perform at your best.
                </p>
              </RevealBlock>

              <RevealBlock preset="cta" mode="mount" delay={0.32} className="mt-7">
                <CrimsonArrowCTA label="Start Routine" href="#how-it-works" />
              </RevealBlock>
            </div>

            {/* Right Floating Translucent Sunset-Amber Score Squircle (exact match to Image 7!) */}
            <motion.div
              style={prefersReduced ? undefined : { y: cardY }}
              initial={
                prefersReduced ? false : { opacity: 0, y: 34, scale: 0.95 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-6 flex justify-start lg:justify-end"
            >
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -4, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="pf-card-amber relative flex w-full max-w-[342px] aspect-[1.03/1] flex-col justify-between px-7 pt-6 pb-4 text-white select-none"
              >
                {/* Top row: Pulse circle | Title | Pure White Arrow button */}
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/22 bg-white/[0.03]">
                    <Activity className="h-[18px] w-[18px] text-white/90" strokeWidth={1.6} />
                  </span>

                  <AnimatePresence mode="wait">
                    <motion.span
                      key={current.title}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-[14.5px] font-normal tracking-[-0.01em] text-white/90"
                    >
                      {current.title}
                    </motion.span>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() =>
                      setModeIdx((i) => (i + 1) % SCORE_MODES.length)
                    }
                    aria-label="Switch live score metric"
                    title="Cycle Pilloo live metric"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#140B08] shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>

                {/* Center Dotted Circular Ring + Pilloo Circular Dot-Matrix Number */}
                <div className="relative mx-auto -my-1 flex h-[156px] w-[156px] flex-col items-center justify-center">
                  <svg
                    viewBox="0 0 160 160"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <circle
                      cx="80"
                      cy="80"
                      r="74"
                      fill="none"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                      strokeDasharray="1.4 3.4"
                    />
                    {/* Glowing chartreuse-gold indicator bead on dotted ring */}
                    <motion.g
                      animate={{ rotate: current.angle }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 24,
                      }}
                      style={{ transformOrigin: "80px 80px" }}
                    >
                      <circle
                        cx="80"
                        cy="6"
                        r="3"
                        fill="#DFEE65"
                        style={{
                          filter: "drop-shadow(0 0 6px rgba(223,238,101,0.95))",
                        }}
                      />
                    </motion.g>
                  </svg>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.score}
                      initial={
                        prefersReduced ? false : { opacity: 0, scale: 0.92 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReduced ? undefined : { opacity: 0, scale: 0.92 }
                      }
                      transition={{ duration: 0.26 }}
                      className="flex flex-col items-center"
                    >
                      <DotMatrix
                        value={current.score}
                        height={40}
                        color="#FFFFFF"
                        glowColor="rgba(255,235,205,0.45)"
                      />
                      <span className="mt-2.5 text-[12px] text-white/62">
                        {current.status}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom 3 Mini Telemetry Metrics + Delicate 2-Row Micro Dot Matrix */}
                <div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-[14px] font-normal tracking-[-0.01em] text-white/95">
                        {current.m1Val}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-[10.5px] text-white/60">
                        <Zap className="h-3 w-3 fill-[#DDF06A] text-[#DDF06A]" />
                        {current.m1Lbl}
                      </p>
                    </div>
                    <div>
                      <p className="text-[14px] font-normal tracking-[-0.01em] text-white/95">
                        {current.m2Val}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-[10.5px] text-white/60">
                        <Activity className="h-3 w-3 text-[#DDF06A]" />
                        {current.m2Lbl}
                      </p>
                    </div>
                    <div>
                      <p className="text-[14px] font-normal tracking-[-0.01em] text-white/95">
                        {current.m3Val}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-[10.5px] text-white/60">
                        <Moon className="h-3 w-3 fill-[#DDF06A] text-[#DDF06A]" />
                        {current.m3Lbl}
                      </p>
                    </div>
                  </div>

                  {/* Delicate bottom 2-row micro dot-matrix rail matching reference */}
                  <div
                    aria-hidden="true"
                    className="mt-3 flex flex-col items-center gap-[3px] px-4 opacity-25"
                  >
                    <div className="flex w-full items-center justify-between">
                      {Array.from({ length: 19 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-[2.5px] w-[2.5px] rounded-full bg-white ${
                            i % 3 === 1 ? "opacity-90" : "opacity-35"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex w-[92%] items-center justify-between">
                      {Array.from({ length: 17 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-[2.5px] w-[2.5px] rounded-full bg-white ${
                            i % 2 === 0 ? "opacity-80" : "opacity-40"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Monochrome Partner / Ecosystem Bar on pure #050506 (matches Image 7 bottom) */}
      <div className="relative z-10 border-t border-white/[0.06] bg-[#050506]">
        <div className="mx-auto max-w-[1180px] px-6 py-8 sm:px-8">
          <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {ECOSYSTEM_LOGOS.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center justify-center gap-2 text-white/75 transition-opacity hover:opacity-100 opacity-80"
              >
                <Icon className="h-4 w-4 text-white" />
                <span className="text-[13px] font-medium tracking-[-0.01em] text-white">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
