import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "NFC Pillbox Sticker — Pilloo",
  description:
    "Tap your iPhone on your Pilloo NFC pill organizer sticker to log your supplement stack in one tap.",
};

interface PageProps {
  params: Promise<{ tagId: string }>;
}

async function NFCBody({ params }: PageProps) {
  const { tagId } = await params;
  const deepLink = `vitaloop://nfc/${encodeURIComponent(tagId)}`;

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="rounded-[28px] border border-white/12 bg-[#0b0b0f] p-8 shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6FF80]/15 text-2xl font-bold text-[#D6FF80]">
          p
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-white">
          Pilloo NFC Pillbox Sticker
        </h1>
        <p className="mt-2 text-sm text-white/65">
          Sticker ID <span className="font-mono text-white/90">{tagId}</span>.
          Open this tap in the Pilloo iOS app to log your paired supplement
          stack, update Dynamic Island, and sync Apple Watch instantly.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href={deepLink}
            className="inline-flex items-center justify-center rounded-full bg-[#D6FF80] px-6 py-3 text-sm font-semibold text-[#050506] transition hover:brightness-105"
          >
            Log Now in Pilloo
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 transition hover:bg-white/10"
          >
            Learn more at pilloo.app
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function NFCTagPage(props: PageProps) {
  return (
    <main className="min-h-screen bg-[#050506] text-white">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-sm text-white/50">
            Opening Pilloo NFC sticker…
          </div>
        }
      >
        <NFCBody {...props} />
      </Suspense>
    </main>
  );
}
