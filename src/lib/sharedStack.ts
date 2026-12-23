export interface SharedStackItem {
  id: string;
  name: string;
  strength: string;
  serving: string;
  category: string;
  icon: string;
  timeOfDay: string;
  timeWindow: string;
  mealCondition: string;
  pillColorHex?: number | null;
  pillShape?: string | null;
}

export interface SharedStackPayload {
  id: string;
  slug: string;
  ownerDisplayName: string;
  title: string;
  goalTag?: string | null;
  streakDays: number;
  safetySummary?: string | null;
  items: SharedStackItem[];
  viewCount: number;
  copyCount: number;
  isServerBacked: boolean;
}

interface CompactItem {
  n: string;
  st?: string;
  sv?: string;
  c?: string;
  ic?: string;
  td?: string;
  tw?: string;
  mc?: string;
  hx?: number | null;
  sh?: string | null;
}

interface CompactPayload {
  o?: string;
  t?: string;
  g?: string | null;
  s?: number;
  f?: string | null;
  i?: CompactItem[];
}

export function decodeFallbackStack(
  encoded: string | undefined,
  slug: string
): SharedStackPayload | null {
  if (!encoded) return null;
  try {
    let base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const pad = base64.length % 4;
    if (pad !== 0) {
      base64 += "=".repeat(4 - pad);
    }
    const json = Buffer.from(base64, "base64").toString("utf8");
    const compact = JSON.parse(json) as CompactPayload;
    if (!compact || !Array.isArray(compact.i)) return null;

    return {
      id: `fallback-${slug}`,
      slug,
      ownerDisplayName: compact.o || "Pilloo Member",
      title: compact.t || "Daily Supplement Stack",
      goalTag: compact.g ?? null,
      streakDays: typeof compact.s === "number" ? compact.s : 0,
      safetySummary: compact.f ?? "Privacy-safe Pilloo stack",
      items: compact.i.map((item, idx) => ({
        id: `item-${idx}`,
        name: item.n,
        strength: item.st || "",
        serving: item.sv || "1 Capsule",
        category: item.c || "capsule",
        icon: item.ic || "medication",
        timeOfDay: item.td || "08:00",
        timeWindow: item.tw || "morning",
        mealCondition: item.mc || "With food",
        pillColorHex: item.hx ?? null,
        pillShape: item.sh ?? null,
      })),
      viewCount: 0,
      copyCount: 0,
      isServerBacked: false,
    };
  } catch {
    return null;
  }
}

interface RawSharedStackItem {
  id?: string;
  name?: string;
  strength?: string;
  serving?: string;
  category?: string;
  icon?: string;
  timeOfDay?: string;
  time_of_day?: string;
  timeWindow?: string;
  time_window?: string;
  mealCondition?: string;
  meal_condition?: string;
  pillColorHex?: number | null;
  pill_color_hex?: number | null;
  pillShape?: string | null;
  pill_shape?: string | null;
}

function normalizeItem(raw: RawSharedStackItem, idx: number): SharedStackItem {
  return {
    id: raw.id || `item-${idx}`,
    name: raw.name || "Supplement",
    strength: raw.strength || "",
    serving: raw.serving || "1 Capsule",
    category: raw.category || "capsule",
    icon: raw.icon || "medication",
    timeOfDay: raw.timeOfDay || raw.time_of_day || "08:00",
    timeWindow: (raw.timeWindow || raw.time_window || "morning").toLowerCase(),
    mealCondition: raw.mealCondition || raw.meal_condition || "With food",
    pillColorHex: raw.pillColorHex ?? raw.pill_color_hex ?? null,
    pillShape: raw.pillShape ?? raw.pill_shape ?? null,
  };
}

