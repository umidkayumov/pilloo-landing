"use client";

import React from "react";
import { motion, useReducedMotion, type Transition } from "framer-motion";

/**
 * Critically damped zero-bounce spring calibrated directly against the live
 * word-by-word text reveal on https://mobile-app.framer.media/
 * (tau ~111-119ms, bounce: 0, translateY +20px -> 0, blur 8px -> 0px).
 */
export const PICO_TEXT_SPRING: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.95,
};

export const PICO_BLOCK_SPRING: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.9,
};

export const PICO_VIEWPORT = {
  once: true,
  amount: 0.08,
} as const;

export interface TextRevealSegment {
  text: string;
  className?: string;
}

export type TextRevealLine = string | TextRevealSegment[];

type HeadingTag = "h1" | "h2" | "h3" | "p" | "div" | "span";

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  div: motion.div,
  span: motion.span,
} as const;

interface BlurRevealTextProps {
  lines: TextRevealLine[];
  as?: HeadingTag;
  id?: string;
  className?: string;
  /**
   * "mount" triggers immediately on page load (Hero H1);
   * "inView" triggers once when scrolled into the viewport (Section H2s).
   */
  mode?: "mount" | "inView";
  /**
   * Delay in seconds between consecutive words.
   * Defaults to 0.05s for mount (Hero H1) and 0.03s for inView (Section H2s),
   * matching the measured cadence from https://mobile-app.framer.media/.
   */
  stagger?: number;
  /** Base delay before word 0 starts animating (seconds). */
  delay?: number;
  /** Initial vertical offset in pixels (default 20px). */
  yOffset?: number;
  /** Initial blur radius in pixels (default 8px). */
  blurPx?: number;
}

interface IndexedWord {
  word: string;
  index: number;
  className?: string;
}

function normalizeLine(line: TextRevealLine): TextRevealSegment[] {
  return typeof line === "string" ? [{ text: line }] : line;
}

/**
 * Staggered word-by-word blur + slide-up + opacity reveal ported from
 * https://mobile-app.framer.media/ (Pico). Respects prefers-reduced-motion
 * and preserves accessible heading semantics via aria-label.
 */
export function BlurRevealText({
  lines,
  as = "h2",
  id,
  className,
  mode = "inView",
  stagger,
  delay = 0,
  yOffset = 20,
  blurPx = 8,
}: BlurRevealTextProps) {
  const prefersReduced = useReducedMotion();
  const wordStagger = stagger ?? (mode === "mount" ? 0.05 : 0.03);

  let wordCursor = 0;
  const parsedLines: IndexedWord[][] = lines.map((line) => {
    const segments = normalizeLine(line);
    const wordsInLine: IndexedWord[] = [];

    for (const seg of segments) {
      const tokens = seg.text.trim().split(/\s+/).filter(Boolean);
      for (const token of tokens) {
        wordsInLine.push({
          word: token,
          index: wordCursor++,
          className: seg.className,
        });
      }
    }

    return wordsInLine;
  });

  const plainText = parsedLines
    .map((line) => line.map((w) => w.word).join(" "))
    .join(" ");

  if (prefersReduced) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className}>
        {parsedLines.map((lineWords, li) => (
          <React.Fragment key={li}>
            {lineWords.map((item, wi) => (
              <React.Fragment key={item.index}>
                {item.className ? (
                  <span className={item.className}>{item.word}</span>
                ) : (
                  item.word
                )}
                {wi < lineWords.length - 1 ? " " : null}
              </React.Fragment>
            ))}
            {li < parsedLines.length - 1 ? <br /> : null}
          </React.Fragment>
        ))}
      </StaticTag>
    );
  }

  const MotionTag = MOTION_TAGS[as];

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: yOffset,
      filter: `blur(${blurPx}px)`,
    },
    visible: (wordIndex: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        ...PICO_TEXT_SPRING,
        delay: delay + wordIndex * wordStagger,
      },
    }),
  };

  const triggerProps =
    mode === "mount"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: PICO_VIEWPORT,
        };

  return (
    <MotionTag
      id={id}
      aria-label={plainText}
      className={className}
      {...triggerProps}
    >
      <span aria-hidden="true">
        {parsedLines.map((lineWords, li) => (
          <React.Fragment key={li}>
            {lineWords.map((item, wi) => (
              <React.Fragment key={item.index}>
                <motion.span
                  custom={item.index}
                  variants={wordVariants}
                  className={
                    item.className
                      ? `inline-block ${item.className}`
                      : "inline-block"
                  }
                >
                  {item.word}
                </motion.span>
                {wi < lineWords.length - 1 ? " " : null}
              </React.Fragment>
            ))}
            {li < parsedLines.length - 1 ? <br /> : null}
          </React.Fragment>
        ))}
      </span>
    </MotionTag>
  );
}

const BLOCK_OFFSETS = {
  eyebrow: 16,
  intro: 28,
  cta: 20,
} as const;

interface RevealBlockProps {
  children: React.ReactNode;
  preset?: keyof typeof BLOCK_OFFSETS;
  mode?: "mount" | "inView";
  delay?: number;
  className?: string;
}

/**
 * Companion block-level slide-up + fade entrance (no blur, zero bounce)
 * matching Pico's Eyebrow (+16px), Intro subtitle (+28px), and CTA (+20px).
 */
export function RevealBlock({
  children,
  preset = "intro",
  mode = "inView",
  delay = 0,
  className,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const y = BLOCK_OFFSETS[preset];

  const triggerProps =
    mode === "mount"
      ? {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: PICO_VIEWPORT,
        };

  return (
    <motion.div
      {...triggerProps}
      transition={{ ...PICO_BLOCK_SPRING, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
