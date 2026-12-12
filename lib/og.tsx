import { ImageResponse } from "next/og";

const FALLBACK = "Georgia, serif";
const INK = "#0f1e3d";
const MUTED = "#5d6a82";
const ACCENT = "#1f4fd8";

/**
 * Pulls the site's display face for the given text. If the font host is
 * unreachable at build time the card still renders in a system serif.
 */
async function loadSerif(text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@600&text=${encodeURIComponent(text)}`,
      { headers: { "User-Agent": "Mozilla/5.0" } }
    ).then((response) => response.text());
    const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
    return url ? await fetch(url).then((response) => response.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/** The one share card: a small kicker, a big serif title, a footer line, on white. */
export async function ogCard({ kicker, title, footer }: { kicker: string; title: string; footer: string }) {
  const serif = await loadSerif(`${kicker}${title}${footer}`);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: INK,
          fontFamily: serif ? `Source Serif, ${FALLBACK}` : FALLBACK,
          padding: "64px 72px",
          borderTop: `10px solid ${ACCENT}`,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: ACCENT }}>{kicker}</div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 60 : 76, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: MUTED, borderTop: `2px solid ${INK}`, paddingTop: 20 }}>
          {footer}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: serif ? [{ name: "Source Serif", data: serif, style: "normal", weight: 600 }] : undefined,
    }
  );
}
