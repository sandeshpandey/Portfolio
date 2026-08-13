import { ImageResponse } from "next/og";
import { personal } from "@/data/resume";

export const alt = `${personal.name} — ${personal.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e1113",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 56,
            height: 2,
            background: "#5ecdb5",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 500,
              color: "#f2f0ec",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {personal.name}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#9c9a94",
              letterSpacing: "-0.01em",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {personal.title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 18,
            color: "#6e6c68",
            fontFamily: "ui-monospace, monospace",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          sandeshpandey.dev
        </div>
      </div>
    ),
    { ...size }
  );
}
