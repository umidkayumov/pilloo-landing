"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  CrimsonArrowCTA,
  EyebrowPill,
  PillooBrand,
} from "@/components/PillooUI";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const PLATFORM_LINKS = [
  "Features",
  "AI Companion",
  "Rx Safety Engine",
  "Lab PDF Scanner",
  "Apple Watch Sync",
];

const INSIGHT_LINKS = [
  "Biomarkers",
  "N-of-1 Trials",
  "How It Works",
  "Pilloo Pro",
];

const COMPANY_LINKS = ["About", "Press", "Careers"];

const CONNECT_LINKS = [
  { label: "X (Twitter)", badge: "𝕏" },
  { label: "Instagram", badge: "◎" },
  { label: "YouTube", badge: "▶" },
  { label: "App Store", badge: "" },
];

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#050506] text-white">
      {/* Pre-Footer Callout Band (exact match to Paceform Image 1 bottom!) */}
      <div
        id="footer-cta"
        className="mx-auto max-w-[1140px] border-t border-white/[0.08] px-6 py-20 sm:px-8 sm:py-24"
      >
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <RevealBlock preset="eyebrow">
              <EyebrowPill label="Get Started" />
            </RevealBlock>
            <BlurRevealText
              as="h2"
              lines={["Ready to see what", "you’re capable of?"]}
              className="mt-5 text-3xl sm:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.035em] text-white"
            />
            <RevealBlock preset="intro" delay={0.14}>
              <p className="mt-3.5 max-w-md text-[13px] text-[#8B8D98]">
                Start tracking your supplements, sleep, and biomarkers in one
                effortless native iOS app.
              </p>
            </RevealBlock>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CrimsonArrowCTA label="Get Started" href="#subscribe-form" />
            <a
              href="#top"
              className="rounded-full border border-white/14 bg-white/[0.04] px-6 py-3 text-[13px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              Download iOS
            </a>
          </div>
        </div>
      </div>

      {/* Exact Paceform Pitch-Black to Deep Ocean Petrol-Blue Footer (Image 5!) */}
      <div className="pf-footer-ocean relative overflow-hidden pt-16 sm:pt-20">
        <div className="relative z-10 mx-auto max-w-[1140px] px-6 sm:px-8">
          {/* Top Row: Brand Left + 2x2 Link Columns Right (exact Image 5 layout!) */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PillooBrand size="md" />
              <p className="mt-4 max-w-[280px] text-[12.5px] leading-relaxed text-white/55">
                Smarter routines, clearer progress. Everything you need to stay
                consistent, at your own pace.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-10 lg:col-span-7">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Platform
                </p>
                <ul className="mt-4 space-y-2.5">
                  {PLATFORM_LINKS.map((item) => (
                    <li key={item}>
                      <a
                        href="#why-pilloo"
                        className="text-[12.5px] text-white/55 transition-colors hover:text-white"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Insights
                </p>
                <ul className="mt-4 space-y-2.5">
                  {INSIGHT_LINKS.map((item) => (
                    <li key={item}>
                      <a
                        href="#posts"
                        className="text-[12.5px] text-white/55 transition-colors hover:text-white"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Company
                </p>
                <ul className="mt-4 space-y-2.5">
                  {COMPANY_LINKS.map((item) => (
                    <li key={item}>
                      <a
                        href="#stories"
                        className="text-[12.5px] text-white/55 transition-colors hover:text-white"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Connect
                </p>
                <ul className="mt-4 space-y-2.5">
                  {CONNECT_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href="#top"
                        className="inline-flex items-center gap-2 text-[12.5px] text-white/55 transition-colors hover:text-white"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[11px] text-white/70"
                        >
                          {item.badge}
                        </span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Lower Row: Underline Newsletter Left + Copyright & Legal Right (exact Image 5!) */}
          <div
            id="subscribe-form"
            className="mt-16 grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="text-lg font-normal tracking-[-0.02em] text-white">
                Keep up with what&apos;s next
              </p>
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex items-center gap-3"
              >
                <label htmlFor="pilloo-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="pilloo-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="h-10 flex-1 border-b border-white/18 bg-transparent text-[13px] text-white placeholder:text-white/45 focus:border-white/55 focus:outline-none"
                />
                <button
                  type="submit"
                  className="pf-btn-ruby h-10 shrink-0 rounded-full px-6 text-[12.5px] font-medium text-white transition-all cursor-pointer"
                >
                  {subscribed ? "Subscribed" : "Subscribe"}
                </button>
              </form>
              {subscribed && (
                <p
                  role="status"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[11.5px] text-[#D6FF80]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  You&apos;re on the list for Pilloo iOS updates.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-[11.5px] text-white/55 lg:col-span-7">
              <span>© 2026 Pilloo. All rights reserved.</span>
              <div className="flex items-center gap-6">
                <a href="#top" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#top" className="hover:text-white transition-colors">
                  Terms of Use
                </a>
                <a href="#top" className="hover:text-white transition-colors">
                  Security
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* MASSIVE Edge-to-Edge Bottom "Pilloo" Translucent Wordmark (exact Image 5!) */}
        <div
          aria-hidden="true"
          className="relative z-10 select-none overflow-hidden px-3 pt-2 leading-[0.76]"
        >
          <p className="w-full text-center text-[clamp(5.8rem,26vw,22rem)] font-medium tracking-[-0.055em] bg-gradient-to-b from-white/90 via-white/35 to-transparent bg-clip-text text-transparent">
            Pilloo
          </p>
        </div>
      </div>
    </footer>
  );
}
