"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Approved Pilloo Capsule P SVG mark from native-ios/Shared/PillooBrand.swift
 */
export function PillooMark({
  className = "w-5 h-5",
  color = "#FFFFFF",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30 112V52C30 29 46 14 68 14C91 14 107 30 107 52C107 75 91 91 68 91H53V112ZM57 45C52 52 54 61 60 65C67 70 76 68 81 61L84 56C89 49 87 40 81 36C74 31 65 33 60 40Z"
      />
    </svg>
  );
}

/**
 * Crisp Paceform-styled Pilloo brand lockup ("Pilloo.")
 */
export function PillooBrand({
  size = "md",
  markColor = "#FFFFFF",
}: {
  size?: "sm" | "md" | "lg";
  markColor?: string;
}) {
  const icon = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" }[size];
  const text = {
    sm: "text-sm tracking-[-0.025em]",
    md: "text-base tracking-[-0.03em]",
    lg: "text-xl tracking-[-0.03em]",
  }[size];

  return (
    <span className="inline-flex items-center gap-2 font-medium text-white select-none">
      <PillooMark className={icon} color={markColor} />
      <span className={text}>Pilloo.</span>
    </span>
  );
}

/**
 * Genuine Pilloo 9-row circular dot-matrix glyph table (ported from DesignSystem.swift)
 * Matches the circular LED dot digits in Paceform Images 2, 4, and 7!
 */
const GLYPHS: Record<string, { width: number; rows: number[] }> = {
  "0": { width: 6, rows: [12, 18, 33, 33, 33, 33, 33, 18, 12] },
  "1": { width: 6, rows: [28, 4, 4, 4, 4, 4, 4, 4, 31] },
  "2": { width: 6, rows: [30, 33, 1, 2, 4, 8, 16, 32, 63] },
  "3": { width: 6, rows: [30, 33, 1, 2, 12, 2, 1, 33, 30] },
  "4": { width: 6, rows: [2, 6, 10, 18, 34, 63, 2, 2, 2] },
  "5": { width: 6, rows: [63, 32, 32, 60, 2, 1, 1, 33, 30] },
  "6": { width: 6, rows: [14, 17, 32, 46, 49, 33, 33, 18, 12] },
  "7": { width: 6, rows: [63, 1, 2, 4, 4, 8, 8, 16, 16] },
  "8": { width: 6, rows: [12, 18, 33, 18, 12, 18, 33, 18, 12] },
  "9": { width: 6, rows: [12, 18, 33, 33, 19, 13, 1, 34, 28] },
  "+": { width: 5, rows: [0, 0, 4, 4, 31, 4, 4, 0, 0] },
  "-": { width: 5, rows: [0, 0, 0, 0, 31, 0, 0, 0, 0] },
  ":": { width: 1, rows: [0, 0, 1, 0, 0, 0, 1, 0, 0] },
  ".": { width: 2, rows: [0, 0, 0, 0, 0, 0, 0, 0, 2] },
  "%": { width: 5, rows: [25, 25, 2, 4, 4, 8, 16, 19, 19] },
  K: { width: 5, rows: [17, 18, 20, 24, 24, 20, 18, 17, 17] },
};

export function DotMatrix({
  value,
  height = 38,
  color = "#FFFFFF",
  glowColor = "rgba(255,255,255,0.45)",
  className = "",
}: {
  value: string;
  height?: number;
  color?: string;
  glowColor?: string;
  className?: string;
}) {
  const chars = Array.from(value.toUpperCase());
  const spacing = 2;
  const cell = height / 9;
  const radius = cell * 0.34;

  let totalCols = 0;
  chars.forEach((ch, idx) => {
    const g = GLYPHS[ch];
    if (!g) return;
    totalCols += g.width + (idx < chars.length - 1 ? spacing : 0);
  });

  const width = Math.max(cell * 4, totalCols * cell);
  const dots: Array<{ cx: number; cy: number; key: string }> = [];

  let cursor = 0;
  chars.forEach((ch, ci) => {
    const g = GLYPHS[ch];
    if (!g) return;
    g.rows.forEach((bits, r) => {
      for (let c = 0; c < g.width; c++) {
        if (bits & (1 << (g.width - 1 - c))) {
          dots.push({
            cx: (cursor + c + 0.5) * cell,
            cy: (r + 0.5) * cell,
            key: `${ci}-${r}-${c}`,
          });
        }
      }
    });
    cursor += g.width + spacing;
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={value}
      className={className}
      style={{
        filter: glowColor ? `drop-shadow(0 0 6px ${glowColor})` : undefined,
      }}
    >
      {dots.map((d) => (
        <circle key={d.key} cx={d.cx} cy={d.cy} r={radius} fill={color} />
      ))}
    </svg>
  );
}

/**
 * Exact Paceform dark eyebrow pill with tiny pulsing crimson dot
 */
export function EyebrowPill({
  label,
  lightGlass = false,
}: {
  label: string;
  lightGlass?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-md ${
        lightGlass
          ? "border border-white/25 bg-white/[0.12] text-white/95"
          : "pf-eyebrow-dark text-white/85"
      }`}
    >
      <span className="relative flex h-1.5 w-1.5 items-center justify-center">
        <span className="pf-dot-pulse absolute inline-flex h-full w-full rounded-full bg-[#ED1F43]" />
        <span
          className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF2D55]"
          style={{ boxShadow: "0 0 8px rgba(237, 31, 67, 0.95)" }}
        />
      </span>
      {label}
    </span>
  );
}

/**
 * Exact Paceform glowing ruby-crimson CTA pill with nested pitch-black circular arrow badge (Images 3, 7)
 */
export function CrimsonArrowCTA({
  href = "#footer-cta",
  label,
  className = "",
}: {
  href?: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`pf-btn-crimson group inline-flex items-center gap-4 rounded-full pl-6 pr-1.5 py-1.5 text-[13px] font-medium text-white transition-all duration-200 ${className}`}
    >
      <span>{label}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#070709] border border-white/10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="h-3.5 w-3.5 text-white" />
      </span>
    </a>
  );
}
