import { ImageResponse } from "next/og";

export const alt = "Kedai Rempah '78 — Kopi lama, cerita baru.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fetch Newsreader at build time; fall back to the runtime default font if the
// Google Fonts CDN is unreachable.
async function loadNewsreader(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Newsreader:wght@600&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());

    const url = css.match(
      /src: url\((https:\/\/[^)]+\.(?:woff2|ttf|otf))\)/,
    )?.[1];
    if (!url) return null;

    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const newsreader = await loadNewsreader();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#160F08",
          backgroundImage:
            "radial-gradient(circle at 50% 30%, #1C140B 0%, #0F0A05 75%)",
          fontFamily: newsreader ? "Newsreader" : "serif",
        }}
      >
        <div
          style={{
            fontSize: 40,
            letterSpacing: 12,
            textTransform: "uppercase",
            color: "#C4853A",
            marginBottom: 28,
          }}
        >
          Est. 1978 · Pontianak
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 150,
            lineHeight: 1,
            color: "#F2E8D5",
          }}
        >
          <span>Kedai Rempah&nbsp;</span>
          <span style={{ color: "#C4853A" }}>&apos;78</span>
        </div>
        <div
          style={{
            fontSize: 48,
            color: "#E8C98A",
            marginTop: 36,
            fontStyle: "italic",
          }}
        >
          Kopi lama, cerita baru.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: newsreader
        ? [{ name: "Newsreader", data: newsreader, weight: 600, style: "normal" }]
        : [],
    },
  );
}