export async function resolveSharedStack(
  slug: string,
  fallbackParam?: string
): Promise<SharedStackPayload | null> {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY;

  if (supabaseUrl && supabaseKey && slug) {
    try {
      const response = await fetch(
        `${supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/get_shared_stack`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseKey,
          },
          body: JSON.stringify({ p_slug: slug }),
          cache: "no-store",
        }
      );
      if (response.ok) {
        const data = (await response.json()) as
          | (Omit<SharedStackPayload, "items"> & {
              items?: RawSharedStackItem[];
            })
          | null;
        if (data && Array.isArray(data.items)) {
          return {
            ...data,
            items: data.items.map(normalizeItem),
            isServerBacked: true,
          };
        }
      }
    } catch {
      // Fall through to encoded query payload if present.
    }
  }

  const decoded = decodeFallbackStack(fallbackParam, slug);
  if (decoded) return decoded;

  return getCuratedSampleStack(slug);
}

export interface CuratedStackCard {
  slug: string;
  goalTag: string;
  title: string;
  summary: string;
  highlight: string;
  payload: SharedStackPayload;
}

export const CURATED_SAMPLE_STACKS: CuratedStackCard[] = [
  {
    slug: "foundational-daily",
    goalTag: "Daily Core",
    title: "Foundational Daily",
    summary:
      "Three evidence-backed core nutrients timed around dietary fat and evening relaxation, comfortably inside NIH upper limits.",
    highlight: "Fat-soluble meal pairing · 0 NIH UL flags",
    payload: {
      id: "sample-foundational-daily",
      slug: "foundational-daily",
      ownerDisplayName: "Pilloo Blueprint",
      title: "Foundational Daily",
      goalTag: "Daily Core",
      streakDays: 0,
      safetySummary: "0 NIH upper-limit flags · Fat-soluble meal paired",
      viewCount: 0,
      copyCount: 0,
      isServerBacked: false,
      items: [
        {
          id: "fd-d3k2",
          name: "Vitamin D3 + K2",
          strength: "2,000 IU / 100 mcg",
          serving: "1 Softgel",
          category: "softgel",
          icon: "sunny",
          timeOfDay: "08:30",
          timeWindow: "morning",
          mealCondition: "With breakfast",
          pillColorHex: 0xf2c249,
          pillShape: "softgel",
        },
        {
          id: "fd-omega",
          name: "Omega-3 EPA/DHA",
          strength: "1,000 mg",
          serving: "2 Softgels",
          category: "softgel",
          icon: "water_drop",
          timeOfDay: "12:30",
          timeWindow: "afternoon",
          mealCondition: "With lunch",
          pillColorHex: 0xd9822b,
          pillShape: "softgel",
        },
        {
          id: "fd-mag",
          name: "Magnesium Glycinate",
          strength: "200 mg",
          serving: "2 Capsules",
          category: "capsule",
          icon: "bedtime",
          timeOfDay: "21:00",
          timeWindow: "evening",
          mealCondition: "Before bed",
          pillColorHex: 0x6ba6ff,
          pillShape: "capsule",
        },
      ],
    },
  },
  {
    slug: "deep-sleep-hrv",
    goalTag: "N-of-1 Trial",
    title: "Deep Sleep & HRV Wind-Down",
    summary:
      "Structured evening protocol built to test against Apple Health sleep duration and overnight HRV in a 14-day trial.",
    highlight: "14-day HealthKit HRV trial ready",
    payload: {
      id: "sample-deep-sleep-hrv",
      slug: "deep-sleep-hrv",
      ownerDisplayName: "Pilloo Blueprint",
      title: "Deep Sleep & HRV Wind-Down",
      goalTag: "Sleep",
      streakDays: 0,
      safetySummary: "Chelated evening forms · Supplemental Mg under 350 mg NIH UL",
      viewCount: 0,
      copyCount: 0,
      isServerBacked: false,
      items: [
        {
          id: "ds-mag",
          name: "Magnesium Glycinate",
          strength: "200 mg",
          serving: "2 Capsules",
          category: "capsule",
          icon: "bedtime",
          timeOfDay: "21:00",
          timeWindow: "evening",
          mealCondition: "30m before bed",
          pillColorHex: 0xb67df5,
          pillShape: "capsule",
        },
        {
          id: "ds-theanine",
          name: "L-Theanine",
          strength: "200 mg",
          serving: "1 Capsule",
          category: "capsule",
          icon: "spa",
          timeOfDay: "21:00",
          timeWindow: "evening",
          mealCondition: "30m before bed",
          pillColorHex: 0x35b276,
          pillShape: "capsule",
        },
        {
          id: "ds-glycine",
          name: "Glycine Powder",
          strength: "3 g",
          serving: "1 Scoop",
          category: "powder",
          icon: "water_drop",
          timeOfDay: "21:15",
          timeWindow: "evening",
          mealCondition: "In warm tea or water",
          pillColorHex: 0xf7f8fa,
          pillShape: "scoop",
        },
      ],
    },
  },
  {
    slug: "rx-safe-morning",
    goalTag: "Absorption & Rx Spacing",
    title: "Coffee & Mineral-Spaced Stack",
    summary:
      "Separates non-heme iron by 2+ hours from morning espresso and pairs it with Vitamin C, while placing fat-soluble D3 and Omega-3 with lunch.",
    highlight: "2h coffee buffer · Iron + Vitamin C synergy",
    payload: {
      id: "sample-rx-safe-morning",
      slug: "rx-safe-morning",
      ownerDisplayName: "Pilloo Blueprint",
      title: "Coffee & Mineral-Spaced Stack",
      goalTag: "Absorption",
      streakDays: 0,
      safetySummary: "Iron spaced 2h after coffee & 4h from calcium/thyroid Rx",
      viewCount: 0,
      copyCount: 0,
      isServerBacked: false,
      items: [
        {
          id: "rx-iron",
          name: "Iron Bisglycinate",
          strength: "25 mg",
          serving: "1 Capsule",
          category: "capsule",
          icon: "shield",
          timeOfDay: "10:30",
          timeWindow: "morning",
          mealCondition: "2h after coffee",
          pillColorHex: 0xf05d72,
          pillShape: "capsule",
        },
        {
          id: "rx-vitc",
          name: "Vitamin C",
          strength: "500 mg",
          serving: "1 Capsule",
          category: "capsule",
          icon: "shield",
          timeOfDay: "10:30",
          timeWindow: "morning",
          mealCondition: "With Iron for uptake",
          pillColorHex: 0xff8c42,
          pillShape: "capsule",
        },
        {
          id: "rx-d3",
          name: "Vitamin D3 + K2",
          strength: "2,000 IU / 100 mcg",
          serving: "1 Softgel",
          category: "softgel",
          icon: "sunny",
          timeOfDay: "13:00",
          timeWindow: "afternoon",
          mealCondition: "With lunch",
          pillColorHex: 0xf2c249,
          pillShape: "softgel",
        },
        {
          id: "rx-mag",
          name: "Magnesium Glycinate",
          strength: "200 mg",
          serving: "2 Capsules",
          category: "capsule",
          icon: "bedtime",
          timeOfDay: "21:00",
          timeWindow: "evening",
          mealCondition: "Before bed",
          pillColorHex: 0x6ba6ff,
          pillShape: "capsule",
        },
      ],
    },
  },
  {
    slug: "plant-based-essentials",
    goalTag: "Plant-Based",
    title: "Plant-Based Essentials",
    summary:
      "Covers common vegan and vegetarian gaps — B12, Algae DHA/EPA, Lichen D3, and moderate Zinc — without mineral competition.",
    highlight: "Zinc spaced from morning minerals · NIH-checked",
    payload: {
      id: "sample-plant-based-essentials",
      slug: "plant-based-essentials",
      ownerDisplayName: "Pilloo Blueprint",
      title: "Plant-Based Essentials",
      goalTag: "Plant-Based",
      streakDays: 0,
      safetySummary: "0 mineral conflicts · Zinc & D3 within NIH limits",
      viewCount: 0,
      copyCount: 0,
      isServerBacked: false,
      items: [
        {
          id: "pb-b12",
          name: "Vitamin B12 (Methylcobalamin)",
          strength: "500 mcg",
          serving: "1 Tablet",
          category: "tablet",
          icon: "sunny",
          timeOfDay: "08:00",
          timeWindow: "morning",
          mealCondition: "With breakfast",
          pillColorHex: 0xe78fb3,
          pillShape: "roundTablet",
        },
        {
          id: "pb-algae",
          name: "Algae Omega-3 (DHA/EPA)",
          strength: "600 mg",
          serving: "2 Softgels",
          category: "softgel",
          icon: "spa",
          timeOfDay: "12:30",
          timeWindow: "afternoon",
          mealCondition: "With lunch",
          pillColorHex: 0x35b276,
          pillShape: "softgel",
        },
        {
          id: "pb-d3",
          name: "Vegan Vitamin D3 (Lichen)",
          strength: "2,000 IU",
          serving: "1 Capsule",
          category: "capsule",
          icon: "sunny",
          timeOfDay: "12:30",
          timeWindow: "afternoon",
          mealCondition: "With lunch",
          pillColorHex: 0xf2c249,
          pillShape: "capsule",
        },
        {
          id: "pb-zinc",
          name: "Zinc Picolinate",
          strength: "15 mg",
          serving: "1 Capsule",
          category: "capsule",
          icon: "shield",
          timeOfDay: "18:30",
          timeWindow: "evening",
          mealCondition: "With dinner",
          pillColorHex: 0xf7f8fa,
          pillShape: "capsule",
        },
      ],
    },
  },
];

