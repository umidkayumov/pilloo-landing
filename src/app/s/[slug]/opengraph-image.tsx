import { ImageResponse } from "next/og";
import { resolveSharedStack } from "@/lib/sharedStack";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const stack = await resolveSharedStack(slug);

  const title = stack?.title ?? "Daily Supplement Stack";
  const owner = stack?.ownerDisplayName ?? "Pilloo Member";
  const items = stack?.items.slice(0, 6) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 85% 12%, rgba(214,255,128,0.22), transparent 46%), radial-gradient(circle at 18% 92%, rgba(237,31,67,0.22), transparent 46%), #050506",
          color: "#F6F6F8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "#D6FF80",
                color: "#050506",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 24,
              }}
            >
              p
            </div>
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>
              pilloo
            </span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(214,255,128,0.35)",
              background: "rgba(214,255,128,0.12)",
              color: "#D6FF80",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {stack?.goalTag ?? "Verified Stack"}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "rgba(246,246,248,0.70)",
            }}
          >
            {`Shared by ${owner} · Copy safely into Pilloo with live NIH & Rx check`}
          </div>
          {items.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10 }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    padding: "10px 18px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    fontSize: 20,
                    color: "#FFFFFF",
                  }}
                >
                  {item.strength ? `${item.name} · ${item.strength}` : item.name}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
            fontSize: 22,
            color: "rgba(246,246,248,0.58)",
          }}
        >
          <span>pilloo.app/s/{slug}</span>
          <span style={{ color: "#D6FF80", fontWeight: 600 }}>
            Feel the science of your daily stack
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
