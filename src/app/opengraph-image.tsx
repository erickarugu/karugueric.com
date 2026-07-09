import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#08090b",
          backgroundImage:
            "linear-gradient(to right, #1e2126 1px, transparent 1px), linear-gradient(to bottom, #1e2126 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "#baff3d",
            fontSize: 28,
            marginBottom: 28,
          }}
        >
          <span>{">"}_</span>
          <span style={{ color: "#6b7078" }}>eric.karugu</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 62,
            color: "#f4f5f3",
            lineHeight: 1.25,
            maxWidth: 980,
          }}
        >
          Hey, I&apos;m Eric. I build things that don&apos;t fall over.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#9a9fa6",
            marginTop: 28,
          }}
        >
          Fullstack Engineer & System Architect, ex CTO of Fleetsimplify
        </div>
      </div>
    ),
    { ...size }
  );
}
