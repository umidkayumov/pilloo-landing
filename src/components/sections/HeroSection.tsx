"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
  Coffee,
  FlaskConical,
  Heart,
  Lock,
  Moon,
  ShieldCheck,
  Smartphone,
  Watch,
  Zap,
} from "lucide-react";
import { DotMatrix, EyebrowPill } from "@/components/PillooUI";
import { WaitlistForm } from "@/components/WaitlistForm";
import {
  BlurRevealText,
  PICO_BLOCK_SPRING,
  RevealBlock,
} from "@/components/TextReveal";

const ROUTINE_MODES = [
  {
    title: "Today’s Routine",
    value: "75%",
    status: "3 of 4 doses logged",
    m1Val: "9:00 PM",
    m1Lbl: "Next: Mg",
    m2Val: "0 Flags",
    m2Lbl: "Rx Safety",
    m3Val: "2h Gap",
    m3Lbl: "Coffee",
    angle: 42,
  },
  {
    title: "Coffee Buffer",
    value: "2:00",
    status: "Iron & Zinc spaced from coffee",
    m1Val: "10:30 AM",
    m1Lbl: "Safe Slot",
    m2Val: "Iron 25mg",
    m2Lbl: "Shifted",
    m3Val: "Active",
    m3Lbl: "Island",
    angle: 118,
  },
  {
    title: "NIH Safety Radar",
    value: "100%",
    status: "Inside NIH upper limits",
    m1Val: "20 UL",
    m1Lbl: "Nutrients",
    m2Val: "13 Rx",
    m2Lbl: "Classes",
    m3Val: "NIH ODS",
    m3Lbl: "Cited",
    angle: 18,
  },
];

