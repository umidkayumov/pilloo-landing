"use client";

import React, { useId, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

type Platform = "ios" | "android" | "both";

interface WaitlistFormProps {
  source: string;
  variant?: "hero" | "full" | "compact";
  buttonLabel?: string;
  showPlatformPicker?: boolean;
  className?: string;
}

const PLATFORM_OPTIONS: Array<{ id: Platform; label: string }> = [
  { id: "ios", label: "iPhone & Watch" },
  { id: "android", label: "Android updates" },
  { id: "both", label: "Both" },
];

export function WaitlistForm({
  source,
  variant = "hero",
  buttonLabel = "Join Waitlist",
  showPlatformPicker = false,
  className = "",
}: WaitlistFormProps) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<Platform>("ios");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || state === "submitting") return;

    setState("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          platform,
          source,
          website: honeypot,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setState("error");
        setFeedback(
          data.error || "Something went wrong. Please check your email and try again."
        );
        return;
      }

      setState("success");
      setFeedback(
        data.message || "You’re on the Pilloo early access waitlist."
      );
      setEmail("");
    } catch {
      setState("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  };

  if (variant === "compact") {
    return (
      <div className={className}>
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <label htmlFor={inputId} className="sr-only">
            Email address
          </label>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
          />
          <input
            id={inputId}
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state !== "idle") setState("idle");
            }}
            placeholder="you@example.com"
            autoComplete="email"
            disabled={state === "submitting"}
            className="h-11 min-w-0 flex-1 border-b border-white/22 bg-transparent text-base sm:text-[13.5px] text-white placeholder:text-white/50 focus:border-white/65 focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={state === "submitting"}
            className="pf-btn-ruby inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[13px] font-medium text-white transition-all cursor-pointer disabled:opacity-60"
          >
            {state === "submitting" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Joining</span>
              </>
            ) : state === "success" ? (
              <span>Joined</span>
            ) : (
              <span>{buttonLabel}</span>
            )}
          </button>
        </form>
        {state === "success" && (
          <p
            role="status"
            className="mt-2.5 inline-flex items-start gap-1.5 text-[12px] leading-relaxed text-[#D6FF80]"
          >
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{feedback}</span>
          </p>
        )}
        {state === "error" && (
          <p role="alert" className="mt-2.5 text-[12px] text-[#FF7D8E]">
            {feedback}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      {showPlatformPicker && (
        <div
          role="radiogroup"
          aria-label="Preferred platform"
          className="mb-4 flex flex-wrap items-center gap-2"
        >
          {PLATFORM_OPTIONS.map((opt) => {
            const active = platform === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPlatform(opt.id)}
                className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-white/35 bg-white text-[#050506]"
                    : "border-white/14 bg-white/[0.04] text-white/75 hover:border-white/28 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={`flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-2.5 ${
          variant === "hero" ? "max-w-[490px]" : "max-w-[540px]"
        }`}
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
        />
        <input
          id={inputId}
          type="email"
          inputMode="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          placeholder="Enter your email"
          autoComplete="email"
          disabled={state === "submitting"}
          className="block h-12 w-full shrink-0 sm:w-auto sm:flex-1 sm:min-w-0 rounded-full border border-white/24 bg-black/68 px-5 text-base sm:text-[14px] leading-none text-white placeholder:text-white/55 backdrop-blur-md transition-colors focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/15 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={state === "submitting"}
          className="pf-btn-crimson group inline-flex h-12 w-full sm:w-auto shrink-0 items-center justify-between sm:justify-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[13.5px] font-medium text-white transition-all duration-200 cursor-pointer disabled:opacity-60"
        >
          <span>
            {state === "submitting"
              ? "Saving…"
              : state === "success"
                ? "On the list"
                : buttonLabel}
          </span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#070709] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            {state === "submitting" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-white" />
            ) : state === "success" ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-[#D6FF80]" />
            ) : (
              <ArrowUpRight className="h-3.5 w-3.5 text-white" />
            )}
          </span>
        </button>
      </form>

      {state === "success" && (
        <p
          role="status"
          className="mt-3 inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-[#D6FF80]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}
      {state === "error" && (
        <p role="alert" className="mt-3 text-[12.5px] text-[#FF7D8E]">
          {feedback}
        </p>
      )}
    </div>
  );
}
