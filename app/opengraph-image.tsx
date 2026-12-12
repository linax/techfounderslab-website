import { ImageResponse } from "next/og";

export const alt = "TechFoundersLab — Del código a la creación de oportunidades.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#121826",
        color: "white",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>
        <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", background: "#e4572e", color: "#121826", fontSize: 18 }}>TF</div>
        <span>TechFoundersLab</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ width: 72, height: 4, background: "#e4572e" }} />
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", maxWidth: 900 }}>Del código a la creación de oportunidades.</div>
        <div style={{ fontSize: 28, color: "#e4572e", maxWidth: 800 }}>IA, software e innovación con criterio, sin hype.</div>
      </div>
    </div>,
    { ...size },
  );
}
