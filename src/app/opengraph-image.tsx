import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Converz Media — US CPL Lead Generation & Performance Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://converzmedia.com").replace(/\/$/, "");
  const logoUrl = `${siteUrl}/media/logo-full.png`;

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
          background: "#06142E",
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

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#FFFFFF",
            }}
          >
            Drive Traffic. Generate Results.
          </div>
          <div style={{ fontSize: "28px", fontWeight: 500, color: "#CBD5E1" }}>
            US-Focused CPL Lead Generation &amp; Performance Marketing
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#0EA5A9",
              color: "#06142E",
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
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#E2E8F0",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Secondary: CPI
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
