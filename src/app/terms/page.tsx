import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PillooBrand } from "@/components/PillooUI";

export const metadata: Metadata = {
  title: "Terms of Use — Pilloo",
  description:
    "Terms of Use, educational non-medical disclaimer, and Apple App Store subscription terms for Pilloo.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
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
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-normal tracking-[-0.03em] text-white sm:text-4xl">
          Terms of Use
        </h1>
        <p className="mt-3 font-mono text-xs text-white/50">
          Effective date: December 23, 2026 · pilloo.app
        </p>

        <div className="mt-8 rounded-[22px] border border-[#ED1F43]/35 bg-[#ED1F43]/[0.07] p-5 text-[13.5px] leading-relaxed text-white/88">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#FF7D8E]">
            Important Medical Disclaimer
          </p>
          <p className="mt-2">
            Pilloo is an educational supplement routine organizer and reference
            screening tool — <strong>not</strong> a medical device, clinical
            decision system, or substitute for professional medical advice,
            diagnosis, or treatment. Always verify bottle labels, nutrient
            dosages, prescription drug interactions, and bloodwork results with
            a qualified physician or pharmacist before starting, stopping, or
            changing any supplement or medication.
          </p>
        </div>

        <div className="mt-10 space-y-8 text-[14.5px] leading-[1.78] text-white/78">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing pilloo.app, joining our waitlist, or using the Pilloo
              iOS and watchOS applications, you agree to these Terms of Use and
              our{" "}
              <Link
                href="/privacy"
                className="text-white underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              2. Educational Screening &amp; User Verification
            </h2>
            <p>
              OCR bottle scans, barcode lookups (sourced from the NIH Dietary
              Supplement Label Database), lab PDF extractions, nutrient upper
              limits, and prescription interaction checks (referencing NIH
              Office of Dietary Supplements fact sheets) can be incomplete or
              affected by printing variations, regional formulations, or
              individual health conditions. You are responsible for reviewing
              and confirming all scanned labels, schedules, and dosages before
              saving or relying on them.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              3. Free Tier &amp; Pilloo Pro Subscriptions
            </h2>
            <p>
              Pilloo offers a free tier alongside optional auto-renewing{" "}
              <strong className="text-white">Pilloo Pro</strong> subscriptions
              processed through Apple’s App Store (annual plan at $69.99/year
              with a 7-day free trial for eligible new subscribers, or monthly
              at $11.99/month; exact local pricing is displayed by Apple at
              purchase confirmation).
            </p>
            <p>
              Payment is charged to your Apple Account at confirmation of
              purchase or after any applicable free trial ends. Subscriptions
              renew automatically unless cancelled at least 24 hours before the
              end of the current billing period in your Apple Account Settings.
              Cancelling Pro keeps your existing records accessible for export.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              4. Shared Stack Links &amp; Acceptable Use
            </h2>
            <p>
              When publishing a public stack link (`pilloo.app/s/...`), you are
              responsible for ensuring the title and contents do not contain
              unlawful, deceptive, or harmful medical claims. We may disable
              public links that violate these terms or abuse our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">
              5. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p>
              Pilloo is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis without warranties of any kind. To the
              maximum extent permitted by applicable law, Pilloo is not liable
              for indirect, incidental, or consequential damages arising from
              reliance on reminders, notifications (which depend on iOS system
              scheduling and permissions), scanned data, or educational
              interaction references.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white">6. Contact</h2>
            <p>
              For support, billing guidance, or legal notices, email{" "}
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
