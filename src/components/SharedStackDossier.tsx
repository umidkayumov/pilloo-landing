"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Coffee,
  Copy,
  Eye,
  Flame,
  Moon,
  QrCode,
  ShieldCheck,
  Sparkles,
  Sun,
  Sunset,
  Utensils,
  X,
} from "lucide-react";
import {
  DotMatrix,
  EyebrowPill,
  PillooBrand,
  PillooMark,
} from "@/components/PillooUI";
import {
  formatClock,
  formatClockParts,
  getAbsorptionHint,
  hexToCssColor,
  type SharedStackPayload,
} from "@/lib/sharedStack";

type WindowKey = "all" | "morning" | "afternoon" | "evening";

interface SharedStackDossierProps {
  stack: SharedStackPayload;
  deepLink: string;
  shareUrl: string;
  qrSvg: string;
}

const WINDOW_META: Record<
  Exclude<WindowKey, "all">,
  {
    label: string;
    short: string;
    panelClass: string;
    accent: string;
    dotGlow: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  morning: {
    label: "Morning",
    short: "AM",
    panelClass: "pf-neon-panel-amber",
    accent: "#DF7734",
    dotGlow: "rgba(223,119,52,0.55)",
    icon: Sun,
  },
  afternoon: {
    label: "Afternoon",
    short: "MID",
    panelClass: "pf-neon-panel-ice",
    accent: "#78A2FF",
    dotGlow: "rgba(120,162,255,0.55)",
    icon: Sunset,
  },
  evening: {
    label: "Evening",
    short: "PM",
    panelClass: "pf-neon-panel-evening",
    accent: "#EA1B40",
    dotGlow: "rgba(234,27,64,0.55)",
    icon: Moon,
  },
};

function SculptedPillEmblem({
  shape,
  colorHex,
  accent,
}: {
  shape?: string | null;
  colorHex?: number | null;
  accent: string;
}) {
  const primary = hexToCssColor(colorHex);
  const isNeutral = primary.toLowerCase() === "#f7f8fa" || primary.toLowerCase() === "#efe6d0";
  const aura = isNeutral ? accent : primary;
  const kind = (shape || "capsule").toLowerCase();

  return (
    <div
      aria-hidden="true"
      className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
      style={{
        background: `radial-gradient(circle at 35% 24%, ${aura}40, rgba(255,255,255,0.06) 52%, rgba(5,5,6,0.75) 100%)`,
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: `inset 0 1px 1px rgba(255,255,255,0.28), 0 8px 20px -8px ${aura}55`,
      }}
    >
      {kind === "roundtablet" || kind === "chewable" ? (
        <div
          className="relative h-5 w-5 rounded-full"
          style={{
            background: `radial-gradient(circle at 32% 28%, #ffffff, ${primary} 55%, rgba(0,0,0,0.45) 100%)`,
            boxShadow: "0 3px 6px rgba(0,0,0,0.55)",
          }}
        >
          <span
            className="absolute left-1/2 top-1/2 h-[1.5px] w-3.5 -translate-x-1/2 -translate-y-1/2 -rotate-30 rounded-full bg-black/35"
          />
        </div>
      ) : kind === "softgel" ? (
        <div
          className="relative h-3.5 w-6 -rotate-30 rounded-full"
          style={{
            background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.9), ${primary} 55%, rgba(0,0,0,0.5) 100%)`,
            boxShadow: "0 3px 8px rgba(0,0,0,0.55)",
          }}
        >
          <span className="absolute left-1.5 top-0.5 h-1 w-2.5 rounded-full bg-white/75" />
        </div>
      ) : (
        /* Classic two-tone 3D capsule */
        <div
          className="relative flex h-3.5 w-6.5 -rotate-30 overflow-hidden rounded-full"
          style={{
            boxShadow: "0 3px 8px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.55)",
          }}
        >
          <span
            className="h-full w-1/2"
            style={{
              background: `linear-gradient(180deg, #ffffff 0%, ${primary} 48%, rgba(0,0,0,0.28) 100%)`,
            }}
          />
          <span
            className="h-full w-1/2"
            style={{
              background: `linear-gradient(180deg, ${accent}dd 0%, ${accent} 58%, rgba(0,0,0,0.45) 100%)`,
            }}
          />
          <span className="pointer-events-none absolute left-1 top-[2px] h-[2.5px] w-4 rounded-full bg-white/65" />
        </div>
      )}
    </div>
  );
}

