import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ConverzMedia — US CPL Lead Generation & Performance Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 52%, #DBEAFE 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "14px",
              background: "linear-gradient(120deg, #2563EB 0%, #06B6D4 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            CM
          </div>
          <div style={{ display: "flex", fontSize: "34px", fontWeight: 800, color: "#0B1B3F" }}>
            Converz
            <span style={{ color: "#2563EB" }}>Media</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#0B1B3F",
            }}
          >
            Drive Traffic. Generate Results.
          </div>
          <div style={{ fontSize: "28px", fontWeight: 500, color: "#475569" }}>
            US-Focused CPL Lead Generation &amp; Performance Marketing
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#2563EB",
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
              background: "#FFFFFF",
              border: "2px solid #CBD5E1",
              color: "#334155",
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
