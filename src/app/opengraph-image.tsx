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
          padding: 64,
          background: "#0f100d",
          color: "#ede9df",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a7a398", borderBottom: "2px solid #ede9df", paddingBottom: 16 }}>
          <span>FIELD REPORT · AI ENGINEER</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12, color: "#ede9df" }}>
            <span style={{ width: 16, height: 16, background: "#c8f03c" }} />
            OPEN TO NEW ROLES
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 132, fontWeight: 900, lineHeight: 0.9, letterSpacing: -4 }}>
          <span>VIKAS RAVIKUMAR</span>
          <span>KARJIGI</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <span style={{ background: "#c8f03c", color: "#0f100d", padding: "4px 12px" }}>Monday morning</span>
          <span style={{ color: "#a7a398" }}>AI that works in production, not just in the demo.</span>
        </div>
      </div>
    ),
    size,
  );
}
