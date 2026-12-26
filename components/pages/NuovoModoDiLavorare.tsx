"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { CompassIcon, EarIcon, HouseIcon, PathIcon, PersonIcon, StairsIcon, VoicesIcon } from "@/components/VenturoIcons";

const ACCENT = "#E6FF3D";
const INK = "#111";
const MONO: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" };
const GROTESK = "'Space Grotesk', system-ui, sans-serif";
const SERIF_ITALIC: React.CSSProperties = {
  fontFamily: "'Instrument Serif', Georgia, serif",
  fontStyle: "italic",
  fontWeight: 400,
};
const SECTION_PAD = "clamp(56px, 9vh, 96px) clamp(24px, 6vw, 80px)";
const H2: React.CSSProperties = {
  fontFamily: GROTESK,
  fontSize: "clamp(26px, 3.5vw, 44px)",
  fontWeight: 700,
  lineHeight: 1.1,
  letterSpacing: "-0.025em",
  margin: "0 0 28px",
  maxWidth: 680,
};
const EYEBROW = (color: string): React.CSSProperties => ({
  ...MONO,
  fontSize: 10,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color,
  display: "block",
  marginBottom: 28,
});

/**
 * Cambio di sede e nuovo modo di lavorare. Le fasi sono quelle già fatte nei
 * casi AMC Italia e McCann Health, più il lavoro con i manager.
 */
const pains = [
  { Icon: HouseIcon, title: "Spazi nuovi, abitudini di prima", body: "Arrivano le aree comuni e ognuno cerca la sua scrivania. Le riunioni restano quelle di sempre, in stanze più belle." },
  { Icon: PersonIcon, title: "I manager stanno nel mezzo", body: "Ricevono una decisione già presa e devono spiegarla a un team che la teme. Di rado qualcuno li ha preparati a farlo." },
  { Icon: VoicesIcon, title: "Le domande girano nei corridoi", body: "Perderò il mio posto? È un taglio dei costi? Perché loro sì e noi no? Se nessuno risponde, ognuno si dà la sua risposta." },
];

const steps = [
  { Icon: EarIcon, n: "01", title: "Ascolto", body: "Interviste al vertice e poche domande aperte a tutti. Raccogliamo come si lavora oggi: cosa funziona, cosa pesa, cosa nessuno vuole perdere." },
  { Icon: CompassIcon, n: "02", title: "Criteri scelti dalle persone", body: "Nei workshop il gruppo dice a cosa deve servire il nuovo modo di lavorare. Ne escono pochi valori, e ogni scelta su spazi, strumenti e regole si confronta con quelli." },
  { Icon: StairsIcon, n: "03", title: "Manager preparati", body: "Lavoriamo con chi guida i team sulle conversazioni difficili: cosa cambia, cosa resta, cosa si può ancora decidere insieme." },
  { Icon: PathIcon, n: "04", title: "Un racconto che accompagna", body: "La comunicazione interna segue il progetto dall'inizio, con le domande vere delle persone e le risposte che ci sono, anche quando sono parziali." },
];

const cases = [
  { title: "AMC Italia", meta: "12 mesi", body: "Quattro valori, usciti dai workshop con tutti i dipendenti, hanno guidato le scelte su spazi, strumenti e processi.", href: "/casi-studio/amc-italia" },
  { title: "McCann Health", meta: "Ascolto e envisioning", body: "Sei interviste al board e quattro domande aperte a tutta l'organizzazione, prima di disegnare il nuovo ufficio.", href: "/casi-studio/mccann-health" },
];

const audience = [
  "Chi cambia sede, la ristruttura o passa da uffici chiusi a spazi aperti.",
  "Chi ha introdotto il lavoro ibrido e si ritrova regole diverse da un capo all'altro.",
  "Chi ha già scelto architetti e arredi, e si accorge che manca la parte sulle persone.",
];

const CARD: React.CSSProperties = { padding: "28px 24px", border: "1px solid #E8E8E8", borderTop: `3px solid ${INK}` };
const CARD_TITLE: React.CSSProperties = { fontFamily: GROTESK, fontSize: 18, fontWeight: 700, display: "block", marginBottom: 10 };
const CARD_BODY: React.CSSProperties = { margin: 0, fontSize: 14, lineHeight: 1.75, color: "#555" };
const WRAP: React.CSSProperties = { maxWidth: 960, margin: "0 auto" };

