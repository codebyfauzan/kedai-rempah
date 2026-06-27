import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#160F08",
          color: "#C4853A",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4 }}>
          KR
        </div>
        <div
          style={{
            fontSize: 20,
            letterSpacing: 6,
            color: "#E8C98A",
            marginTop: 4,
          }}
        >
          &apos;78
        </div>
      </div>
    ),
    { ...size },
  );
}
