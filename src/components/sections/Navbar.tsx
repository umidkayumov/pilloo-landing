"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PillooBrand } from "@/components/PillooUI";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Why Pilloo", href: "#why-pilloo" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Stories", href: "#stories" },
  { label: "Posts", href: "#posts" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050506]/82 border-b border-white/[0.07] backdrop-blur-xl py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          aria-label="Pilloo home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED1F43] rounded-md"
        >
          <PillooBrand size="md" />
        </a>

        {/* Bare, airy center nav matching Paceform Image 7 */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-normal text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right ruby-crimson Get Started button matching Paceform Image 7 */}
        <div className="hidden md:block">
          <a
            href="#footer-cta"
            className="pf-btn-ruby inline-flex items-center justify-center rounded-full px-5 py-2 text-[13px] font-medium text-white transition-all duration-200 hover:scale-[1.02]"
          >
            Get Started
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white backdrop-blur-md md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-3 rounded-3xl border border-white/10 bg-[#0A0A0C]/95 p-4 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-white/85 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#footer-cta"
                onClick={() => setMobileOpen(false)}
                className="pf-btn-ruby mt-2 rounded-full py-2.5 text-center text-sm font-medium text-white"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