export function SharedStackDossier({
  stack,
  deepLink,
  shareUrl,
  qrSvg,
}: SharedStackDossierProps) {
  const [activeWindow, setActiveWindow] = useState<WindowKey>("all");
  const [focusedIds, setFocusedIds] = useState<string[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const qrDialogRef = useRef<HTMLDialogElement | null>(null);

  const normalizedItems = useMemo(() => {
    return [...stack.items]
      .map((item) => {
        const win = item.timeWindow.toLowerCase();
        const safeWin: Exclude<WindowKey, "all"> =
          win === "afternoon" || win === "evening" ? win : "morning";
        const clock = formatClockParts(item.timeOfDay);
        const hint = getAbsorptionHint(item);
        return { ...item, safeWin, clock, hint };
      })
      .sort((a, b) => a.clock.minutes - b.clock.minutes);
  }, [stack.items]);

  const counts = useMemo(() => {
    const map = { all: normalizedItems.length, morning: 0, afternoon: 0, evening: 0 };
    for (const item of normalizedItems) {
      map[item.safeWin] += 1;
    }
    return map;
  }, [normalizedItems]);

  const visibleItems = useMemo(() => {
    if (activeWindow === "all") return normalizedItems;
    return normalizedItems.filter((item) => item.safeWin === activeWindow);
  }, [normalizedItems, activeWindow]);

  // Group doses within 25 minutes into a single cluster node so same-time stacks (e.g. 3 pills at 8:00 AM) never overlap.
  const timelineClusters = useMemo(() => {
    type Cluster = {
      key: string;
      minutes: number;
      timeOfDay: string;
      window: Exclude<WindowKey, "all">;
      items: typeof normalizedItems;
    };
    const clusters: Cluster[] = [];
    for (const item of normalizedItems) {
      const prev = clusters[clusters.length - 1];
      if (prev && Math.abs(item.clock.minutes - prev.minutes) <= 25) {
        prev.items.push(item);
      } else {
        clusters.push({
          key: `${item.timeOfDay}-${item.id}`,
          minutes: item.clock.minutes,
          timeOfDay: item.timeOfDay,
          window: item.safeWin,
          items: [item],
        });
      }
    }
    return clusters;
  }, [normalizedItems]);

  const activeWindowLabels = useMemo(() => {
    const out: string[] = [];
    if (counts.morning > 0) out.push("AM");
    if (counts.afternoon > 0) out.push("MID");
    if (counts.evening > 0) out.push("PM");
    return out.length > 0 ? out.join(" · ") : "DAILY";
  }, [counts]);

  // Pre-compute tick ruler indices matching iOS Daily progress tick-mark cadence (41 ticks)
  const tickCount = 41;
  const highlightedTicks = useMemo(() => {
    const set = new Set<number>();
    for (const item of normalizedItems) {
      const idx = Math.round((item.clock.minutes / 1439) * (tickCount - 1));
      set.add(Math.max(0, Math.min(tickCount - 1, idx)));
    }
    return set;
  }, [normalizedItems]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const openQrModal = () => qrDialogRef.current?.showModal();
  const closeQrModal = () => qrDialogRef.current?.close();

  const filterTabs: Array<{ key: WindowKey; label: string; count: number }> = [
    { key: "all", label: "All", count: counts.all },
    { key: "morning", label: "Morning", count: counts.morning },
    { key: "afternoon", label: "Afternoon", count: counts.afternoon },
    { key: "evening", label: "Evening", count: counts.evening },
  ];

  const doseCountStr = String(normalizedItems.length).padStart(2, "0");

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050506] text-white">
      {/* Subtle organic film grain + architectural vertical guide lines matching HeroSection */}
      <div className="pf-grain pointer-events-none fixed inset-0 z-0 opacity-[0.045]" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 mx-auto h-screen max-w-[1160px] px-6 sm:px-8"
      >
        <div className="grid h-full grid-cols-4 border-x border-white/[0.035]">
          <div className="border-r border-white/[0.03]" />
          <div className="border-r border-white/[0.03]" />
          <div className="border-r border-white/[0.03]" />
          <div />
        </div>
      </div>

      {/* Top ambient crimson atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 z-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(234,27,64,0.72) 0%, rgba(168,18,54,0.28) 48%, transparent 72%)",
        }}
      />

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#050506]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <PillooBrand size="md" markColor="#D6FF80" />
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-[11px] text-white/60 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6FF80]" />
            <span>pilloo.app/s/{stack.slug}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openQrModal}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 text-xs font-medium text-white/80 transition hover:bg-white/[0.09] hover:text-white sm:inline-flex"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>iPhone QR</span>
            </button>
            <a
              href={deepLink}
              className="pf-btn-ruby inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-white transition hover:scale-[1.02]"
            >
              <span>Open in Pilloo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 pb-36 pt-8 sm:px-8 sm:pt-12">
        {/* HERO BIO-TELEMETRY BENTO GRID */}
        <section className="grid gap-5 lg:grid-cols-12">
          {/* Left: Protocol Overview Card (.pf-bento-card) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pf-bento-card flex flex-col justify-between p-6 sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <EyebrowPill
                  label={
                    stack.goalTag
                      ? `PILLOO PROTOCOL · ${stack.goalTag}`
                      : "PILLOO PROTOCOL · VERIFIED"
                  }
                />
                {stack.streakDays > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/12 px-3 py-1 text-[11px] font-medium text-amber-300">
                    <Flame className="h-3 w-3" />
                    {stack.streakDays}d streak
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-[42px] sm:leading-[1.08]">
                {stack.title}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#9A9CA8] sm:text-[15px]">
                Curated by{" "}
                <span className="font-medium text-white">
                  {stack.ownerDisplayName}
                </span>
                . Privacy-safe snapshot — personal notes, bottle prices,
                prescriptions, and lab PDFs are automatically stripped.
              </p>

              {/* Olive-lime NIH safety pill (exact .pf-pill-olive) */}
              {stack.safetySummary && (
                <div className="mt-5">
                  <div className="pf-pill-olive inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[#EFFFD0]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#D6FF80]" />
                    <span>{stack.safetySummary}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={deepLink}
                  className="pf-btn-crimson group inline-flex items-center gap-3.5 rounded-full py-1.5 pl-6 pr-1.5 text-[13px] font-medium text-white transition-all duration-200"
                >
                  <span>Copy stack into Pilloo</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#070709] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 text-xs font-medium text-white/85 transition hover:bg-white/[0.09] hover:text-white"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D6FF80]" />
                      <span className="text-[#D6FF80]">Copied link</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy link</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={openQrModal}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 text-xs font-medium text-white/85 transition hover:bg-white/[0.09] hover:text-white"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>Scan on iPhone</span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[11px] text-white/45">
                {stack.viewCount > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3 w-3 text-white/55" />
                    {stack.viewCount} view{stack.viewCount === 1 ? "" : "s"}
                  </span>
                )}
                {stack.copyCount > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-[#D6FF80]" />
                    {stack.copyCount} copied to Pilloo
                  </span>
                )}
                <span>Live NIH UL & Rx check on import</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Exact Twin of iOS Daily Progress top-lit #EA1B40 neonPanel card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="pf-neon-panel-crimson flex flex-col justify-between overflow-hidden rounded-[36px] p-6 sm:rounded-[44px] sm:p-8 lg:col-span-5"
          >
            {/* Card top header matching iOS Daily progress */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md">
                  <PillooMark className="h-4 w-4" color="#FFFFFF" />
                </div>
                <span className="text-[15px] font-medium text-white/90">
                  Daily protocol
                </span>
              </div>
              <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] tracking-widest text-white/80">
                {activeWindowLabels}
              </span>
            </div>

            {/* Giant LED Dot-Matrix Readout matching iOS 100% readout */}
            <div className="my-7 flex flex-col items-center justify-center">
              <div className="flex items-baseline gap-2.5">
                <DotMatrix
                  value={doseCountStr}
                  height={62}
                  color="#FFFFFF"
                  glowColor="rgba(255,255,255,0.42)"
                />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/65">
                  doses
                </span>
              </div>

              {/* Signature vertical tick-mark calibration ruler from iOS Daily progress */}
              <div className="mt-7 w-full">
                <div className="mb-2 flex justify-between font-mono text-[10px] text-white/50">
                  <span>00:00</span>
                  <span>12:00</span>
                  <span>24:00</span>
                </div>
                <div
                  aria-hidden="true"
                  className="flex h-8 items-center justify-between"
                >
                  {Array.from({ length: tickCount }).map((_, idx) => {
                    const isMajor = idx % 10 === 0;
                    const isDose = highlightedTicks.has(idx);
                    return (
                      <span
                        key={idx}
                        className="rounded-full transition-all"
                        style={{
                          width: isDose ? 2.5 : isMajor ? 1.5 : 1,
                          height: isDose ? 28 : isMajor ? 20 : 12,
                          backgroundColor: isDose
                            ? "#FFFFFF"
                            : isMajor
                            ? "rgba(255,255,255,0.42)"
                            : "rgba(255,255,255,0.18)",
                          boxShadow: isDose
                            ? "0 0 10px rgba(234,27,64,0.95), 0 0 4px #ffffff"
                            : undefined,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom telemetry readout matching "Today's routine · 3 of 3 doses taken" */}
            <div className="text-center">
              <p className="text-xs text-white/55">Circadian coverage</p>
              <p className="mt-1 text-base font-medium text-white">
                {normalizedItems.length} active supplement
                {normalizedItems.length === 1 ? "" : "s"} ·{" "}
                {
                  [counts.morning, counts.afternoon, counts.evening].filter(
                    (c) => c > 0
                  ).length
                }{" "}
                window
                {[counts.morning, counts.afternoon, counts.evening].filter(
                  (c) => c > 0
                ).length === 1
                  ? ""
                  : "s"}
              </p>
            </div>
          </motion.div>
        </section>

        {/* INTERACTIVE 24-HOUR CIRCADIAN DOSE RULER */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="pf-bento-card mt-6 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EA1B40]">
                24-Hour Circadian Map
              </p>
              <h2 className="mt-1 text-lg font-medium tracking-tight text-white sm:text-xl">
                Timing & absorption cadence
              </h2>
            </div>

            {/* Exact web twin of Pilloo iOS #141416 floating dock + #EA1B40 top-lit active pill */}
            <div
              role="tablist"
              aria-label="Filter by time window"
              className="pf-ios-dock inline-flex flex-wrap items-center gap-1 rounded-full p-1.5"
            >
              {filterTabs.map((tab) => {
                const selected = activeWindow === tab.key;
                const disabled = tab.key !== "all" && tab.count === 0;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    disabled={disabled}
                    onClick={() => {
                      setActiveWindow(tab.key);
                      setFocusedIds([]);
                    }}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "text-white"
                        : disabled
                        ? "cursor-not-allowed text-white/22"
                        : "text-white/60 hover:text-white/90"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="pilloo-active-window-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="pf-ios-pill-active absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      <span className="font-mono text-[10px] opacity-75">
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal 24h timeline plot — clustered by time slot with edge-aware labels */}
          <div className="mt-7">
            <div className="relative px-3 pt-10 pb-5 sm:px-5">
              {/* Base hairline rail */}
              <div className="relative h-2 rounded-full bg-white/[0.06]">
                {/* Window color bands along 24h rail */}
                <div
                  className="absolute inset-y-0 rounded-l-full opacity-35"
                  style={{
                    left: "20%",
                    width: "30%",
                    background:
                      "linear-gradient(90deg, transparent, #DF7734, transparent)",
                  }}
                />
                <div
                  className="absolute inset-y-0 opacity-35"
                  style={{
                    left: "50%",
                    width: "22%",
                    background:
                      "linear-gradient(90deg, transparent, #78A2FF, transparent)",
                  }}
                />
                <div
                  className="absolute inset-y-0 rounded-r-full opacity-40"
                  style={{
                    left: "72%",
                    width: "28%",
                    background:
                      "linear-gradient(90deg, transparent, #EA1B40, transparent)",
                  }}
                />

                {/* Clustered supplement nodes — zero overlapping labels or clipped edges */}
                {timelineClusters.map((cluster) => {
                  const pct = Math.max(
                    3,
                    Math.min(97, (cluster.minutes / 1439) * 100)
                  );
                  const meta = WINDOW_META[cluster.window];
                  const clusterIds = cluster.items.map((i) => i.id);
                  const isDimmed =
                    activeWindow !== "all" &&
                    !cluster.items.some((i) => i.safeWin === activeWindow);
                  const isFocused =
                    clusterIds.length > 0 &&
                    clusterIds.every((id) => focusedIds.includes(id)) &&
                    focusedIds.length === clusterIds.length;
                  const count = cluster.items.length;

                  const labelAlign =
                    pct < 16
                      ? "left-0 translate-x-0"
                      : pct > 84
                      ? "right-0 left-auto translate-x-0"
                      : "left-1/2 -translate-x-1/2";

                  return (
                    <button
                      key={cluster.key}
                      type="button"
                      onClick={() => {
                        setFocusedIds(isFocused ? [] : clusterIds);
                        if (
                          activeWindow !== "all" &&
                          !cluster.items.some((i) => i.safeWin === activeWindow)
                        ) {
                          setActiveWindow("all");
                        }
                      }}
                      style={{ left: `${pct}%` }}
                      className={`group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity ${
                        isDimmed ? "opacity-25" : "opacity-100"
                      }`}
                    >
                      <span
                        className={`flex items-center justify-center rounded-full border-2 border-white font-mono text-[10px] font-bold text-white transition-transform duration-200 ${
                          count > 1 ? "h-6 w-6" : "h-4.5 w-4.5"
                        } ${isFocused ? "scale-115" : "group-hover:scale-115"}`}
                        style={{
                          backgroundColor: meta.accent,
                          boxShadow: `0 0 16px ${meta.dotGlow}`,
                        }}
                      >
                        {count > 1 ? count : null}
                      </span>
                      <span
                        className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-all ${labelAlign} ${
                          isFocused
                            ? "border-white/50 bg-white font-semibold text-[#050506]"
                            : "border-white/15 bg-[#0B0B0F]/95 text-white/85 group-hover:border-white/35"
                        }`}
                      >
                        {formatClock(cluster.timeOfDay)}
                        {count > 1 ? ` · ${count} doses` : ""}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Time axis labels */}
              <div className="mt-4 flex justify-between font-mono text-[10px] text-white/40">
                <span>12 AM</span>
                <span>6 AM</span>
                <span>12 PM</span>
                <span>6 PM</span>
                <span>12 AM</span>
              </div>
            </div>

            {/* Clean wrapped time-slot legend below rail — never overlaps or clips */}
            <div className="mt-2 flex flex-wrap gap-2">
              {timelineClusters.map((cluster) => {
                const meta = WINDOW_META[cluster.window];
                const clusterIds = cluster.items.map((i) => i.id);
                const isFocused =
                  clusterIds.length > 0 &&
                  clusterIds.every((id) => focusedIds.includes(id)) &&
                  focusedIds.length === clusterIds.length;
                const names = cluster.items.map((i) => i.name).join(" · ");

                return (
                  <button
                    key={`chip-${cluster.key}`}
                    type="button"
                    onClick={() => {
                      setFocusedIds(isFocused ? [] : clusterIds);
                      if (
                        activeWindow !== "all" &&
                        !cluster.items.some((i) => i.safeWin === activeWindow)
                      ) {
                        setActiveWindow("all");
                      }
                    }}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-left text-[11px] transition ${
                      isFocused
                        ? "border-white/40 bg-white/12 text-white"
                        : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: meta.accent,
                        boxShadow: `0 0 8px ${meta.dotGlow}`,
                      }}
                    />
                    <span className="font-mono text-[10.5px] font-semibold text-white">
                      {formatClock(cluster.timeOfDay)}
                    </span>
                    <span className="text-white/60">{names}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* TOP-LIT NEON BENTO SUPPLEMENT CARDS */}
        <section className="mt-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <h2 className="text-sm font-medium text-white/70">
              {activeWindow === "all"
                ? `All scheduled supplements (${visibleItems.length})`
                : `${WINDOW_META[activeWindow].label} stack (${visibleItems.length})`}
            </h2>
            {focusedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setFocusedIds([])}
                className="font-mono text-[11px] text-[#EA1B40] hover:underline"
              >
                Clear highlight
              </button>
            )}
          </div>

          <motion.div layout className="grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => {
                const meta = WINDOW_META[item.safeWin];
                const WindowIcon = meta.icon;
                const isFocused = focusedIds.includes(item.id);

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() =>
                      setFocusedIds(
                        isFocused && focusedIds.length === 1 ? [] : [item.id]
                      )
                    }
                    className={`${meta.panelClass} cursor-pointer overflow-hidden rounded-[30px] p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                      isFocused ? "ring-2 ring-white/55" : ""
                    }`}
                  >
                    {/* Top row: Supplement title + 3D Sculpted Pill Emblem */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/75">
                          <WindowIcon className="h-3 w-3" />
                          <span>{meta.label}</span>
                        </div>
                        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-white">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-white/65">
                          {[item.strength, item.serving]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>

                      <SculptedPillEmblem
                        shape={item.pillShape}
                        colorHex={item.pillColorHex}
                        accent={meta.accent}
                      />
                    </div>

                    {/* Dot-Matrix Hero Clock Time matching iOS ScheduleCard */}
                    <div className="my-5 flex items-baseline gap-2">
                      <DotMatrix
                        value={item.clock.digits}
                        height={30}
                        color="#FFFFFF"
                        glowColor={meta.dotGlow}
                      />
                      {item.clock.period && (
                        <span className="font-mono text-xs font-medium text-white/65">
                          {item.clock.period}
                        </span>
                      )}
                    </div>

                    {/* Meal condition & absorption science pill */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-white/85">
                        <Utensils className="h-3 w-3 opacity-75" />
                        <span>{item.mealCondition}</span>
                      </span>

                      {item.hint && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
                            item.hint.tone === "coffee"
                              ? "border-amber-400/30 bg-amber-400/12 text-amber-200"
                              : item.hint.tone === "meal"
                              ? "border-[#D6FF80]/30 bg-[#D6FF80]/12 text-[#E4FFAC]"
                              : "border-white/14 bg-white/[0.05] text-white/75"
                          }`}
                        >
                          {item.hint.tone === "coffee" ? (
                            <Coffee className="h-3 w-3" />
                          ) : (
                            <Sparkles className="h-3 w-3" />
                          )}
                          <span>{item.hint.badge}</span>
                        </span>
                      )}
                    </div>

                    {item.hint && (
                      <p className="mt-2.5 text-[11.5px] leading-relaxed text-white/55">
                        {item.hint.detail}
                      </p>
                    )}
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Subtle safety & landing callout band */}
        <section className="pf-bento-card mt-8 flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="pf-icon-badge flex h-12 w-12 shrink-0 items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-[#D6FF80]" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Safe 1-tap import with live interaction radar
              </h3>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#9A9CA8]">
                Copying this stack into Pilloo runs an automatic NIH upper-limit
                check, mineral spacing review, and Rx interaction scan against
                your existing regimen before anything is saved.
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/85 transition hover:bg-white/[0.1] hover:text-white"
          >
            <span>Explore Pilloo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>

      {/* Edge-to-edge brand footer matching pilloo.app FooterSection */}
      <footer className="pf-footer-ocean relative z-10 border-t border-white/[0.08] pt-12 pb-28">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <PillooBrand size="md" markColor="#D6FF80" />
            <p className="font-mono text-[11px] text-white/55">
              Feel the science of your daily stack · pilloo.app
            </p>
          </div>
          <div
            aria-hidden="true"
            className="mt-8 select-none text-center text-[clamp(4.5rem,18vw,13rem)] font-semibold leading-[0.82] tracking-[-0.06em] text-white/[0.07]"
          >
            Pilloo
          </div>
        </div>
      </footer>

      {/* STICKY FLOATING iOS-STYLE BOTTOM DOCK CTA */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <div className="pf-ios-dock pointer-events-auto flex items-center gap-2 rounded-full p-1.5">
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy stack link"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition hover:bg-white/[0.08] hover:text-white"
          >
            {copiedLink ? (
              <Check className="h-4 w-4 text-[#D6FF80]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={openQrModal}
            aria-label="Show iPhone QR code"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition hover:bg-white/[0.08] hover:text-white"
          >
            <QrCode className="h-4 w-4" />
          </button>

          <a
            href={deepLink}
            className="pf-ios-pill-active inline-flex h-11 items-center gap-2.5 rounded-full px-5 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
          >
            <PillooMark className="h-4 w-4" color="#FFFFFF" />
            <span>Copy stack into Pilloo</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* DESKTOP QR CODE MODAL (<dialog>) */}
      <dialog
        ref={qrDialogRef}
        onClick={(e) => {
          if (e.target === qrDialogRef.current) closeQrModal();
        }}
        className="pf-dialog m-auto w-[min(92vw,380px)] rounded-[32px] border border-white/15 bg-[#0A0A0D] p-6 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PillooMark className="h-4 w-4" color="#D6FF80" />
            <span className="text-sm font-semibold">Scan with iPhone</span>
          </div>
          <button
            type="button"
            onClick={closeQrModal}
            aria-label="Close QR dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-xs text-white/60">
          Point your iPhone camera at this QR code to open{" "}
          <span className="text-white">{stack.title}</span> directly in Pilloo.
        </p>

        <div
          className="mx-auto mt-5 flex aspect-square w-56 items-center justify-center rounded-3xl bg-white p-4 shadow-inner [&>svg]:h-full [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />

        <p className="mt-4 truncate text-center font-mono text-[11px] text-white/45">
          {shareUrl}
        </p>

        <div className="mt-5 flex gap-2">
          <a
            href={deepLink}
            className="pf-btn-ruby flex-1 rounded-full py-2.5 text-center text-xs font-semibold text-white"
          >
            Open on this device
          </a>
          <button
            type="button"
            onClick={handleCopyLink}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white/85 hover:bg-white/10"
          >
            {copiedLink ? "Copied" : "Copy"}
          </button>
        </div>
      </dialog>
    </div>
  );
}
