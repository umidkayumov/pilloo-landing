"use client";

import React, { useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PillooMark } from "@/components/PillooUI";

/**
 * Exact 3D perspective geometry calibrated to match the signature 3D angled
 * brushed silver-titanium iPhone mockup on https://mobile-app.framer.media/
 * (right-angled 02 Focus perspective: ~19px extruded brushed-titanium left rail,
 * machined Action + Volume buttons, thin black OLED bezel, Dynamic Island).
 */
const CANVAS_W = 414;
const CANVAS_H = 796;
const FRONT_W = 368;
const FRONT_H = 768;
const CORNER_R = 56;
const DEPTH = 46;
const PERSPECTIVE = 2800;
const YAW_DEG = 25;
const TX = 58;
const TY = 14;

const RAD = (YAW_DEG * Math.PI) / 180;
const COS = Math.cos(RAD);
const SIN = Math.sin(RAD);

function project3D(x: number, y: number, z: number): [number, number] {
  const yr = y - FRONT_H / 2;
  const x3 = x * COS + z * SIN;
  const z3 = -x * SIN + z * COS;
  const sc = PERSPECTIVE / (PERSPECTIVE - z3);
  return [TX + x3 * sc, TY + FRONT_H / 2 + yr * sc];
}

function fmt(pt: [number, number]): string {
  return `${pt[0].toFixed(2)} ${pt[1].toFixed(2)}`;
}

function sampleCorner(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
  z: number,
  step = 4
): [number, number][] {
  const pts: [number, number][] = [];
  for (let a = startDeg; a <= endDeg; a += step) {
    const ar = (a * Math.PI) / 180;
    pts.push(project3D(cx + r * Math.cos(ar), cy + r * Math.sin(ar), z));
  }
  return pts;
}

function buildProjectedRoundedRectPath(z: number, expand = 0): string {
  const r = CORNER_R + expand;
  const minX = -expand;
  const minY = -expand;
  const maxX = FRONT_W + expand;
  const maxY = FRONT_H + expand;

  const pts = [
    ...sampleCorner(minX + r, minY + r, r, 180, 270, z),
    ...sampleCorner(maxX - r, minY + r, r, 270, 360, z),
    ...sampleCorner(maxX - r, maxY - r, r, 0, 90, z),
    ...sampleCorner(minX + r, maxY - r, r, 90, 180, z),
  ];

  return `M ${pts.map(fmt).join(" L ")} Z`;
}

/**
 * Exact outer silhouette uniting the back titanium shell (z = -DEPTH) and the
 * front bezel outer chamfer (z = 0), plus the ruled brushed-titanium left band.
 */
function buildChassisPaths() {
  const expand = 2.2;
  const r = CORNER_R + expand;
  const minX = -expand;
  const minY = -expand;
  const maxX = FRONT_W + expand;
  const maxY = FRONT_H + expand;

  // Left-facing side band from bottom-left (108deg) around left (180deg) to top-left (266deg)
  const backSide = [
    ...sampleCorner(minX + r, maxY - r, r, 108, 180, -DEPTH, 4),
    ...sampleCorner(minX + r, minY + r, r, 180, 266, -DEPTH, 4),
  ];
  const frontSide = [
    ...sampleCorner(minX + r, maxY - r, r, 108, 180, 0, 4),
    ...sampleCorner(minX + r, minY + r, r, 180, 266, 0, 4),
  ];

  // Closed titanium side-wall ribbon (z = -DEPTH -> z = 0)
  const sideBandPts = [...backSide, ...[...frontSide].reverse()];
  const sideBandPath = `M ${sideBandPts.map(fmt).join(" L ")} Z`;

  // Full outer metallic chassis silhouette (used for unified drop shadow & top/right chamfer)
  const outerHullPts = [
    ...backSide,
    ...sampleCorner(maxX - r, minY + r, r, 270, 360, 0, 4),
    ...sampleCorner(maxX - r, maxY - r, r, 0, 90, 0, 4),
    ...sampleCorner(minX + r, maxY - r, r, 90, 108, 0, 4),
  ];
  const outerHullPath = `M ${outerHullPts.map(fmt).join(" L ")} Z`;

  // Subtle curved inner highlight ridge along the titanium side wall (z = -DEPTH * 0.28)
  const ridgePts = [
    ...sampleCorner(minX + r, maxY - r, r, 118, 180, -DEPTH * 0.28, 6),
    ...sampleCorner(minX + r, minY + r, r, 180, 258, -DEPTH * 0.28, 6),
  ];
  const ridgePath = `M ${ridgePts.map(fmt).join(" L ")}`;

  // Secondary satin reflection strip along the outer curve (z = -DEPTH * 0.78)
  const outerRidgePts = [
    ...sampleCorner(minX + r, maxY - r, r, 118, 180, -DEPTH * 0.78, 6),
    ...sampleCorner(minX + r, minY + r, r, 180, 258, -DEPTH * 0.78, 6),
  ];
  const outerRidgePath = `M ${outerRidgePts.map(fmt).join(" L ")}`;

  // Upper-left & lower-left antenna band breaks across the titanium chassis
  const antennaTop = [
    project3D(minX, 82, -DEPTH + 1),
    project3D(minX, 82, -1),
  ];
  const antennaTopPath = `M ${fmt(antennaTop[0])} L ${fmt(antennaTop[1])}`;

  const antennaBottom = [
    project3D(minX, FRONT_H - 82, -DEPTH + 1),
    project3D(minX, FRONT_H - 82, -1),
  ];
  const antennaBottomPath = `M ${fmt(antennaBottom[0])} L ${fmt(antennaBottom[1])}`;

  // Front outer chamfer outline at z = 0
  const frontChamferPath = buildProjectedRoundedRectPath(0, expand);

  return {
    outerHullPath,
    sideBandPath,
    ridgePath,
    outerRidgePath,
    antennaTopPath,
    antennaBottomPath,
    frontChamferPath,
  };
}

