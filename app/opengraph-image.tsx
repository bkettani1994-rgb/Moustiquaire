import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Airnet — Moustiquaire magnétique sur mesure";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "linear-gradient(135deg, #F3FAEA 0%, #FFFFFF 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#12140F",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              color: "#8BC53F",
            }}
          >
            #
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#12140F" }}>
            Air<span style={{ color: "#8BC53F" }}>net</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 58,
            fontWeight: 800,
            color: "#12140F",
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Moustiquaire magnétique sur mesure pour portes et fenêtres
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#5B5E52", marginTop: 24 }}>
          Fermeture aimantée · Pose adhésive · Fabrication au Maroc
        </div>
      </div>
    ),
    { ...size }
  );
}
