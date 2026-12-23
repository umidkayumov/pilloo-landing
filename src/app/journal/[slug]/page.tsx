import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, ExternalLink } from "lucide-react";
import { PillooBrand } from "@/components/PillooUI";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getJournalArticle, JOURNAL_ARTICLES } from "@/lib/journal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) {
    return { title: "Playbook not found — Pilloo" };
  }
  return {
    title: `${article.title} — Pilloo Journal`,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `https://pilloo.app/journal/${article.slug}`,
      siteName: "Pilloo",
      type: "article",
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#050506]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[920px] items-center justify-between px-6 py-4 sm:px-8">
          <Link href="/" aria-label="Back to Pilloo home">
            <PillooBrand size="md" />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/#journal"
              className="inline-flex items-center gap-1.5 text-xs text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All playbooks
            </Link>
            <Link
              href="/#waitlist"
              className="pf-btn-ruby inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium text-white"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[780px] px-6 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1"
            style={{ color: article.accent }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: article.accent }}
            />
            {article.category}
          </span>
          <span>{article.date}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-normal leading-[1.12] tracking-[-0.035em] text-white sm:text-[2.65rem]">
          {article.title}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#9A9CA8]">
          {article.excerpt}
        </p>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0E0E12]">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            unoptimized
            priority
            sizes="(max-width: 780px) 100vw, 780px"
            className="object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,6,0.08) 0%, rgba(5,5,6,0.5) 100%)",
            }}
          />
        </div>

        {/* Key Takeaways */}
        <section
          aria-label="Key takeaways"
          className="mt-8 rounded-[24px] border border-white/12 bg-[#09090C] p-6"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6FF80]">
            Key Takeaways
          </p>
          <ul className="mt-3.5 space-y-2.5 text-[13.5px] leading-relaxed text-white/85">
            {article.takeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED1F43]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full Article Sections */}
        <article className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((para) => (
                <p
                  key={para}
                  className="text-[15px] leading-[1.78] text-white/78"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </article>

        {/* NIH Sources */}
        <section className="mt-12 rounded-[24px] border border-white/10 bg-[#09090C] p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
            References &amp; Sources
          </p>
          <ul className="mt-3.5 space-y-2.5">
            {article.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  <span>{src.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/50" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-white/[0.08] pt-4 text-[12px] leading-relaxed text-[#8B8D98]">
            Educational information only — not medical advice, diagnosis, or
            treatment. Always confirm supplement doses, prescription
            interactions, and bloodwork decisions with your physician or
            pharmacist.
          </p>
        </section>

        {/* Inline Waitlist CTA */}
        <section className="mt-12 rounded-[28px] border border-white/12 bg-[#09090C] p-7 sm:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ED1F43]">
            Early Access
          </p>
          <h2 className="mt-2 text-2xl font-normal tracking-[-0.025em] text-white">
            Get Pilloo for iPhone &amp; Apple Watch
          </h2>
          <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-[#9A9CA8]">
            Join the waitlist for TestFlight and App Store launch access —
            including free NIH DSLD barcode lookups, Coffee Buffer timing, and
            on-device Rx safety checks.
          </p>
          <WaitlistForm
            source={`journal-${article.slug}`}
            variant="full"
            className="mt-5"
          />
        </section>

        {/* Related Playbooks */}
        <section className="mt-14 border-t border-white/[0.08] pt-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
            More Playbooks
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/journal/${item.slug}`}
                className="group rounded-[22px] border border-white/10 bg-[#09090B] p-5 transition-colors hover:border-white/25"
              >
                <div className="flex items-center justify-between font-mono text-[10.5px] text-white/50">
                  <span style={{ color: item.accent }}>{item.category}</span>
                  <span>{item.readTime}</span>
                </div>
                <p className="mt-2.5 text-[15px] font-medium leading-snug text-white">
                  {item.title}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs text-white/65 group-hover:text-white">
                  Read playbook
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
