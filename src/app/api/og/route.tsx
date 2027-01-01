import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

/**
 * O ImageResponse não lê variáveis CSS. Estes valores repetem os tokens
 * --color-fg, --color-inverse e --color-inverse-muted de globals.css.
 */
const colors = {
  background: "#0f1b2a",
  text: "#ffffff",
  muted: "#b7c3d2",
};

const MAX_TITLE_LENGTH = 140;

/** Imagem social: /api/og?title=<título>. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || siteConfig.name).slice(
    0,
    MAX_TITLE_LENGTH
  );

  // Lida do disco: nos previews da Vercel, buscar por HTTP cai na tela de login.
  const fontData = await readFile(
    join(process.cwd(), "public/fonts/Geist-SemiBold.ttf")
  );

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
          backgroundColor: colors.background,
          color: colors.text,
          fontFamily: "Geist",
        }}
      >
        {/* Monograma LM: mesmo desenho de src/app/icon.svg, em cores invertidas. */}
        <svg width="112" height="112" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="5" fill={colors.text} />
          <g fill={colors.background} transform="translate(-1.25 0)">
            <path d="M6 9h3.2v11h5.3v3H6z" />
            <path d="M16.5 23V9h3.3l2.7 6.2L25.2 9h3.3v14h-3v-8.5l-1.8 4.1h-2.4l-1.8-4.1V23z" />
          </g>
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 56 : 72,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: colors.muted }}>
          {new URL(siteConfig.url).host}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Geist", data: fontData, style: "normal", weight: 600 }],
    }
  );
}
