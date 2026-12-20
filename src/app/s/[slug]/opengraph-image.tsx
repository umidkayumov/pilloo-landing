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
  const countStr = String(stack?.items.length ?? 0).padStart(2, "0");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 60px",
          backgroundColor: "#050506",
          backgroundImage:
            "radial-gradient(circle at 78% 0%, rgba(234,27,64,0.58) 0%, rgba(234,27,64,0.12) 48%, rgba(5,5,6,0) 75%), linear-gradient(180deg, #6B0E22 0%, #24070E 26%, #050506 60%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand + Protocol Pill */}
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
                width: 42,
                height: 42,
                borderRadius: 13,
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
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.6 }}>
              Pilloo.
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "flex",
                padding: "9px 18px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(5,5,6,0.55)",
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {`${countStr} DAILY DOSES`}
            </div>
            <div
              style={{
                display: "flex",
                padding: "9px 20px",
                borderRadius: 999,
                border: "1px solid rgba(214,255,128,0.45)",
                background: "rgba(74,118,32,0.45)",
                color: "#E8FFB8",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {stack?.goalTag ?? "NIH Verified"}
            </div>
          </div>
        </div>

        {/* Center Hero */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -1.8,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 23,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            {`Curated by ${owner} · Copy into Pilloo with live NIH & Rx safety check`}
          </div>

          {items.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 8,
              }}
            >
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 18px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.16)",
                    fontSize: 19,
                    color: "#FFFFFF",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      background:
                        item.timeWindow === "morning"
                          ? "#DF7734"
                          : item.timeWindow === "afternoon"
                          ? "#78A2FF"
                          : "#EA1B40",
                    }}
                  />
                  <span>
                    {item.strength ? `${item.name} · ${item.strength}` : item.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Telemetry Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 22,
            fontSize: 21,
            color: "rgba(255,255,255,0.62)",
          }}
        >
          <span>{`pilloo.app/s/${slug}`}</span>
          <span style={{ color: "#EA1B40", fontWeight: 700 }}>
            Feel the science of your daily stack
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
