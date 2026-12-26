import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const rawTitle = searchParams.get("title")?.trim() || "US CPL Lead Generation & Performance Marketing";
  const title = rawTitle.length > 72 ? `${rawTitle.slice(0, 69)}...` : rawTitle;
  const logoUrl = `${origin}/media/logo-full-orange.png`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0E0E10",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logoUrl}
            alt="Converz Media"
            height={56}
            style={{ height: "56px", width: "auto", objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#FFFFFF",
              letterSpacing: "-0.025em",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: "26px", fontWeight: 700, color: "#F07A1A" }}>
            Drive Traffic. Generate Results.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #F7A23B 0%, #E8661A 100%)",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Primary: CPL
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#17171A",
              border: "1px solid #232326",
              color: "#FDE6D0",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            US Performance Marketing
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