const CHASSIS_PATHS = buildChassisPaths();

interface HardwareButtonSpec {
  id: string;
  yStart: number;
  height: number;
}

const LEFT_BUTTONS: HardwareButtonSpec[] = [
  { id: "action", yStart: 150, height: 32 },
  { id: "vol-up", yStart: 206, height: 60 },
  { id: "vol-down", yStart: 282, height: 60 },
];

function buildButtonGeometry(yStart: number, height: number) {
  const zFront = -DEPTH * 0.3;
  const zBack = -DEPTH * 0.74;
  const zCenter = (zFront + zBack) / 2;
  const top = project3D(-2.2, yStart, zCenter);
  const bot = project3D(-2.2, yStart + height, zCenter);
  const leftEdge = project3D(-2.2, yStart + height / 2, zBack);
  const rightEdge = project3D(-2.2, yStart + height / 2, zFront);

  const w = Math.max(5.5, rightEdge[0] - leftEdge[0]);
  const x = leftEdge[0];
  const y = top[1];
  const h = bot[1] - top[1];

  return { x, y, w, h, rx: w / 2 };
}

const BUTTON_GEOMS = LEFT_BUTTONS.map((b) => ({
  ...b,
  ...buildButtonGeometry(b.yStart, b.height),
}));

interface IPhoneMockupProps {
  children: React.ReactNode;
  /**
   * When true, children fill 100% of the OLED display (for real iOS screenshots
   * that already include the native 9:41 status bar & Dynamic Island slot).
   */
  nativeScreen?: boolean;
  islandAccent?: string;
  islandStatus?: string;
  floatingBadge?: {
    label: string;
    accent: string;
    icon: React.ReactNode;
    onClick?: () => void;
    title?: string;
  };
  /** Visual accent glow softly reflected behind the titanium frame */
  ambientGlow?: string;
}

/**
 * 3D angled brushed silver-titanium iPhone hardware mockup inspired by
 * https://mobile-app.framer.media/ (Pico) with live interactive or real native
 * iOS app screens, Dynamic Island, and floating status pill.
 */
