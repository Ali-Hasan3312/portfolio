import { ImageResponse } from "next/og";

export const alt = "Ali Hasan — Full-Stack Developer (Node.js, React, Next.js, TypeScript, AI Integration)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background:
            "radial-gradient(circle at 80% 20%, rgba(59,130,246,0.35), transparent 50%), radial-gradient(circle at 10% 90%, rgba(139,92,246,0.3), transparent 50%), #050816",
          color: "#e8ecff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#a5b0d6" }}>ALI HASAN · PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1.05 }}>
            <span
              style={{
                backgroundImage: "linear-gradient(100deg, #8b5cf6, #22d3ee)",
                backgroundClip: "text",
                color: "transparent",
                marginRight: 28,
              }}
            >
              Logic
            </span>
            <span>& craft</span>
          </div>
          <div style={{ display: "flex", fontSize: 44, color: "#a5b0d6", marginTop: 16 }}>
            Full-stack products, engineered to perform.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#22d3ee" }}>
          Node.js · React · Next.js · TypeScript · PostgreSQL · AI Integration
        </div>
      </div>
    ),
    size,
  );
}