const ECOSYSTEM_ITEMS = [
  { name: "Apple Health", icon: Heart },
  { name: "Apple Watch", icon: Watch },
  { name: "Dynamic Island", icon: Smartphone },
  { name: "NIH DSLD", icon: FlaskConical },
  { name: "13 Rx Classes", icon: ShieldCheck },
  { name: "On-Device Gemma 4", icon: Lock },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [modeIdx, setModeIdx] = useState(0);
  const current = ROUTINE_MODES[modeIdx];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section id="top" ref={sectionRef} className="relative bg-[#050506]">
      <div className="relative min-h-[90vh] lg:min-h-[94vh] flex flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20">
        {/* Original full-bleed Stravo motion hero image with subtle parallax */}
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
                "linear-gradient(100deg, rgba(10,14,18,0.68) 0%, rgba(10,14,18,0.34) 46%, rgba(5,5,6,0.2) 100%)",
            }}
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-64"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(5,5,6,0.82) 58%, #050506 94%, #050506 100%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[5] w-full max-w-[1180px] -translate-x-1/2 border-x border-white/[0.08]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column + Inline Waitlist */}
            <div className="lg:col-span-7 pb-2 lg:pb-4">
              <RevealBlock preset="eyebrow" mode="mount" delay={0}>
                <EyebrowPill
                  label="iOS & Watch · Early Access"
                  lightGlass
                />
              </RevealBlock>

              <BlurRevealText
                as="h1"
                mode="mount"
                stagger={0.05}
                delay={0.04}
                lines={["Make every", "dose", "count."]}
                className="mt-5 sm:mt-6 text-[clamp(2.85rem,11vw,5.25rem)] font-normal leading-[1.03] tracking-[-0.04em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.3)]"
              />

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ ...PICO_BLOCK_SPRING, delay: 0.2 }}
                className="mt-6 sm:mt-7 h-px w-full max-w-[490px] origin-left bg-white/18"
              />

              <RevealBlock preset="intro" mode="mount" delay={0.22}>
                <p className="mt-4 sm:mt-5 max-w-[460px] text-[14px] sm:text-[14.5px] leading-[1.65] text-white/85">
                  Scan supplement bottles and lab PDFs in seconds, check Rx
                  conflicts and NIH upper limits before you stack, and log doses
                  in one tap from Dynamic Island or Apple Watch.
                </p>
              </RevealBlock>

              <RevealBlock preset="cta" mode="mount" delay={0.3} className="mt-6 sm:mt-7">
                <WaitlistForm
                  source="hero"
                  variant="hero"
                  buttonLabel="Join Waitlist"
                />
                <div className="mt-4 flex flex-col items-start gap-2 text-[12px] text-white/65 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3.5 sm:gap-y-1.5">
                  <span>Free tier included · Native iOS 17+ &amp; watchOS</span>
                  <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                    ·
                  </span>
                  <Link
                    href="/s/foundational-daily"
                    className="inline-flex items-center gap-1 text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    <span>Inspect a live stack</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </RevealBlock>
            </div>

            {/* Right Floating Routine Status Card (authentic Pilloo states, not a fake readiness score) */}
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
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -4, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="pf-card-amber relative flex w-full max-w-[342px] aspect-[1.03/1] flex-col justify-between px-7 pt-6 pb-4 text-white select-none"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/22 bg-white/[0.03]">
                    {modeIdx === 1 ? (
                      <Coffee className="h-[18px] w-[18px] text-white/90" strokeWidth={1.6} />
                    ) : modeIdx === 2 ? (
                      <ShieldCheck className="h-[18px] w-[18px] text-white/90" strokeWidth={1.6} />
                    ) : (
                      <Activity className="h-[18px] w-[18px] text-white/90" strokeWidth={1.6} />
                    )}
                  </span>

                  <AnimatePresence mode="wait">
                    <motion.span
                      key={current.title}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-[14.5px] font-normal tracking-[-0.01em] text-white/92"
                    >
                      {current.title}
                    </motion.span>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() =>
                      setModeIdx((i) => (i + 1) % ROUTINE_MODES.length)
                    }
                    aria-label="Cycle Pilloo routine preview"
                    title="Cycle Pilloo routine preview"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#140B08] shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>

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
                      key={current.title}
                      initial={
                        prefersReduced ? false : { opacity: 0, scale: 0.92 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReduced ? undefined : { opacity: 0, scale: 0.92 }
                      }
                      transition={{ duration: 0.26 }}
                      className="flex flex-col items-center text-center"
                    >
                      <DotMatrix
                        value={current.value}
                        height={36}
                        color="#FFFFFF"
                        glowColor="rgba(255,235,205,0.45)"
                      />
                      <span className="mt-2.5 max-w-[130px] text-[11.5px] leading-tight text-white/68">
                        {current.status}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-[13px] font-normal tracking-[-0.01em] text-white/95">
                        {current.m1Val}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-[10px] text-white/62">
                        <Zap className="h-2.5 w-2.5 fill-[#DDF06A] text-[#DDF06A]" />
                        {current.m1Lbl}
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] font-normal tracking-[-0.01em] text-white/95">
                        {current.m2Val}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-[10px] text-white/62">
                        <ShieldCheck className="h-2.5 w-2.5 text-[#DDF06A]" />
                        {current.m2Lbl}
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] font-normal tracking-[-0.01em] text-white/95">
                        {current.m3Val}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-[10px] text-white/62">
                        <Moon className="h-2.5 w-2.5 fill-[#DDF06A] text-[#DDF06A]" />
                        {current.m3Lbl}
                      </p>
                    </div>
                  </div>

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

      {/* Real Native Capabilities & Sources Strip */}
      <div className="relative z-10 border-t border-white/[0.06] bg-[#050506]">
        <div className="mx-auto max-w-[1180px] px-6 py-8 sm:px-8">
          <div className="grid grid-cols-2 items-center gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {ECOSYSTEM_ITEMS.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center justify-start sm:justify-center gap-2 text-white/75 transition-opacity hover:opacity-100 opacity-85"
              >
                <Icon className="h-4 w-4 shrink-0 text-white" />
                <span className="whitespace-nowrap text-[12px] sm:text-[12.5px] font-medium tracking-[-0.01em] text-white">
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