export function IPhoneMockup({
  children,
  nativeScreen = false,
  islandAccent = "#D6FF80",
  islandStatus,
  floatingBadge,
  ambientGlow = "#ED1F43",
}: IPhoneMockupProps) {
  const uid = useId().replace(/:/g, "");
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative overflow-clip rounded-[36px] sm:rounded-[40px] border border-white/12 bg-[#0B0B0E] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.94)]">
      {/* Subtle luminous top rim accent matching Pilloo's obsidian glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Dynamic soft studio radial backlight keyed to active feature accent */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(68% 58% at 56% 18%, ${ambientGlow}24 0%, rgba(255,255,255,0.045) 44%, transparent 78%)`,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Cropped Showcase Stage — matches mobile-app.framer.media's overflow-clip framing */}
      <div className="relative flex h-[560px] sm:h-[650px] w-full items-start justify-center overflow-clip pt-6 sm:pt-8">
        {/* Scaled rigid 414x796 hardware + 3D screen unit (zero alignment drift across breakpoints) */}
        <div
          className="relative shrink-0 origin-top scale-[0.76] min-[420px]:scale-[0.84] sm:scale-[0.9] lg:scale-[0.87] xl:scale-[0.92]"
          style={{ width: CANVAS_W, height: CANVAS_H }}
        >
          {/* Ambient depth shadow behind titanium frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 top-8 h-[680px] w-[320px] rounded-[64px] bg-black/80 blur-[36px]"
          />

          {/* LAYER 1: Photorealistic 3D Extruded Brushed Silver-Titanium Hardware Chassis */}
          <svg
            width={CANVAS_W}
            height={CANVAS_H}
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-visible"
          >
            <defs>
              {/* Horizontal cylindrical brushed titanium sheen across left chassis thickness */}
              <linearGradient
                id={`${uid}-ti-band`}
                x1="36"
                y1="0"
                x2="64"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#6D727A" />
                <stop offset="16%" stopColor="#C8CCD4" />
                <stop offset="38%" stopColor="#F5F7FA" />
                <stop offset="62%" stopColor="#C4C8D0" />
                <stop offset="84%" stopColor="#858A93" />
                <stop offset="100%" stopColor="#464A52" />
              </linearGradient>

              {/* Vertical studio overhead lighting sweep along the curved titanium edge */}
              <linearGradient
                id={`${uid}-ti-vert`}
                x1="0"
                y1="14"
                x2="0"
                y2="760"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="10%" stopColor="#F0F2F6" stopOpacity="0.22" />
                <stop offset="28%" stopColor="#90959E" stopOpacity="0.16" />
                <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.26" />
                <stop offset="78%" stopColor="#6C717A" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2A2D33" stopOpacity="0.4" />
              </linearGradient>

              {/* Outer metallic titanium perimeter chamfer around top & right bezel */}
              <linearGradient
                id={`${uid}-ti-rim`}
                x1="44"
                y1="14"
                x2="376"
                y2="740"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F2F4F8" />
                <stop offset="22%" stopColor="#B8BDC6" />
                <stop offset="48%" stopColor="#E6E9EE" />
                <stop offset="78%" stopColor="#898E97" />
                <stop offset="100%" stopColor="#C7CBD2" />
              </linearGradient>

              {/* Machined 3D metallic button cap gradient */}
              <linearGradient
                id={`${uid}-btn-cap`}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#8D929A" />
                <stop offset="32%" stopColor="#F4F6F9" />
                <stop offset="70%" stopColor="#C7CBD2" />
                <stop offset="100%" stopColor="#6B7078" />
              </linearGradient>
            </defs>

            {/* Unified outer titanium metallic shell */}
            <path
              d={CHASSIS_PATHS.outerHullPath}
              fill={`url(#${uid}-ti-rim)`}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="0.9"
            />

            {/* Extruded left & top-left 3D brushed silver titanium side band */}
            <path
              d={CHASSIS_PATHS.sideBandPath}
              fill={`url(#${uid}-ti-band)`}
            />
            <path
              d={CHASSIS_PATHS.sideBandPath}
              fill={`url(#${uid}-ti-vert)`}
            />

            {/* Satin cylindrical micro-specular ridges running along the titanium band */}
            <path
              d={CHASSIS_PATHS.outerRidgePath}
              stroke="rgba(255,255,255,0.58)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d={CHASSIS_PATHS.ridgePath}
              stroke="rgba(35,38,44,0.34)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Subtle top & bottom antenna band breaks */}
            <path
              d={CHASSIS_PATHS.antennaTopPath}
              stroke="#5D626B"
              strokeWidth="3.2"
              strokeLinecap="butt"
              opacity="0.72"
            />
            <path
              d={CHASSIS_PATHS.antennaBottomPath}
              stroke="#5D626B"
              strokeWidth="3.2"
              strokeLinecap="butt"
              opacity="0.72"
            />

            {/* Outer subtle dark metallic contour for razor-sharp edge separation */}
            <path
              d={CHASSIS_PATHS.outerHullPath}
              fill="none"
              stroke="rgba(16,18,22,0.55)"
              strokeWidth="1"
            />

            {/* Front rim silhouette reinforcement */}
            <path
              d={CHASSIS_PATHS.frontChamferPath}
              fill="#070709"
              stroke={`url(#${uid}-ti-rim)`}
              strokeWidth="2.4"
            />

            {/* Sculpted 3D Action, Volume Up & Volume Down titanium hardware buttons */}
            {BUTTON_GEOMS.map((btn) => (
              <g key={btn.id}>
                {/* Recessed machined housing groove */}
                <rect
                  x={btn.x - 1.4}
                  y={btn.y - 1.4}
                  width={btn.w + 2.8}
                  height={btn.h + 2.8}
                  rx={btn.rx + 1.4}
                  fill="#40444C"
                  opacity="0.82"
                />
                {/* Raised machined titanium pill */}
                <rect
                  x={btn.x - 0.8}
                  y={btn.y}
                  width={btn.w + 0.6}
                  height={btn.h}
                  rx={btn.rx}
                  fill={`url(#${uid}-btn-cap)`}
                  stroke="rgba(255,255,255,0.62)"
                  strokeWidth="0.65"
                />
                {/* Specular highlight line down button face */}
                <line
                  x1={btn.x + btn.w * 0.28}
                  y1={btn.y + 3}
                  x2={btn.x + btn.w * 0.28}
                  y2={btn.y + btn.h - 3}
                  stroke="rgba(255,255,255,0.72)"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </svg>

          {/* LAYER 2: 3D Perspective Front OLED Bezel + Live Interactive iOS Screen */}
          <div
            className="absolute z-20"
            style={{
              left: TX,
              top: TY,
              width: FRONT_W,
              height: FRONT_H,
              transformOrigin: "0 50%",
              transform: `perspective(${PERSPECTIVE}px) rotateY(${YAW_DEG}deg)`,
              transformStyle: "flat",
            }}
          >
            {/* Outer brushed silver-titanium front chamfer ring */}
            <div
              className="relative h-full w-full p-[2.5px]"
              style={{
                borderRadius: CORNER_R,
                background:
                  "linear-gradient(148deg, #F3F5F8 0%, #B7BCC5 24%, #E6E9EF 52%, #7D828B 82%, #CFD3DA 100%)",
                boxShadow: "inset 0 0 0 0.75px rgba(255,255,255,0.45)",
              }}
            >
              {/* Uniform jet-black OLED display bezel */}
              <div
                className="relative h-full w-full bg-[#050507] p-[10.5px]"
                style={{ borderRadius: CORNER_R - 2.5 }}
              >
                {/* Inner Curved OLED Screen */}
                <div
                  className="relative flex h-full w-full flex-col overflow-clip bg-[#050506] text-white"
                  style={{
                    borderRadius: CORNER_R - 13,
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                  }}
                >
                  {nativeScreen ? (
                    <>
                      {/* Real Native iOS App Screen (full-bleed 9:19.56 OLED) */}
                      <div className="relative h-full w-full overflow-clip">
                        {children}
                      </div>

                      {/* Subtle physical Dynamic Island hardware glass + sapphire camera glint aligned over native slot */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-[11px] z-20 -translate-x-1/2 flex h-[28px] w-[104px] items-center justify-end rounded-full bg-black px-2.5 shadow-[0_0_0_0.6px_rgba(255,255,255,0.07)]"
                      >
                        <span className="relative flex h-[10px] w-[10px] items-center justify-center rounded-full bg-[#0D111A] ring-1 ring-white/10">
                          <span className="h-[4px] w-[4px] rounded-full bg-gradient-to-tr from-[#1D4ED8]/60 via-[#60A5FA]/70 to-white/60" />
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* iOS Status Bar + Dynamic Island */}
                      <div className="relative z-20 flex h-[48px] shrink-0 items-center justify-between px-6 pt-1.5 select-none">
                        <span className="text-[13px] font-semibold tracking-[-0.02em] text-white">
                          9:41
                        </span>

                        {/* Authentic Pill-Shaped Dynamic Island with subtle live Pilloo accent */}
                        <div className="absolute left-1/2 top-[11px] -translate-x-1/2 flex h-[28px] min-w-[106px] items-center justify-between gap-2 rounded-full bg-black px-2.5 shadow-[0_0_0_0.75px_rgba(255,255,255,0.08)]">
                          <span className="flex items-center gap-1.5">
                            <PillooMark
                              className="h-3 w-3 shrink-0"
                              color={islandAccent}
                            />
                            {islandStatus && (
                              <span
                                className="max-w-[54px] truncate font-mono text-[8.5px] font-medium tracking-tight"
                                style={{ color: islandAccent }}
                              >
                                {islandStatus}
                              </span>
                            )}
                          </span>
                          {/* Subtle sapphire front-camera lens glint */}
                          <span
                            aria-hidden="true"
                            className="relative flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-[#0D111A] ring-1 ring-white/10"
                          >
                            <span className="h-[4px] w-[4px] rounded-full bg-gradient-to-tr from-[#1D4ED8]/60 via-[#60A5FA]/70 to-white/60" />
                          </span>
                        </div>

                        {/* Signal, Wi-Fi & Battery icons */}
                        <div
                          aria-hidden="true"
                          className="flex items-center gap-[5px] text-white"
                        >
                          <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor">
                            <rect x="0" y="6.5" width="2.5" height="3.5" rx="0.7" />
                            <rect x="4" y="4.5" width="2.5" height="5.5" rx="0.7" />
                            <rect x="8" y="2.2" width="2.5" height="7.8" rx="0.7" />
                            <rect x="12" y="0" width="2.5" height="10" rx="0.7" />
                          </svg>
                          <svg width="13" height="10" viewBox="0 0 14 10" fill="none">
                            <path
                              d="M1 3.2C4.3 0.3 9.7 0.3 13 3.2"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                            <path
                              d="M3.3 5.7C5.4 3.9 8.6 3.9 10.7 5.7"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                            <circle cx="7" cy="8.4" r="1.2" fill="currentColor" />
                          </svg>
                          <svg width="21" height="10" viewBox="0 0 22 10" fill="none">
                            <rect
                              x="0.7"
                              y="0.7"
                              width="18"
                              height="8.6"
                              rx="2.6"
                              stroke="currentColor"
                              strokeOpacity="0.45"
                              strokeWidth="1.1"
                            />
                            <rect
                              x="2.3"
                              y="2.2"
                              width="14.2"
                              height="5.6"
                              rx="1.3"
                              fill="currentColor"
                            />
                            <path
                              d="M20.2 3.4V6.6C21 6.3 21.4 5.7 21.4 5C21.4 4.3 21 3.7 20.2 3.4Z"
                              fill="currentColor"
                              fillOpacity="0.55"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* Live Interactive Pilloo iOS Screen Content */}
                      <div className="relative flex-1 overflow-hidden px-4 pb-5 pt-1">
                        {children}
                      </div>
                    </>
                  )}

                  {/* Subtle diagonal OLED glass specular highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30"
                    style={{
                      background:
                        "linear-gradient(126deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 26%, transparent 44%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom edge smooth dark vignette blend right at the clipped frame border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-20"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(11,11,14,0.85) 86%, #0B0B0E 100%)",
          }}
        />

        {/* Signature Floating White Pill Badge (exact mobile-app.framer.media 02 Focus placement) */}
        {floatingBadge && (
          <div className="absolute bottom-6 left-5 sm:bottom-8 sm:left-8 z-30">
            <AnimatePresence mode="wait">
              <motion.div
                key={floatingBadge.label}
                initial={
                  prefersReduced ? false : { opacity: 0, y: 10, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced ? undefined : { opacity: 0, y: -6, scale: 0.96 }
                }
                transition={{
                  type: "spring",
                  bounce: 0,
                  duration: 0.45,
                }}
              >
                {floatingBadge.onClick ? (
                  <button
                    type="button"
                    onClick={floatingBadge.onClick}
                    title={floatingBadge.title}
                    className="inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-3 pr-4.5 text-[12.5px] font-medium tracking-[-0.015em] text-[#131210] shadow-[0_18px_38px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.9)] transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: `${floatingBadge.accent}24`,
                        color: "#131210",
                      }}
                    >
                      {floatingBadge.icon}
                    </span>
                    <span className="whitespace-nowrap">
                      {floatingBadge.label}
                    </span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-3 pr-4.5 text-[12.5px] font-medium tracking-[-0.015em] text-[#131210] shadow-[0_18px_38px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.9)]">
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: `${floatingBadge.accent}24`,
                        color: "#131210",
                      }}
                    >
                      {floatingBadge.icon}
                    </span>
                    <span className="whitespace-nowrap">
                      {floatingBadge.label}
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
