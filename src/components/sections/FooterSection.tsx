"use client";

import React from "react";
import Link from "next/link";
import { EyebrowPill, PillooBrand } from "@/components/PillooUI";
import { WaitlistForm } from "@/components/WaitlistForm";
import { BlurRevealText, RevealBlock } from "@/components/TextReveal";

const PRODUCT_LINKS = [
  { label: "Why Pilloo", href: "#why-pilloo" },
  { label: "Inside Pilloo", href: "#features" },
  { label: "Sample Stacks", href: "#stacks" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const SCIENCE_LINKS = [
  { label: "Privacy & Offline AI", href: "#privacy" },
  { label: "Evidence Playbooks", href: "#journal" },
  { label: "Live Stack Dossier", href: "/s/foundational-daily" },
  { label: "FAQ", href: "#faq" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "support@pilloo.app", href: "mailto:support@pilloo.app" },
];

export function FooterSection() {
  return (
    <footer className="relative bg-[#050506] text-white">
      {/* Dedicated Early Access Waitlist Section */}
      <div
        id="waitlist"
        className="mx-auto max-w-[1140px] border-t border-white/[0.08] px-6 py-20 sm:px-8 sm:py-28"
      >
        <div className="pf-bento-card p-7 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <RevealBlock preset="eyebrow">
                <EyebrowPill label="Early Access Waitlist" />
              </RevealBlock>
              <BlurRevealText
                as="h2"
                lines={["Get early access to", "Pilloo on iOS."]}
                className="mt-5 text-3xl sm:text-[2.75rem] font-normal leading-[1.1] tracking-[-0.035em] text-white"
              />
              <RevealBlock preset="intro" delay={0.12}>
                <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-[#9A9CA8]">
                  We’re onboarding early testers for iPhone and Apple Watch
                  first. Leave your email to get your TestFlight invite and
                  launch notification — zero spam, unsubscribe anytime.
                </p>
              </RevealBlock>
            </div>

            <div className="lg:col-span-6">
              <WaitlistForm
                source="waitlist-section"
                variant="full"
                showPlatformPicker
                buttonLabel="Request Access"
              />
              <p className="mt-4 text-[11.5px] leading-relaxed text-white/48">
                By joining, you agree to our{" "}
                <Link
                  href="/privacy"
                  className="text-white/72 underline underline-offset-4 hover:text-white"
                >
                  Privacy Policy
                </Link>
                . We only use your email for early access and launch updates.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Ocean Footer */}
      <div className="pf-footer-ocean relative overflow-hidden pt-14 sm:pt-18">
        <div className="relative z-10 mx-auto max-w-[1140px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PillooBrand size="md" />
              <p className="mt-4 max-w-[300px] text-[12.5px] leading-relaxed text-white/60">
                Native iOS &amp; Apple Watch supplement routine tracker with NIH
                DSLD barcode scanning, Rx &amp; upper-limit safety screening,
                and optional on-device Gemma 4 offline AI.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:col-span-7">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Product
                </p>
                <ul className="mt-4 space-y-2.5">
                  {PRODUCT_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-[12.5px] text-white/60 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Trust &amp; Science
                </p>
                <ul className="mt-4 space-y-2.5">
                  {SCIENCE_LINKS.map((item) => (
                    <li key={item.label}>
                      {item.href.startsWith("/") ? (
                        <Link
                          href={item.href}
                          className="text-[12.5px] text-white/60 transition-colors hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="text-[12.5px] text-white/60 transition-colors hover:text-white"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80">
                  Legal &amp; Support
                </p>
                <ul className="mt-4 space-y-2.5">
                  {LEGAL_LINKS.map((item) => (
                    <li key={item.label}>
                      {item.href.startsWith("/") ? (
                        <Link
                          href={item.href}
                          className="text-[12.5px] text-white/60 transition-colors hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="text-[12.5px] text-white/60 transition-colors hover:text-white"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/[0.1] py-8 text-[11.5px] text-white/55 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p>© 2026 Pilloo. All rights reserved.</p>
              <p className="text-[11px] text-white/45">
                Educational supplement organizer and reference screen only — not
                medical advice. Confirm Rx interactions and dosing with your
                clinician or pharmacist.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Use
              </Link>
              <a
                href="mailto:support@pilloo.app"
                className="hover:text-white transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </div>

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
