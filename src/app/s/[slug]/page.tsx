import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import QRCode from "qrcode";
import { resolveSharedStack } from "@/lib/sharedStack";
import { SharedStackDossier } from "@/components/SharedStackDossier";
import { PillooBrand } from "@/components/PillooUI";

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
    title: `${stack.title} — Pilloo`,
    description: summary,
    openGraph: {
      title: `${stack.title} — Pilloo Protocol`,
      description: summary,
      url: `https://pilloo.app/s/${slug}`,
      siteName: "Pilloo",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${stack.title} — Pilloo Protocol`,
      description: summary,
    },
  };
}

async function StackResolver({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { d } = await searchParams;
  const stack = await resolveSharedStack(slug, d);

  const shareUrl = d
    ? `https://pilloo.app/s/${encodeURIComponent(slug)}?d=${encodeURIComponent(d)}`
    : `https://pilloo.app/s/${encodeURIComponent(slug)}`;

  const deepLink = d
    ? `vitaloop://stack/${encodeURIComponent(slug)}?d=${encodeURIComponent(d)}`
    : `vitaloop://stack/${encodeURIComponent(slug)}`;

  if (!stack) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#050506] px-6 text-center text-white">
        <div className="pf-bento-card max-w-md p-10">
          <div className="flex justify-center">
            <PillooBrand size="lg" markColor="#D6FF80" />
          </div>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white">
            Stack protocol not found
          </h1>
          <p className="mt-2 text-sm text-[#9A9CA8]">
            This Pilloo link may have been revoked by its owner or mistyped.
          </p>
          <Link
            href="/"
            className="pf-btn-ruby mt-7 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white"
          >
            Explore pilloo.app
          </Link>
        </div>
      </div>
    );
  }

  const qrSvg = await QRCode.toString(shareUrl, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#050506",
      light: "#FFFFFF",
    },
  });

  return (
    <SharedStackDossier
      stack={stack}
      deepLink={deepLink}
      shareUrl={shareUrl}
      qrSvg={qrSvg}
    />
  );
}

function DossierSkeleton() {
  return (
    <div className="min-h-screen bg-[#050506] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-[1120px] space-y-6">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="pf-bento-card h-72 animate-pulse lg:col-span-7" />
          <div className="pf-neon-panel-crimson h-72 animate-pulse rounded-[36px] lg:col-span-5" />
        </div>
        <div className="pf-bento-card h-44 animate-pulse" />
      </div>
    </div>
  );
}

export default function SharedStackPage(props: PageProps) {
  return (
    <main className="min-h-screen bg-[#050506] text-white">
      <Suspense fallback={<DossierSkeleton />}>
        <StackResolver {...props} />
      </Suspense>
    </main>
  );
}
