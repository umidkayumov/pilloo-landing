"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { EyebrowPill } from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

interface JournalPost {
  id: string;
  category: "Absorption" | "N-of-1 Trials" | "Biomarkers";
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  accent: string;
  takeaways: string[];
  body: string[];
}

const POSTS: JournalPost[] = [
  {
    id: "iron-coffee-timing",
    category: "Absorption",
    readTime: "4 min read",
    date: "Dec 2026",
    title: "Why Morning Coffee & Iron Cancel Each Other Out — And the 2-Hour Rule",
    excerpt:
      "Polyphenols in espresso and calcium in milk can cut non-heme iron absorption by up to 60%. Here is how Pilloo spaces competing minerals automatically.",
    image: "/images/post-absorption.webp",
    imageAlt:
      "Macro dark-studio ring of translucent amber Omega-3 softgels, pearl magnesium capsules, and metallic supplement capsules",
    accent: "#ED1F43",
    takeaways: [
      "Separate iron from coffee, tea, calcium, and levothyroxine by at least 2–4 hours.",
      "Pair fat-soluble vitamins (D3, K2, Omega-3, CoQ10) with your largest meal containing healthy fats.",
      "Split high-dose magnesium or zinc away from iron so divalent metal transporters don’t compete.",
    ],
    body: [
      "Most people dump their entire supplement stack into one handful right next to their morning espresso. It feels efficient — until bloodwork six months later shows ferritin barely moved.",
      "Chlorogenic acid and tannins in coffee bind non-heme iron inside the digestive tract, slashing bioavailability by 40% to 60%. Calcium and high-dose zinc compete along the exact same DMT1 intestinal pathway.",
      "Inside Pilloo, the Timing & Absorption Optimizer automatically inspects every active ingredient in your regimen, flags conflicting windows, and shifts competing doses to clean meal anchors — with zero spreadsheets required.",
    ],
  },
  {
    id: "magnesium-hrv-trial",
    category: "N-of-1 Trials",
    readTime: "5 min read",
    date: "Dec 2026",
    title:
      "Magnesium Glycinate vs. L-Threonate: What 14 Days of Apple Health HRV Data Showed",
    excerpt:
      "Instead of guessing which sleep supplement actually works for your nervous system, run a structured 14-day N-of-1 experiment tied straight to HealthKit.",
    image: "/images/post-hrv.webp",
    imageAlt:
      "Long-exposure cobalt-blue motion photograph of a runner illustrating nocturnal recovery and HRV balance",
    accent: "#7C3BF6",
    takeaways: [
      "Glycinate pairs elemental magnesium with calming glycine — strongest signal for sleep latency & deep sleep.",
      "L-Threonate crosses the blood-brain barrier efficiently but delivers less elemental magnesium per capsule.",
      "Pilloo compares on-stack sleep & HRV averages against your baseline to give a clear Keep or Drop verdict.",
    ],
    body: [
      "Supplement marketing loves broad averages, yet individual sleep and stress responses vary dramatically from person to person.",
      "Pilloo’s N-of-1 Self-Experiment engine turns your routine into a quiet personal study: pick a supplement, log doses in one tap, record a 10-second energy/sleep check-in, and let Apple Health supply objective overnight HRV and sleep duration.",
      "After 14 or 30 days, Pilloo surfaces the real delta between your active trial window and your prior baseline — helping you double down on what works and stop paying for bottles that do nothing.",
    ],
  },
  {
    id: "bloodwork-labs-guide",
    category: "Biomarkers",
    readTime: "6 min read",
    date: "Nov 2026",
    title:
      "Reading Your Vitamin D, Ferritin & B12 Labs Like a Longevity Clinician",
    excerpt:
      "Standard lab 'normal' ranges catch overt deficiency — not peak energy. Learn how to scan PDFs in 3 seconds and track biomarker checkpoints alongside your stack.",
    image: "/images/post-biomarkers.webp",
    imageAlt:
      "Athletic cyclist riding through golden-hour light representing peak biomarker readiness and endurance",
    accent: "#F59E0B",
    takeaways: [
      "Scan bloodwork PDFs or lab portal screenshots directly in Pilloo to extract values, units, and reference bands.",
      "Track optimal functional ranges (e.g. 25-OH Vitamin D 40–60 ng/mL) across 90-day retest checkpoints.",
      "Export a clean 1-page Doctor Summary PDF showing doses, lab trends, and Rx conflict checks.",
    ],
    body: [
      "Too many supplement stacks grow forever without ever closing the feedback loop with bloodwork. Taking 5,000 IU of Vitamin D3 makes sense when your level sits at 22 ng/mL — but continuing blindly without retesting can overshoot.",
      "With Pilloo’s Lab Report OCR, simply photograph or upload your lab PDF. Pilloo pulls out Vitamin D, B12, Ferritin, Folate, Zinc, and Magnesium alongside test dates so you can see exactly how each dose adjustment shifts your markers over 90 days.",
      "When it’s time for your annual checkup, export a structured clinician-ready PDF summarizing active supplements, adherence, lab history, and flagged prescription interactions.",
    ],
  },
];