export function getCuratedSampleStack(slug: string): SharedStackPayload | null {
  const clean = slug.trim().toLowerCase();
  const match = CURATED_SAMPLE_STACKS.find((s) => s.slug === clean);
  return match ? match.payload : null;
}

export function hexToCssColor(hex?: number | null): string {
  if (typeof hex !== "number") return "#D6FF80";
  return `#${(hex & 0xffffff).toString(16).padStart(6, "0")}`;
}

export function formatClock(hhmm: string): string {
  const [hRaw, mRaw] = hhmm.split(":");
  const h = Number(hRaw);
  const m = Number(mRaw);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatClockParts(hhmm: string): { digits: string; period: string; minutes: number } {
  const [hRaw, mRaw] = hhmm.split(":");
  const h = Number(hRaw);
  const m = Number(mRaw);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return { digits: hhmm, period: "", minutes: 480 };
  }
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return {
    digits: `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    period: suffix,
    minutes: Math.max(0, Math.min(1439, h * 60 + m)),
  };
}

export interface AbsorptionHint {
  badge: string;
  detail: string;
  tone: "coffee" | "meal" | "sleep" | "general";
}

export function getAbsorptionHint(item: SharedStackItem): AbsorptionHint | null {
  const text = `${item.name} ${item.mealCondition}`.toLowerCase();
  if (text.includes("iron") || text.includes("ferrous") || text.includes("ferritin")) {
    return {
      badge: "2h Coffee Buffer",
      detail: "Space 2h from coffee/tea tannins & calcium for peak iron uptake.",
      tone: "coffee",
    };
  }
  if (text.includes("zinc")) {
    return {
      badge: "2h Coffee Buffer",
      detail: "Polyphenols can blunt zinc uptake; pairs smoothly with a meal.",
      tone: "coffee",
    };
  }
  if (
    text.includes("vitamin d") ||
    text.includes("d3") ||
    text.includes("k2") ||
    text.includes("omega") ||
    text.includes("fish oil") ||
    text.includes("coq10") ||
    text.includes("curcumin")
  ) {
    return {
      badge: "Fat-Soluble Peak",
      detail: "Absorbs up to 30–50% better alongside dietary fat.",
      tone: "meal",
    };
  }
  if (
    text.includes("magnesium") ||
    text.includes("glycinate") ||
    text.includes("taurate") ||
    text.includes("melatonin") ||
    text.includes("theanine") ||
    text.includes("before bed")
  ) {
    return {
      badge: "Calm & Bioavailable",
      detail: "Chelated mineral form — gentle on digestion and steady uptake.",
      tone: "sleep",
    };
  }
  if (text.includes("vitamin c") || text.includes("ascorb")) {
    return {
      badge: "Iron Synergy",
      detail: "Water-soluble antioxidant; also enhances mineral absorption.",
      tone: "general",
    };
  }
  return null;
}
