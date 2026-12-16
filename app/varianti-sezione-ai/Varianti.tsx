"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ACCENT = "#E6FF3D";
const INK = "#111";
const MONO: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" };
const SERIF: React.CSSProperties = { fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontWeight: 400 };
const GROTESK: React.CSSProperties = { fontFamily: "'Space Grotesk', system-ui, sans-serif" };
const PAD = "clamp(56px, 9vh, 96px) clamp(24px, 6vw, 80px)";

const INAPP = "https://oa.inapp.gov.it/server/api/core/bitstreams/da4b4591-8bc2-4a44-858c-3fc925463bc1/content";
const BDI = "https://www.bancaditalia.it/pubblicazioni/qef/2024-0878/QEF_878_24.pdf";
const WIRED = "https://www.wired.com/story/brain-power/";

const articles = [
  { href: "/magazine/ai-generazioni-identita", title: "L'età c'entra poco. L'AI, il ruolo e chi siamo al lavoro", tag: "Il ragionamento completo" },
  { href: "/magazine/competenze-ai-cultura", title: "Non è (solo) un problema di competenze", tag: "Sullo stesso tema" },
  { href: "/magazine/ai-ascolto", title: "L'AI ci darà più ascolto. Ma ascolto è un'altra cosa", tag: "Sullo stesso tema" },
];

const ext = (href: string, label: string, color = INK) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color, textDecoration: "underline", textUnderlineOffset: 4 }}>
    {label}
  </a>
);

function Label({ n, name, note }: { n: string; name: string; note: string }) {
  return (
    <div style={{ background: "#f3f3f0", padding: "20px clamp(24px, 6vw, 80px)", borderTop: "1px solid #ddd" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888" }}>Variante {n}</span>
        <strong style={{ ...GROTESK, display: "block", fontSize: 20, margin: "4px 0 4px" }}>{name}</strong>
        <span style={{ fontSize: 14, color: "#666" }}>{note}</span>
      </div>
    </div>
  );
}

function ArticleCards({ dark = false }: { dark?: boolean }) {
  const fg = dark ? "#fff" : INK;
  const border = dark ? "rgba(255,255,255,0.18)" : "#E2E2E2";
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: 48 }}>
      {articles.map((a) => (
        <Link key={a.href} href={a.href} style={{ display: "block", padding: "20px 20px 24px", border: `1px solid ${border}`, color: fg, textDecoration: "none" }}>
          <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.55 }}>{a.tag}</span>
          <span style={{ ...GROTESK, display: "flex", justifyContent: "space-between", gap: 12, fontSize: 16, fontWeight: 600, lineHeight: 1.35, marginTop: 10 }}>
            {a.title}
            <ArrowUpRight size={18} style={{ flexShrink: 0, opacity: 0.6 }} />
          </span>
        </Link>
      ))}
    </div>
  );
}

