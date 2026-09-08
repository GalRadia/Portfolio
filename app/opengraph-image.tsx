import { ImageResponse } from "next/og";
import { hero } from "@/lib/content";
import { projects } from "@/lib/projects";

export const alt = "Gal Radia - Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FALLBACK = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

/**
 * Pulls the same face the site uses. If the font host is unreachable at build
 * time the card still renders, just in the platform's default mono.
 */
async function loadMono(text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&text=${encodeURIComponent(text)}`,
      { headers: { "User-Agent": "Mozilla/5.0" } }
    ).then((response) => response.text());

    const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
    if (!url) return null;

    const data = await fetch(url).then((response) => response.arrayBuffer());
    return data;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const slugs = projects.map((project) => project.slug);
  const text = `gal@radia:~$ whoami${hero.name}${hero.role}${slugs.join("")}`;
  const mono = await loadMono(text);
  const fontFamily = mono ? `JetBrains Mono, ${FALLBACK}` : FALLBACK;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07070a",
          color: "#e9e9ec",
          fontFamily,
          padding: "64px 72px",
          borderTop: "6px solid #4ade80",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#8a8a95" }}>
          <span style={{ color: "#4ade80" }}>gal@radia</span>
          <span>:~$ whoami</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, letterSpacing: "-0.03em" }}>
            {hero.name}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 32, color: "#8a8a95" }}>
            {hero.role}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 24 }}>
          {slugs.map((slug) => (
            <div
              key={slug}
              style={{
                display: "flex",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#8a8a95",
                padding: "10px 18px",
              }}
            >
              {slug}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: mono
        ? [{ name: "JetBrains Mono", data: mono, style: "normal", weight: 400 }]
        : undefined,
    }
  );
}
