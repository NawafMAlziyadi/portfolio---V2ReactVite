import { ImageResponse } from "next/og";
import { siteIdentity, siteMeta } from "@/lib/site-content";

export const alt = `${siteIdentity.name} — portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const blurb =
    siteMeta.description.length > 180
      ? `${siteMeta.description.slice(0, 177)}…`
      : siteMeta.description;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #06060a 0%, #111327 45%, #06060a 100%)",
          color: "#f3f4f8",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 18,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#938ff6",
            marginBottom: 20,
          }}
        >
          Portfolio
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
          {siteIdentity.name}
        </div>
        <div style={{ fontSize: 28, marginTop: 20, color: "#98a1b6", maxWidth: 900, lineHeight: 1.35 }}>
          {siteIdentity.title}
        </div>
        <div style={{ fontSize: 22, marginTop: 32, color: "#c6ccda", maxWidth: 960, lineHeight: 1.4 }}>
          {blurb}
        </div>
      </div>
    ),
    { ...size },
  );
}