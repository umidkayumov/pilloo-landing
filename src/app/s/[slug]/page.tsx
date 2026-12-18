import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  formatClock,
  hexToCssColor,
  resolveSharedStack,
  type SharedStackPayload,
} from "@/lib/sharedStack";

export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ d?: string }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { d } = await searchParams;
  const stack = await resolveSharedStack(slug, d);
  if (!stack) {
    return {
      title: "Shared Stack — Pilloo",
      description: "Inspect and copy daily supplement stacks safely into Pilloo.",
    };
  }
  const summary = `${stack.items.length} supplements · ${stack.safetySummary ?? "Privacy-safe Pilloo stack"}`;
  return {
    title: `${stack.title} by ${stack.ownerDisplayName} — Pilloo`,
    description: summary,
    openGraph: {
      title: `${stack.title} — Pilloo Stack`,
      description: summary,
      url: `https://pilloo.app/s/${slug}`,
      siteName: "Pilloo",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${stack.title} — Pilloo Stack`,
      description: summary,
    },
  };
}

function PillooLogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30 112V52C30 29 46 14 68 14C91 14 107 30 107 52C107 75 91 91 68 91H53V112H30ZM57 45C52 52 54 61 60 65C67 70 76 68 81 61L84 56C89 49 87 40 81 36C74 31 65 33 60 40L57 45Z"
        fill="#D6FF80"
      />
    </svg>
  );
}

const WINDOWS: { key: string; label: string; badge: string }[] = [
  { key: "morning", label: "Morning", badge: "AM" },
  { key: "afternoon", label: "Afternoon", badge: "MID" },
  { key: "evening", label: "Evening", badge: "PM" },
];

function StackBody({
  stack,
  deepLink,
}: {
  stack: SharedStackPayload;
  deepLink: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-16">
      <header className="flex items-center justify-between gap-4 pb-10">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <PillooLogoMark />
          <span className="text-xl font-semibold tracking-tight text-white">
            pilloo
          </span>
        </Link>
        <Link
          href="/"
          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          Explore Pilloo
        </Link>
      </header>

      <section className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0b0b0f] p-6 sm:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-56 w-80 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(214,255,128,0.55) 0%, rgba(237,31,67,0.35) 55%, transparent 75%)",
          }}
        />

        <div className="relative flex flex-wrap items-center gap-2 text-xs">
          {stack.goalTag && (
            <span className="rounded-full border border-[#D6FF80]/30 bg-[#D6FF80]/12 px-3 py-1 font-medium text-[#D6FF80]">
              {stack.goalTag}
            </span>
          )}
          {stack.streakDays > 0 && (
            <span className="rounded-full border border-amber-400/30 bg-amber-400/12 px-3 py-1 font-medium text-amber-300">
              {stack.streakDays}d streak
            </span>
          )}
          <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-white/70">
            {stack.items.length} supplement{stack.items.length === 1 ? "" : "s"}
          </span>
        </div>

        <h1 className="relative mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {stack.title}
        </h1>
        <p className="relative mt-2 text-sm text-white/65">
          Shared by <span className="text-white">{stack.ownerDisplayName}</span>{" "}
          · Privacy-safe stack (notes, prices, prescriptions & labs excluded)
        </p>

        {stack.safetySummary && (
          <div className="relative mt-5 inline-flex items-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-[#D6FF80]" />
            {stack.safetySummary}
          </div>
        )}

        <div className="relative mt-8 space-y-6">
          {WINDOWS.map((win) => {
            const grouped = stack.items.filter(
              (item) => item.timeWindow.toLowerCase() === win.key
            );
            if (grouped.length === 0) return null;
            return (
              <div key={win.key}>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50">
                  <span className="rounded bg-white/8 px-2 py-0.5 font-mono text-[10px] text-white/75">
                    {win.badge}
                  </span>
                  <span>{win.label}</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {grouped.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span
                        className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white/15"
                        style={{
                          backgroundColor: hexToCssColor(item.pillColorHex),
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="truncate text-sm font-semibold text-white">
                            {item.name}
                          </h2>
                          <span className="shrink-0 font-mono text-xs text-[#D6FF80]">
                            {formatClock(item.timeOfDay)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-white/65">
                          {[item.strength, item.serving]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        <p className="mt-1 text-[11px] text-white/45">
                          {item.mealCondition}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative mt-9 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/55">
            Importing runs a live NIH Upper-Limit Radar & Rx Interaction check
            against your own stack before anything is added.
          </p>
          <a
            href={deepLink}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D6FF80] px-6 py-3 text-sm font-semibold text-[#050506] shadow-[0_8px_30px_rgba(214,255,128,0.28)] transition hover:brightness-105"
          >
            Copy stack into Pilloo
          </a>
        </div>
      </section>
    </div>
  );
}

async function StackResolver({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { d } = await searchParams;
  const stack = await resolveSharedStack(slug, d);
  const deepLink = d
    ? `vitaloop://stack/${encodeURIComponent(slug)}?d=${encodeURIComponent(d)}`
    : `vitaloop://stack/${encodeURIComponent(slug)}`;

  if (!stack) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <PillooLogoMark />
        <h1 className="mt-5 text-2xl font-semibold text-white">
          Stack link not found
        </h1>
        <p className="mt-2 text-sm text-white/60">
          This Pilloo stack link may have been revoked or mistyped.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-[#D6FF80] px-6 py-2.5 text-sm font-semibold text-[#050506]"
        >
          Back to pilloo.app
        </Link>
      </div>
    );
  }

  return <StackBody stack={stack} deepLink={deepLink} />;
}

export default function SharedStackPage(props: PageProps) {
  return (
    <main className="min-h-screen bg-[#050506] text-white">
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl px-5 py-20 text-center text-sm text-white/50">
            Loading Pilloo stack…
          </div>
        }
      >
        <StackResolver {...props} />
      </Suspense>
    </main>
  );
}
