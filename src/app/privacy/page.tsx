import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PillooBrand } from "@/components/PillooUI";

export const metadata: Metadata = {
  title: "Privacy Policy — Pilloo",
  description:
    "How Pilloo handles account data, Apple Health read-only signals, optional cloud vs. on-device Gemma 4 AI, shared stack links, and waitlist emails.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#050506]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[860px] items-center justify-between px-6 py-4 sm:px-8">
          <Link href="/" aria-label="Pilloo home">
            <PillooBrand size="md" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[760px] px-6 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#ED1F43]">
          Legal &amp; Privacy
        </p>
        <h1 className="mt-3 text-3xl font-normal tracking-[-0.03em] text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-white/50">
          Effective date: December 23, 2026 · pilloo.app
        </p>

        <div className="mt-10 space-y-8 text-[14.5px] leading-[1.78] text-white/78">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              1. Our Core Principle
            </h2>
            <p>
              Pilloo is designed to help you organize daily supplement routines,
              spot potential interactions, and review your own bloodwork and
              recovery patterns. We do not sell your personal health data, run
              third-party ad trackers, or use Apple Health data for advertising
              or data brokering.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              2. Information You Choose to Provide
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Waitlist signups:</strong> When
                you join the early access waitlist on pilloo.app, we store your
                email address, optional platform preference (iOS / Android), and
                the signup timestamp solely to notify you about TestFlight and
                launch availability.
              </li>
              <li>
                <strong className="text-white">Account &amp; routine data:</strong>{" "}
                When you create an account in the Pilloo iOS app, we store your
                email, display name, supplements, schedules, intake logs,
                optional prescription safety profile, bloodwork checkpoints,
                daily feel check-ins, and household/caregiver settings in our
                managed database with row-level access controls scoped to your
                account.
              </li>
              <li>
                <strong className="text-white">
                  Device storage &amp; Keychain:
                </strong>{" "}
                Authentication tokens are stored in the iOS Keychain
                (`AfterFirstUnlockThisDeviceOnly`). Recent routine state is
                cached in protected, account-scoped local storage excluded from
                unencrypted backup so offline dose logging works reliably.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              3. Apple Health (HealthKit) Data
            </h2>
            <p>
              Apple Health integration is completely optional and read-only. If
              you grant permission, Pilloo reads Sleep Analysis (duration and
              wake time for Wake-Anchored scheduling) and Heart Rate Variability
              (SDNN HRV) to compute personal correlations and N-of-1 trial
              summaries. You can disconnect Apple Health at any time inside
              Pilloo Settings or iOS Health settings. HealthKit data is never
              sold, disclosed to advertisers, or shared with third-party data
              brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              4. Barcode Lookups, Cloud AI &amp; Private Offline Mode
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">NIH DSLD barcode lookup:</strong>{" "}
                Scanning a UPC/EAN barcode queries the public NIH Dietary
                Supplement Label Database to populate supplement facts without
                sending your personal health history.
              </li>
              <li>
                <strong className="text-white">
                  Optional cloud AI scanning &amp; chat:
                </strong>{" "}
                When you choose photo label scanning, cloud lab PDF parsing, or
                cloud supplement chat, only the image or relevant prompt context
                is sent through Pilloo’s backend functions to generate the
                structured result.
              </li>
              <li>
                <strong className="text-white">
                  Private Offline Mode (Gemma 4):
                </strong>{" "}
                Pilloo Pro includes an opt-in Private Offline Mode backed by an
                on-device 42-topic NIH engine and optional locally downloaded
                Gemma 4 weights (`LiteRT-LM`). When enabled, supplement Q&amp;A
                runs locally on your iPhone with zero cloud LLM calls.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              5. Shared Stack Links &amp; Caregiver Circle
            </h2>
            <p>
              If you explicitly publish a public stack link (`pilloo.app/s/...`),
              only the supplement names, strengths, serving sizes, schedule
              times, meal hints, and generic safety summary are published.
              Personal notes, bottle prices, prescription medications, and lab
              results are automatically excluded, and you can revoke any link at
              any time. Cross-account Caregiver Circle links require an explicit
              invite code and can be revoked in one tap.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              6. Data Export &amp; Account Deletion
            </h2>
            <p>
              You own your records. Inside Pilloo Settings, you can export your
              full account backup as JSON, export supplements or intake history
              as CSV, generate a 1-page Doctor &amp; Pharmacy Summary PDF, or
              permanently delete your account and associated cloud records in
              one action. To request deletion of a waitlist email, contact{" "}
              <a
                href="mailto:support@pilloo.app"
                className="text-white underline underline-offset-4"
              >
                support@pilloo.app
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">7. Contact</h2>
            <p>
              Questions or privacy requests can be sent anytime to{" "}
              <a
                href="mailto:support@pilloo.app"
                className="text-white underline underline-offset-4"
              >
                support@pilloo.app
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
