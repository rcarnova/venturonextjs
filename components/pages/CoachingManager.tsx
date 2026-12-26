"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { DumbbellIcon, GroupIcon, LensIcon, PersonIcon, SheetIcon, StairsIcon } from "@/components/VenturoIcons";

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
const P: React.CSSProperties = { fontSize: 16, lineHeight: 1.75, color: "#444", margin: "0 0 18px", maxWidth: 680 };
const EYEBROW = (color: string): React.CSSProperties => ({
  ...MONO,
  fontSize: 10,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color,
  display: "block",
  marginBottom: 28,
});

const fronts = [
  { Icon: PersonIcon, title: "Verso se stessi", body: "Darsi il permesso di occupare il ruolo." },
  { Icon: StairsIcon, title: "Verso chi sta sopra", body: "Farsi riconoscere come manager da chi ti ha visto crescere in un altro ruolo." },
  { Icon: GroupIcon, title: "Verso il team", body: "Guadagnarsi autorevolezza, non solo autorità formale." },
];

const tempi = [
  { Icon: SheetIcon, n: "Prima", body: "La prepariamo insieme: cosa vuoi ottenere, cosa temi, cosa provi a fare diversamente." },
  { Icon: DumbbellIcon, n: "Durante", body: "Il coach è presente e osserva. La situazione è tua." },
  { Icon: LensIcon, n: "Dopo", body: "La rileggiamo: com'è andata, cosa potevi chiedere in più, cosa hai imparato." },
];

const steps = [
  { n: "01", title: "Patto di coaching", body: "Gli obiettivi di sviluppo si definiscono all'inizio, insieme al responsabile diretto." },
  { n: "02", title: "Sessioni di coaching", body: "Incontri individuali di due ore, distribuiti nei mesi, per allenarsi sui casi reali rispetto agli obiettivi." },
  { n: "03", title: "Palestre", body: "Affiancamento in una situazione reale ad alta posta in gioco, preparata e riletta insieme." },
  { n: "04", title: "Result check", body: "A metà e a fine percorso, di nuovo con il responsabile diretto, per vedere cosa è cambiato." },
];

