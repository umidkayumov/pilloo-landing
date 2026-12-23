export interface JournalSource {
  label: string;
  url: string;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
}

export interface JournalArticle {
  slug: string;
  category: "Absorption" | "N-of-1 Trials" | "Biomarkers";
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  accent: string;
  takeaways: string[];
  sections: JournalSection[];
  sources: JournalSource[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "iron-coffee-timing",
    category: "Absorption",
    readTime: "3 min read",
    date: "Dec 2026",
    title: "Why Morning Coffee and Iron Compete — And How the 2-Hour Rule Works",
    excerpt:
      "Polyphenols in coffee and tea bind non-heme iron in the gut, while calcium and zinc share the same uptake pathway. Here is how to space doses cleanly.",
    image: "/images/post-absorption.webp",
    imageAlt:
      "Macro dark-studio ring of translucent amber Omega-3 softgels, pearl magnesium capsules, and metallic supplement capsules",
    accent: "#ED1F43",
    takeaways: [
      "Separate non-heme iron from coffee, tea, calcium, zinc, and magnesium by at least 2 hours.",
      "If you take thyroid medication (e.g. Levothyroxine), keep a 4-hour buffer before iron, calcium, magnesium, zinc, or fiber.",
      "Pair fat-soluble nutrients (Vitamin D3, K2, Omega-3, CoQ10) with a meal that includes dietary fat.",
    ],
    sections: [
      {
        heading: "Why one morning handful wastes expensive bottles",
        paragraphs: [
          "The most common supplement mistake isn't picking the wrong brand — it's swallowing every capsule in one handful next to morning espresso. It feels convenient, but several widely taken nutrients directly interfere with each other inside the digestive tract.",
          "Chlorogenic acid and tannins in coffee and black or green tea bind non-heme iron into insoluble complexes before intestinal cells can absorb it. Controlled human meal studies have documented reductions in non-heme iron absorption of 40% to 60% when coffee is consumed alongside an iron-containing meal or supplement.",
        ],
      },
      {
        heading: "Mineral competition and prescription spacing",
        paragraphs: [
          "Iron isn't only affected by coffee. Calcium, zinc, and high-dose magnesium compete across overlapping intestinal transport pathways, and concentrated psyllium or fiber supplements can bind minerals and fat-soluble vitamins alike.",
          "Spacing matters even more if you take prescription medications. Levothyroxine, tetracycline and fluoroquinolone antibiotics (such as doxycycline or ciprofloxacin), and oral bisphosphonates bind strongly to polyvalent minerals like iron, calcium, magnesium, and zinc — often requiring a 2- to 4-hour separation window.",
        ],
      },
      {
        heading: "A practical daily timing pattern",
        paragraphs: [
          "Instead of fighting your habits, anchor doses around real events. If you drink coffee at 7:30 AM, move iron (optionally paired with Vitamin C, which helps keep iron in its absorbable ferrous form) to mid-morning around 10:00–10:30 AM. Keep fat-soluble supplements — Vitamin D3, K2, Omega-3 fish oil, and CoQ10 — with breakfast or lunch containing healthy fats, and reserve gentle chelated magnesium for the evening.",
          "Inside Pilloo, tapping the live Coffee Buffer automatically pushes coffee-sensitive pending doses out by 2 hours on your Dynamic Island, while the Timing Optimizer flags pairwise mineral conflicts and prescription spacing rules across your active schedule.",
        ],
      },
    ],
    sources: [
      {
        label: "NIH Office of Dietary Supplements — Iron (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
      },
      {
        label: "NIH Office of Dietary Supplements — Calcium (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/",
      },
      {
        label: "NIH Office of Dietary Supplements — Vitamin D (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
      },
    ],
  },
  {
    slug: "magnesium-hrv-trial",
    category: "N-of-1 Trials",
    readTime: "3 min read",
    date: "Dec 2026",
    title: "Testing Magnesium in a 14-Day Self-Experiment With Apple Health HRV",
    excerpt:
      "Most people keep reordering sleep supplements without checking whether they actually move the needle. Here is how to run a clean 14-day N-of-1 trial.",
    image: "/images/post-hrv.webp",
    imageAlt:
      "Long-exposure cobalt-blue motion photograph illustrating nocturnal recovery and HRV balance",
    accent: "#7C3BF6",
    takeaways: [
      "Capture at least 7 days of baseline sleep duration, overnight HRV, and subjective sleep feel before adding a new bottle.",
      "Change one supplement at a time for 14 to 30 days so you know what drove the difference.",
      "Keep supplemental magnesium within the NIH adult tolerable upper limit of 350 mg/day unless directed by a clinician.",
    ],
    sections: [
      {
        heading: "Why individual supplement responses vary so widely",
        paragraphs: [
          "Population averages on supplement labels hide huge individual spread. Two people taking the exact same 200 mg dose of magnesium glycinate before bed can see opposite results depending on their baseline dietary magnesium intake, caffeine timing, stress load, and sleep schedule.",
          "That is why many cabinets slowly swell to ten bottles costing over $150 a month: each supplement was added with good intentions, and none was ever evaluated against baseline data.",
        ],
      },
      {
        heading: "Comparing common magnesium forms realistically",
        paragraphs: [
          "Magnesium glycinate binds elemental magnesium to glycine and is typically well tolerated with lower risk of loose stools, making it a common choice for evening routines. Magnesium citrate absorbs well but has a stronger osmotic effect on digestion. Magnesium L-threonate is marketed for cognitive focus, though each capsule supplies less elemental magnesium.",
          "Regardless of form, the NIH Office of Dietary Supplements sets the adult tolerable upper intake level (UL) for supplemental magnesium at 350 mg/day (excluding food intake) to avoid gastrointestinal side effects.",
        ],
      },
      {
        heading: "How to run a clean 14-day N-of-1 trial",
        paragraphs: [
          "First, hold your existing routine steady for 7 days to establish a baseline for Apple Health sleep hours, overnight SDNN HRV, and a 10-second morning feel rating (1–5). Second, introduce only the single supplement you want to test, at a consistent time relative to bedtime, and log doses daily so adherence stays above 80%.",
          "After 14 days (or 30 days for slower-acting nutrients), compare your on-stack average against your baseline window. Pilloo automates this comparison in Insights using read-only Apple Health data and your daily check-ins, helping you keep what measurably helps and stop paying for what doesn't.",
        ],
      },
    ],
    sources: [
      {
        label: "NIH Office of Dietary Supplements — Magnesium (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
      },
      {
        label: "NIH Office of Dietary Supplements — Dietary Supplements: What You Need to Know",
        url: "https://ods.od.nih.gov/factsheets/WYNTK-Consumer/",
      },
    ],
  },
  {
    slug: "bloodwork-labs-guide",
    category: "Biomarkers",
    readTime: "4 min read",
    date: "Nov 2026",
    title: "Closing the Loop With Bloodwork: Tracking Vitamin D, Ferritin, and B12",
    excerpt:
      "Supplement stacks shouldn't run on autopilot forever. Learn which blood markers pair with common supplements and when to retest with your doctor.",
    image: "/images/post-biomarkers.webp",
    imageAlt:
      "Golden-hour endurance photograph representing biomarker readiness and sustained energy",
    accent: "#F59E0B",
    takeaways: [
      "Treat bloodwork as a before-and-after checkpoint — retest key markers with your clinician roughly 90 days after a dose adjustment.",
      "Watch overlapping multi-ingredient bottles (multivitamins, greens, electrolytes) that can push Vitamin D, Vitamin A, Zinc, or Vitamin B6 over NIH upper limits.",
      "Bring a 1-page active supplement + medication summary to appointments so your doctor and pharmacist see exact doses.",
    ],
    sections: [
      {
        heading: "Why guessing doses without labs backfires",
        paragraphs: [
          "Fat-soluble vitamins and trace minerals accumulate over months. Taking 5,000 IU of Vitamin D3 daily may be appropriate short-term under clinician guidance when serum 25-OH Vitamin D is deficient, yet continuing high doses indefinitely without follow-up testing can push levels higher than intended. The NIH adult tolerable upper limit for daily Vitamin D intake without medical supervision is 4,000 IU (100 mcg).",
          "The same holds for iron and ferritin: supplementing iron without confirmed low ferritin can cause unnecessary GI irritation or iron overload, while stopping too early leaves ferritin depleted.",
        ],
      },
      {
        heading: "Core markers worth tracking alongside a stack",
        paragraphs: [
          "When reviewing annual or quarterly labs with your clinician, four markers tie directly to the most common supplements: 25-OH Vitamin D (for D3/K2), Ferritin and Serum Iron (for iron), Vitamin B12 and Folate (especially important for plant-based diets or long-term Metformin / acid-suppressant users), and Omega-3 Index or lipid panels like ApoB (for EPA/DHA and fiber).",
          "Rather than leaving PDFs buried in a patient portal, logging the exact date, value, unit, and lab reference range alongside your active supplement timeline makes it obvious which protocol changes moved which numbers.",
        ],
      },
      {
        heading: "Preparing for your next doctor visit",
        paragraphs: [
          "Many patients forget to mention over-the-counter supplements during checkups, even though Vitamin K2, concentrated fish oil, St. John's wort, potassium, and minerals can meaningfully interact with common prescriptions.",
          "Pilloo parses lab PDFs and screenshots into a 14-marker timeline, totals overlapping nutrients across every bottle in your cabinet against NIH upper limits, and exports a clean 1-page Doctor & Pharmacy Summary PDF with your active doses, medications, and flagged interactions.",
        ],
      },
    ],
    sources: [
      {
        label: "NIH Office of Dietary Supplements — Vitamin D (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
      },
      {
        label: "NIH Office of Dietary Supplements — Vitamin B12 (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
      },
      {
        label: "NIH Office of Dietary Supplements — Iron (Health Professional Fact Sheet)",
        url: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
      },
    ],
  },
];

export function getJournalArticle(slug: string): JournalArticle | null {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? null;
}
