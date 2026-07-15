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
          background: "#fafafa",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 64,
            height: 8,
            borderRadius: 4,
            background: "#2563eb",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 650,
              color: "#111111",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {personal.name}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#6b6b6b",
              letterSpacing: "-0.01em",
            }}
          >
            {personal.title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: "#6b6b6b",
          }}
        >
          sandeshpandey.dev
        </div>
      </div>
    ),
    { ...size }
  );
}