const CoachingManagerPage = () => {
  return (
    <div style={{ backgroundColor: "#fff", color: INK }}>
      <SEO
        title="Coaching individuale per manager, con le palestre"
        description="Coaching individuale per manager: sessioni one-to-one e palestre, il coach accanto al manager in situazioni reali. Per chi guida persone da poco."
        canonical="https://venturoconsulting.it/coaching-manager"
        lang="it"
      />
      <Header />

      <main>
        {/* Hero, nero */}
        <section style={{ backgroundColor: INK, color: "#fff", padding: "clamp(100px, 14vh, 160px) clamp(24px, 6vw, 80px) clamp(64px, 10vh, 100px)" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={EYEBROW(ACCENT)}>Percorso per manager · Coaching individuale</span>
            <h1 style={{ fontFamily: GROTESK, fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 700, lineHeight: 1.03, letterSpacing: "-0.03em", margin: "0 0 28px" }}>
              Il ruolo si impara <em style={{ ...SERIF_ITALIC, color: ACCENT }}>dove si gioca.</em>
            </h1>
            <p style={{ fontSize: "clamp(16px, 1.8vw, 20px)", lineHeight: 1.65, color: "rgba(255,255,255,0.7)", maxWidth: 600, margin: "0 0 48px" }}>
              Coaching individuale per chi guida persone. Con le palestre: il coach accanto al manager dentro una situazione reale, quando la posta in gioco è alta.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 40px", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 28 }}>
              {[
                { n: "1:1", label: "coaching individuale" },
                { n: "4", label: "momenti" },
                { n: "3-6", label: "mesi" },
              ].map(({ n, label }) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 56 }}>
                  <span style={{ fontFamily: GROTESK, fontSize: 36, fontWeight: 700, color: ACCENT, lineHeight: 1 }}>{n}</span>
                  <span style={{ ...MONO, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* La competenza non basta, bianco */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#fff" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={EYEBROW("#888")}>Il passaggio</span>
            <h2 style={H2}>La competenza non basta.</h2>
            <p style={P}>
              La maggior parte dei manager cresce dentro l&apos;organizzazione. Viene scelta perché è brava nel suo lavoro. Ma per diventare manager la competenza tecnica serve poco: bisogna riconoscersi nel ruolo, prima ancora di essere riconosciuti dagli altri.
            </p>
            <p style={{ ...P, marginBottom: 32 }}>Succede su tre fronti, insieme.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginBottom: 32 }}>
              {fronts.map(({ Icon, title, body }) => (
                <div key={title} style={{ padding: "28px 24px", border: "1px solid #E8E8E8", borderTop: `3px solid ${INK}` }}>
                  <Icon className="w-16 h-16 mb-5" />
                  <strong style={{ fontFamily: GROTESK, fontSize: 16, fontWeight: 700, display: "block", marginBottom: 10 }}>{title}</strong>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "#555" }}>{body}</p>
                </div>
              ))}
            </div>
            <p style={P}>
              E intanto il ruolo di prima non se ne va: colleghi e interlocutori continuano a cercarti come prima. È{" "}
              <Link href="/magazine/la-promozione-che-somma-i-ruoli" style={{ color: INK, textDecoration: "underline", textUnderlineOffset: 4 }}>
                la promozione che somma i ruoli
              </Link>
              , e brucia proprio l&apos;energia che servirebbe a guidare.
            </p>
          </div>
        </section>

        {/* Palestre, giallo */}
        <section style={{ padding: SECTION_PAD, backgroundColor: ACCENT }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={EYEBROW("rgba(0,0,0,0.45)")}>Il nostro approccio</span>
            <h2 style={H2}>Coaching, più le palestre.</h2>
            <p style={{ ...P, color: "#222" }}>
              Il coaching individuale lavora sugli obiettivi di sviluppo di ciascun manager, sessione dopo sessione, su casi reali. Da solo però resta nella stanza del coaching.
            </p>
            <p style={{ ...P, color: "#222", marginBottom: 36 }}>
              Per questo aggiungiamo le <strong>palestre</strong>: momenti più intensi in cui il coach affianca il manager dentro una situazione reale e specifica. Una presentazione al management. Un team meeting difficile. L&apos;incontro in cui chiarire con i propri responsabili cosa cambia con il nuovo ruolo, e come comunicarlo ai colleghi.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tempi.map((t) => (
                <div key={t.n} style={{ backgroundColor: "#fff", padding: "28px 24px", borderTop: `3px solid ${INK}` }}>
                  <t.Icon className="w-16 h-16 mb-5" />
                  <strong style={{ fontFamily: GROTESK, fontSize: 18, fontWeight: 700, display: "block", marginBottom: 10 }}>{t.n}</strong>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "#555" }}>{t.body}</p>
                </div>
              ))}
            </div>
            <p style={{ ...SERIF_ITALIC, fontSize: "clamp(20px, 2.4vw, 28px)", lineHeight: 1.4, margin: "40px 0 0" }}>
              Il ruolo non si allena in aula. Si allena dove si gioca.
            </p>
          </div>
        </section>

        {/* Come funziona, bianco */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#fff" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={EYEBROW("#888")}>Come funziona</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginBottom: 32 }}>
              {steps.map((s) => (
                <div key={s.n} style={{ padding: "28px 24px", border: "1px solid #E8E8E8", borderTop: `3px solid ${INK}` }}>
                  <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.1em", color: "#888", display: "block", marginBottom: 8 }}>{s.n}</span>
                  <strong style={{ fontFamily: GROTESK, fontSize: 18, fontWeight: 700, display: "block", marginBottom: 10 }}>{s.title}</strong>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "#555" }}>{s.body}</p>
                </div>
              ))}
            </div>
            <p style={P}>
              Il percorso dura da tre a sei mesi e si calibra sul ruolo e sul momento della persona. L&apos;avanzamento resta sempre visibile: si vedono le tappe, non il contenuto delle sessioni.
            </p>
          </div>
        </section>

        {/* Responsabile diretto, scuro */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#1a1a1a", color: "#fff" }}>
          <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
            <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>
              Il responsabile diretto è l&apos;ossatura
            </span>
            <p style={{ ...SERIF_ITALIC, fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.65, color: "rgba(255,255,255,0.88)", margin: 0 }}>
              Patto e result check coinvolgono chi sta sopra il manager. Servono a far crescere anche la cultura manageriale intorno alla persona, oltre alla persona stessa. Un manager non cambia da solo se il sistema che lo circonda resta uguale.
            </p>
          </div>
        </section>

        {/* Per chi, grigio chiaro */}
        <section style={{ padding: SECTION_PAD, backgroundColor: "#F7F7F5" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <span style={EYEBROW("#888")}>Per chi</span>
            <div style={{ marginBottom: 32 }}>
              {[
                "Chi è appena diventato manager, spesso promosso dall'interno per competenza.",
                "Chi cambia perimetro: da un piccolo gruppo a una squadra molto più grande.",
                "Le organizzazioni che hanno un'academy o un percorso di formazione e vogliono portare in campo quello che si impara in aula.",
              ].map((t) => (
                <p key={t} style={{ borderTop: "1px solid #E0E0E0", padding: "20px 0", margin: 0, fontSize: 15, lineHeight: 1.7, color: "#333" }}>{t}</p>
              ))}
              <div style={{ borderTop: "1px solid #E0E0E0" }} />
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "#555", margin: 0 }}>
              Per un gruppo di manager che vuole lavorare insieme sul senso del proprio modo di guidare c&apos;è{" "}
              <Link href="/leading-by-purpose" style={{ color: INK, textDecoration: "underline", textUnderlineOffset: 4 }}>
                Leading by Purpose
              </Link>
              . Il coaching individuale è per quando la sfida è della singola persona.
            </p>
          </div>
        </section>

        {/* CTA, nero */}
        <section style={{ backgroundColor: INK, padding: "clamp(64px, 10vh, 100px) clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <div style={{ maxWidth: 580, margin: "0 auto" }}>
            <h2 style={{ fontFamily: GROTESK, fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.025em", color: "#fff", margin: "0 0 20px" }}>
              Avete un manager da accompagnare nel nuovo ruolo?
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", margin: "0 0 36px" }}>
              Raccontateci la situazione: partiamo da lì.
            </p>
            <a
              href="/#contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, backgroundColor: ACCENT, color: INK, padding: "16px 32px", fontSize: 15, fontWeight: 600, fontFamily: GROTESK, letterSpacing: "0.02em", textDecoration: "none" }}
            >
              Parliamone
              <span style={{ fontSize: 18 }}>→</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CoachingManagerPage;
