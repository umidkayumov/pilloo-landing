import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_PLATFORMS = new Set(["ios", "android", "both"] as const);

type Platform = "ios" | "android" | "both";

interface WaitlistRequestBody {
  email?: unknown;
  platform?: unknown;
  source?: unknown;
  website?: unknown; // Honeypot field
}

interface JoinWaitlistRpcResult {
  status?: "joined" | "already_joined";
  platform?: Platform;
}

export async function POST(request: Request) {
  let body: WaitlistRequestBody;
  try {
    body = (await request.json()) as WaitlistRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept bot submissions that fill the hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      status: "joined",
      platform: "ios",
      message: "You're on the Pilloo early access waitlist.",
    });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const rawPlatform =
    typeof body.platform === "string"
      ? body.platform.trim().toLowerCase()
      : "ios";
  const platform: Platform = VALID_PLATFORMS.has(rawPlatform as Platform)
    ? (rawPlatform as Platform)
    : "ios";

  const rawSource =
    typeof body.source === "string" ? body.source.trim().toLowerCase() : "landing";
  const source =
    rawSource.replace(/[^a-z0-9_-]+/g, "-").slice(0, 40) || "landing";

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.EXPO_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Waitlist signup is temporarily unavailable. Email support@pilloo.app and we’ll add you directly.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/join_waitlist`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          p_email: email,
          p_platform: platform,
          p_source: source,
        }),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      console.error("join_waitlist RPC failed:", response.status, errBody);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not save your spot right now. Please try again in a moment.",
        },
        { status: 502 }
      );
    }

    const data = (await response.json()) as JoinWaitlistRpcResult | null;
    const status = data?.status === "already_joined" ? "already_joined" : "joined";

    const message =
      status === "already_joined"
        ? "You’re already on the waitlist — we updated your platform preference."
        : platform === "android"
          ? "You’re on the list. We’ll email you as soon as Android updates open."
          : "You’re on the Pilloo iOS early access list. We’ll send your invite when TestFlight & App Store access opens.";

    return NextResponse.json({
      ok: true,
      status,
      platform: data?.platform ?? platform,
      message,
    });
  } catch (err) {
    console.error("Waitlist submission error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Network error while joining the waitlist. Please try again.",
      },
      { status: 502 }
    );
  }
}