const CATEGORIES = ["All", "Absorption", "N-of-1 Trials", "Biomarkers"] as const;

export function PostsSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedPost, setSelectedPost] = useState<JournalPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const visiblePosts =
    filter === "All" ? POSTS : POSTS.filter((p) => p.category === filter);

  const openPost = (post: JournalPost) => {
    setSelectedPost(post);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  // Fallback light-dismiss outside-click handler for browsers without native closedby (Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) dialog.close();
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section
      id="posts"
      className="relative bg-[#050506] py-24 sm:py-32 text-white border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-8">
        {/* Header + Category Filter Pills */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <RevealBlock preset="eyebrow">
              <EyebrowPill label="Journal & Posts" />
            </RevealBlock>
            <BlurRevealText
              as="h2"
              lines={["Science, simplified."]}
              className="mt-5 text-3xl sm:text-[2.9rem] font-normal leading-[1.08] tracking-[-0.035em] text-white"
            />
            <RevealBlock preset="intro" delay={0.1}>
              <p className="mt-3.5 text-[13.5px] sm:text-sm text-[#8B8D98]">
                Evidence-backed playbooks on supplement timing, lab biomarkers,
                and running personal health experiments.
              </p>
            </RevealBlock>
          </div>

          <div
            role="group"
            aria-label="Filter journal posts"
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

        {/* 3-Column Dark Editorial Posts Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visiblePosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#09090B] transition-colors hover:border-white/20"
            >
              {/* Crisp 16:10 Cover Photograph */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E12]">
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
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.12em] text-white/90 backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: post.accent }}
                  />
                  {post.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-white/45">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[17px] font-medium leading-snug tracking-[-0.02em] text-white transition-colors group-hover:text-white">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#8B8D98]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => openPost(post)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-white/85 transition-colors hover:text-white cursor-pointer"
                  >
                    <span>Read post</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Native Accessible <dialog> Reader Modal (Modern Web Guidance) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="post-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="pf-dialog m-auto max-h-[86vh] w-[min(92vw,720px)] overflow-y-auto rounded-[32px] border border-white/15 bg-[#0A0A0D] p-0 text-white shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
      >
        {selectedPost && (
          <div>
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#0E0E12]">
              <Image
                src={selectedPost.image}
                alt={selectedPost.imageAlt}
                fill
                unoptimized
                sizes="720px"
                className="object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,5,6,0.2) 0%, #0A0A0D 100%)",
                }}
              />
              <button
                type="button"
                autoFocus
                onClick={closeDialog}
                aria-label="Close article"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 pb-8 pt-2 sm:px-9">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-white/55">
                <span style={{ color: selectedPost.accent }}>
                  {selectedPost.category}
                </span>
                <span>·</span>
                <span>{selectedPost.date}</span>
                <span>·</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <h1
                id="post-dialog-title"
                className="mt-3 text-2xl sm:text-3xl font-normal leading-tight tracking-[-0.03em] text-white"
              >
                {selectedPost.title}
              </h1>

              {/* Key Takeaways Box */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D6FF80]">
                  Key Takeaways
                </p>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-white/80">
                  {selectedPost.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED1F43]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4 text-[14.5px] leading-[1.75] text-white/75">
                {selectedPost.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={closeDialog}
                  className="rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/18 cursor-pointer"
                >
                  Close article
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