const NuovoModoDiLavorarePage = () => {
  return (
    <div style={{ backgroundColor: "#fff", color: INK }}>
      <SEO
        title="Cambio di sede e nuovo modo di lavorare"
        description="Accompagniamo le persone in un cambio di sede, nel lavoro ibrido e negli spazi aperti. Change management che parte da come si lavora oggi."
        canonical="https://venturoconsulting.it/nuovo-modo-di-lavorare"
        lang="it"
      />
      <Header />

      <main>
        {/* Hero, nero */}
        <section style={{ backgroundColor: INK, color: "#fff", padding: "clamp(100px, 14vh, 160px) clamp(24px, 6vw, 80px) clamp(64px, 10vh, 100px)" }}>
          <div style={WRAP}>
            <span style={EYEBROW(ACCENT)}>Cambio di sede · Nuovo modo di lavorare</span>
            <h1 style={{ fontFamily: GROTESK, fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 700, lineHeight: 1.03, letterSpacing: "-0.03em", margin: "0 0 28px" }}>
              La sede cambia in un giorno. <em style={{ ...SERIF_ITALIC, color: ACCENT, display: "block" }}>Le abitudini no.</em>
            </h1>
            <p style={{ fontSize: "clamp(16px, 1.8vw, 20px)", lineHeight: 1.65, color: "rgba(255,255,255,0.7)", maxWidth: 620, margin: 0 }}>
              Accompagniamo le persone in un cambio di sede, nel lavoro ibrido, nel passaggio a spazi aperti. Partiamo da come lavorano oggi e costruiamo con loro il modo in cui lavoreranno domani.
            </p>
          </div>
        </section>

        {/* Cosa succede, bianco */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#fff" }}>
          <div style={WRAP}>
            <span style={EYEBROW("#666")}>Cosa succede di solito</span>
            <h2 style={H2}>Il progetto pensa agli spazi. Le persone pensano a cosa perdono.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pains.map(({ Icon, title, body }) => (
                <div key={title} style={CARD}>
                  <Icon className="w-16 h-16 mb-5" />
                  <h3 style={{ ...CARD_TITLE, margin: "0 0 10px" }}>{title}</h3>
                  <p style={CARD_BODY}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Come lavoriamo, giallo */}
        <section style={{ padding: SECTION_PAD, backgroundColor: ACCENT }}>
          <div style={WRAP}>
            <span style={EYEBROW("rgba(0,0,0,0.65)")}>Come lavoriamo</span>
            <h2 style={H2}>Chi userà gli spazi partecipa alle scelte.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {steps.map(({ Icon, n, title, body }) => (
                <div key={n} style={{ backgroundColor: "#fff", padding: "28px 24px", borderTop: `3px solid ${INK}` }}>
                  <div className="flex items-start justify-between mb-5">
                    <Icon className="w-16 h-16" />
                    <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.1em", color: "#666" }}>{n}</span>
                  </div>
                  <h3 style={{ ...CARD_TITLE, margin: "0 0 10px" }}>{title}</h3>
                  <p style={CARD_BODY}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Una domanda, scuro */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#1a1a1a", color: "#fff" }}>
          <div style={WRAP}>
            <span style={EYEBROW("rgba(255,255,255,0.6)")}>Una delle domande che facciamo</span>
            <p style={{ ...SERIF_ITALIC, fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.2, margin: 0, maxWidth: 820 }}>
              Se la vostra azienda si trasferisse, cosa portereste con voi e cosa lascereste?
            </p>
          </div>
        </section>

        {/* Casi, bianco */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#fff" }}>
          <div style={WRAP}>
            <span style={EYEBROW("#666")}>Dove l&apos;abbiamo fatto</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cases.map((c) => (
                <Link key={c.href} href={c.href} className="block no-underline hover:opacity-70 transition-opacity" style={{ ...CARD, color: INK }}>
                  <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.08em", color: "#666", display: "block", marginBottom: 12 }}>{c.meta}</span>
                  <h3 style={{ ...CARD_TITLE, fontSize: 24, margin: "0 0 10px" }}>{c.title}</h3>
                  <p style={{ ...CARD_BODY, marginBottom: 20 }}>{c.body}</p>
                  <span style={{ fontSize: 14, fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 4 }}>Leggi il caso →</span>
                </Link>
              ))}
            </div>
            <p style={{ fontSize: 13, color: "#666", margin: "20px 0 0" }}>In collaborazione con Smartworking srl</p>
          </div>
        </section>

        {/* Per chi, grigio chiaro */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#F7F7F5" }}>
          <div style={WRAP}>
            <span style={EYEBROW("#666")}>Per chi</span>
            {audience.map((t) => (
              <p key={t} style={{ borderTop: "1px solid #E0E0E0", padding: "20px 0", margin: 0, fontSize: 16, lineHeight: 1.7, color: "#333" }}>{t}</p>
            ))}
          </div>
        </section>

        {/* CTA, nero */}
        <section style={{ backgroundColor: INK, padding: "clamp(64px, 10vh, 100px) clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            <h2 style={{ fontFamily: GROTESK, fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.025em", color: "#fff", margin: "0 0 20px" }}>
              Cosa deve cambiare, oltre all&apos;indirizzo?
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.65)", margin: "0 0 36px" }}>
              Raccontateci a che punto siete: partiamo da lì.
            </p>
            <a
              href="/#contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, backgroundColor: ACCENT, color: INK, padding: "16px 32px", fontSize: 15, fontWeight: 600, fontFamily: GROTESK, letterSpacing: "0.02em", textDecoration: "none" }}
            >
              Parliamone
              <span style={{ fontSize: 18 }} aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default NuovoModoDiLavorarePage;