/* A — Citazione e numeri: Kelly come epigrafe grande, numeri come cifre */
function VarianteA() {
  return (
    <section style={{ padding: PAD, background: "#fff" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888" }}>Kevin Kelly, {ext(WIRED, "Wired", "#888")}, 2014</span>
        <blockquote style={{ ...SERIF, fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.2, margin: "16px 0 0", maxWidth: 820, color: INK }}>
          «Passeremo il prossimo decennio […] in una crisi d&apos;identità permanente, chiedendoci di continuo a cosa servono gli esseri umani.»
        </blockquote>
        <p style={{ fontSize: 16, lineHeight: 1.75, color: "#444", margin: "24px 0 0", maxWidth: 640 }}>
          Quel decennio è passato, e la domanda oggi arriva in ogni organizzazione, ruolo per ruolo. Noi partiamo da lì.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3" style={{ marginTop: 56, borderTop: `3px solid ${INK}` }}>
          {[
            { big: "26,4%", txt: "degli occupati italiani lavora dove l'AI può affiancare il lavoro", src: ext(INAPP, "INAPP, 2024", "#888") },
            { big: "23%", txt: "lavora dove l'AI rischia di sostituirlo", src: ext(INAPP, "INAPP, 2024", "#888") },
            { big: "Età", txt: "nessuna differenza nell'esposizione all'AI", src: ext(BDI, "Banca d'Italia, 2024", "#888") },
          ].map((s) => (
            <div key={s.big} style={{ padding: "28px 24px 28px 0" }}>
              <div style={{ ...GROTESK, fontSize: "clamp(44px, 6vw, 72px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>{s.big}</div>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "#444", margin: "12px 0 8px", maxWidth: 240 }}>{s.txt}</p>
              <span style={{ ...MONO, fontSize: 11 }}>{s.src}</span>
            </div>
          ))}
        </div>
        <p style={{ ...GROTESK, fontSize: "clamp(20px, 2.4vw, 28px)", fontWeight: 700, lineHeight: 1.3, margin: "16px 0 0", maxWidth: 720, background: ACCENT, display: "inline", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "2px 8px" }}>
          Nessuno di questi numeri racconta come le persone vivono la trasformazione. Il workshop mette al centro proprio questo.
        </p>
        <ArticleCards />
      </div>
    </section>
  );
}

/* B — Linea del tempo: 2014, 2024, oggi */
function VarianteB() {
  const steps = [
    {
      year: "2014",
      title: "La domanda",
      body: <>Kevin Kelly scrive su {ext(WIRED, "Wired")} che passeremo il decennio successivo in una crisi d&apos;identità permanente, chiedendoci a cosa servono gli esseri umani.</>,
    },
    {
      year: "2024",
      title: "I numeri",
      body: <>Per {ext(INAPP, "INAPP")} l&apos;AI può affiancare il lavoro del 26,4% degli occupati italiani e rischia di sostituire quello del 23%. {ext(BDI, "Banca d'Italia")} non trova differenze per età nell&apos;esposizione.</>,
    },
    {
      year: "Oggi",
      title: "Le persone",
      body: <>La domanda arriva in ogni organizzazione, ruolo per ruolo, e nessuno di quei numeri racconta come le persone la vivono. Il workshop parte da qui.</>,
      highlight: true,
    },
  ];
  return (
    <section style={{ padding: PAD, background: "#fff" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h2 style={{ ...GROTESK, fontSize: "clamp(26px, 3.5vw, 44px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 48px", maxWidth: 640 }}>
          Una domanda di dieci anni fa, che oggi ha un nome e un ruolo.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ position: "relative" }}>
          {steps.map((s) => (
            <div key={s.year} style={{ borderTop: `3px solid ${INK}`, paddingTop: 20, background: s.highlight ? ACCENT : "transparent", padding: s.highlight ? "20px 20px 24px" : "20px 0 0" }}>
              <div style={{ ...GROTESK, fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>{s.year}</div>
              <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#666", display: "block", margin: "12px 0 10px" }}>{s.title}</span>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "#333", margin: 0 }}>{s.body}</p>
            </div>
          ))}
        </div>
        <ArticleCards />
      </div>
    </section>
  );
}

/* C — Blocco scuro: citazione a sinistra, numeri e chiusura a destra */
function VarianteC() {
  return (
    <section style={{ padding: PAD, background: INK, color: "#fff" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>Dieci anni fa</span>
            <blockquote style={{ ...SERIF, fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.25, margin: "16px 0 16px", color: "#fff" }}>
              «Passeremo il prossimo decennio […] in una crisi d&apos;identità permanente, chiedendoci di continuo a cosa servono gli esseri umani.»
            </blockquote>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>Kevin Kelly, {ext(WIRED, "Wired", "rgba(255,255,255,0.8)")}, 2014</span>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(255,255,255,0.8)", margin: "24px 0 0" }}>
              Quel decennio è passato, e la domanda oggi arriva in ogni organizzazione, ruolo per ruolo. Noi partiamo da lì.
            </p>
          </div>
          <div>
            <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>Cosa misurano gli studi</span>
            {[
              { big: "26,4%", txt: <>degli occupati: l&apos;AI può affiancare il lavoro ({ext(INAPP, "INAPP, 2024", "rgba(255,255,255,0.8)")})</> },
              { big: "23%", txt: <>degli occupati: l&apos;AI rischia di sostituirlo ({ext(INAPP, "INAPP, 2024", "rgba(255,255,255,0.8)")})</> },
              { big: "Età", txt: <>nessuna differenza nell&apos;esposizione ({ext(BDI, "Banca d'Italia, 2024", "rgba(255,255,255,0.8)")})</> },
            ].map((s) => (
              <div key={s.big} style={{ display: "flex", alignItems: "baseline", gap: 20, padding: "18px 0", borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
                <span style={{ ...GROTESK, fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: ACCENT, minWidth: 120, letterSpacing: "-0.03em" }}>{s.big}</span>
                <span style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.8)" }}>{s.txt}</span>
              </div>
            ))}
            <p style={{ ...GROTESK, fontSize: 20, fontWeight: 700, lineHeight: 1.35, margin: "24px 0 0" }}>
              Nessuno di questi numeri racconta come le persone vivono la trasformazione. Il workshop mette al centro proprio questo.
            </p>
          </div>
        </div>
        <ArticleCards dark />
      </div>
    </section>
  );
}

export default function Varianti() {
  return (
    <main style={{ background: "#fff", color: INK }}>
      <div style={{ padding: "48px clamp(24px, 6vw, 80px) 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <h1 style={{ ...GROTESK, fontSize: 32, fontWeight: 700, margin: 0 }}>Sezione Kelly e studi: tre varianti</h1>
          <p style={{ color: "#666", margin: "8px 0 0" }}>Pagina di anteprima, non indicizzata. Testi invariati, cambia solo la forma.</p>
        </div>
      </div>
      <Label n="A" name="Citazione e cifre" note="Kelly come citazione grande, i tre dati come cifre affiancate, la chiusura evidenziata in giallo." />
      <VarianteA />
      <Label n="B" name="Linea del tempo" note="2014, 2024, oggi: la domanda, i numeri, le persone. L'ultimo passo in giallo è il workshop." />
      <VarianteB />
      <Label n="C" name="Blocco scuro" note="Fondo nero come l'apertura della pagina: citazione a sinistra, dati in giallo a destra." />
      <VarianteC />
    </main>
  );
}
