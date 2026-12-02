import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Immagini di anteprima per LinkedIn e gli altri social (og:image).
 * Somigliano alla pagina che si apre: fondo bianco, titolo in grassetto,
 * giallo come accento. Gli articoli del magazine passano invece la loro
 * copertina (cover), con il titolo in bianco come nelle card del magazine.
 * Ogni pagina passa il suo titolo dal file opengraph-image.tsx accanto alla
 * sua page.tsx; Next le genera durante la build.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const ACCENT = "#E1FF00";
const INK = "#0A0A0A";
const DIR = join(process.cwd(), "lib/og");

type Weight = 300 | 500 | 700 | 400;
type Font = { name: string; data: Buffer; weight: Weight; style: "normal" };

let assets: Promise<{ fonts: Font[]; logo: string; logoBlack: string }> | undefined;

function loadAssets() {
  assets ??= (async () => {
    const [light, medium, bold, mono, logo, logoBlack] = await Promise.all([
      readFile(join(DIR, "fonts/space-grotesk-latin-300-normal.woff")),
      readFile(join(DIR, "fonts/space-grotesk-latin-500-normal.woff")),
      readFile(join(DIR, "fonts/space-grotesk-latin-700-normal.woff")),
      readFile(join(DIR, "fonts/ibm-plex-mono-latin-400-normal.woff")),
      readFile(join(DIR, "logo-white.png")),
      readFile(join(DIR, "logo-black.png")),
    ]);
    return {
      fonts: [
        { name: "Space Grotesk", data: light, weight: 300, style: "normal" },
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 400, style: "normal" },
      ],
      logo: `data:image/png;base64,${logo.toString("base64")}`,
      logoBlack: `data:image/png;base64,${logoBlack.toString("base64")}`,
    };
  })();
  return assets;
}

export type OgInput = {
  /** etichetta in alto a destra, es. "Magazine" o "Leadership ed engagement" */
  eyebrow: string;
  /** il titolo della pagina, senza "— Venturo" */
  title: string;
  /** righe sotto il titolo, facoltative: ogni voce dell'array va a capo */
  subtitle?: string | string[];
  /** sfondo CSS della copertina (solo articoli): titolo bianco sopra */
  cover?: string;
};

/** Satori non disegna i repeating-gradient: li togliamo, il resto della copertina resta. */
function ogCover(css: string) {
  const layers: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of css) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      layers.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) layers.push(cur.trim());
  return layers.filter((l) => !l.startsWith("repeating-")).join(", ");
}

/** Il titolo resta sempre leggibile: più è lungo, più il corpo scende. */
function titleSize(title: string) {
  const n = title.length;
  if (n <= 38) return 84;
  if (n <= 60) return 72;
  if (n <= 85) return 60;
  return 52;
}

export async function renderOg({ eyebrow, title, subtitle, cover }: OgInput) {
  const { fonts, logo, logoBlack } = await loadAssets();
  const size = titleSize(title);
  const dark = Boolean(cover);
  const fg = dark ? "#FFFFFF" : INK;
  const muted = dark ? "#D4D4D4" : "#5C5C5C";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: dark ? INK : "#FFFFFF",
          ...(cover ? { backgroundImage: ogCover(cover) } : {}),
          color: fg,
          fontFamily: "Space Grotesk",
          borderBottom: `10px solid ${ACCENT}`,
          padding: "48px 72px 40px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={dark ? logo : logoBlack} width={200} height={dark ? 43 : 44} />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              maxWidth: 560,
              fontFamily: "IBM Plex Mono",
              fontSize: 16,
              letterSpacing: 1.2,
              textTransform: "uppercase",
              color: muted,
              textAlign: "right",
            }}
          >
            {eyebrow}
          </div>
        </div>


        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
          <div
            style={{
              display: "flex",
              fontSize: size,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 26, lineHeight: 1.35, color: muted, maxWidth: 940 }}>
              {(Array.isArray(subtitle) ? subtitle : [subtitle]).map((line) => (
                <div key={line} style={{ display: "flex" }}>
                  {line}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "center", fontFamily: "IBM Plex Mono", fontSize: 18, letterSpacing: 0.5, color: muted }}>
          <div style={{ display: "flex", width: 11, height: 11, borderRadius: 11, backgroundColor: ACCENT, marginRight: 10 }} />
          venturoconsulting.it
        </div>
      </div>
    ),
    { ...ogSize, fonts }
  );
}
