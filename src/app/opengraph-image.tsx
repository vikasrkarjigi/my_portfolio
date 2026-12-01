import { ImageResponse } from "next/og";

export const alt = "Vikas Ravikumar Karjigi, AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,122,69,0.28), #08080a 70%)",
          color: "#ededef",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#a1a1aa", fontFamily: "sans-serif" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#6ee7b7" }} />
          Open to new roles · Happy to relocate
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2, display: "flex", flexWrap: "wrap" }}>
            I build AI that has to work on a&nbsp;<span style={{ color: "#ff7a45", fontStyle: "italic" }}>Monday morning.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontFamily: "sans-serif" }}>
          <span>Vikas Ravikumar Karjigi</span>
          <span style={{ color: "#a1a1aa" }}>AI Engineer · 1st, Anthropic Claude Builders Hackathon 2026</span>
        </div>
      </div>
    ),
    size,
  );
}
