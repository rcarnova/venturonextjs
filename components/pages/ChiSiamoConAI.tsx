"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import Link from "next/link";
import {
  Users,
  Fingerprint,
  BookOpen,
  Map,
  Zap,
  FileText,
  ChevronDown,
} from "lucide-react";

const moments = [
  {
    n: "01",
    session: 1,
    title: "Che cosa intendiamo per agenticità",
    icon: Fingerprint,
    desc: "Due significati che si tengono: l'AI agentica, cioè agenti che eseguono compiti in autonomia, e l'agenticità delle persone, cioè scegliere, giudicare e prendere iniziativa oltre il proprio ruolo. Quando gli agenti eseguono, alle persone resta la seconda.",
  },
  {
    n: "02",
    session: 1,
    title: "Racconti",
    icon: BookOpen,
    desc: "In piccoli gruppi misti, ognuno racconta un'attività che lo fa sentire utile e una che, se sparisse domani, non gli mancherebbe. È qui che emerge il legame tra ruolo e identità.",
  },
  {
    n: "03",
    session: 1,
    title: "La mappa",
    icon: Map,
    desc: "Il gruppo costruisce insieme tre colonne: cosa temo di perdere, dove sento di valere, cosa farei se l'AI mi liberasse tempo.",
  },
  {
    n: "04",
    session: 2,
    title: "Dove si accende l'iniziativa",
    icon: Zap,
    desc: "Riprendiamo le mappe alla luce della settimana passata: dove le persone prendono già iniziativa, cosa la frena e cosa le farebbe sentire più coinvolte. L'agenticità diventa una lettura concreta di motivazione ed engagement.",
  },
  {
    n: "05",
    session: 2,
    title: "I principi di agenticità",
    icon: FileText,
    desc: "Il gruppo chiude scrivendo la prima bozza dei principi di agenticità: cosa resta alle persone quando gli agenti eseguono, e cosa l'organizzazione deve fare perché l'AI diventi un'abitudine di tutti.",
  },
];

const outcomes = [
  "La mappa delle sfide e dei punti di valore, con le parole delle persone.",
  "Una lettura dei pattern: dove l'iniziativa nasce e dove si spegne, tra ruoli, funzioni e sedi.",
  "Le condizioni di contesto chieste dal gruppo, con le nostre raccomandazioni su 2-3 interventi possibili.",
  "Un gruppo di persone che ha già un linguaggio comune sull'agenticità.",
  "La prima bozza dei principi di agenticità, scritta dal gruppo, da allargare poi al resto dell'organizzazione.",
];

const faqs = [
  {
    q: "A chi è rivolto il workshop?",
    a: "A organizzazioni che stanno introducendo l'AI e sentono che le resistenze hanno poco a che fare con gli strumenti. In aula 12-20 persone scelte per essere un campione eterogeneo per ruolo, sede ed esperienza, con almeno un dirigente che partecipa alla pari.",
  },
  {
    q: "Quanto dura?",
    a: "Due mezze giornate di circa quattro ore, in presenza, a una settimana di distanza. Nel mezzo ognuno osserva il proprio lavoro con una traccia semplice. Prima c'è un colloquio con chi lo promuove e tre domande narrative per i partecipanti. Dopo, entro due settimane, una restituzione in un incontro, non un report da leggere.",
  },
  {
    q: "È un corso sull'uso dell'AI?",
    a: "No. Non insegniamo strumenti. Facciamo emergere cosa l'AI sta muovendo nel modo in cui le persone si sentono utili, e cosa serve perché l'AI diventi un'abitudine di tutti e non di pochi. Non serve saperla usare per partecipare.",
  },
  {
    q: "Cosa succede dopo?",
    a: "Il workshop è un punto di partenza. Da qui si può allargare l'ascolto con Lumen, lavorare con i leader con Leading by Purpose, oppure fermarsi con un quadro chiaro di cosa sta succedendo.",
  },
  {
    q: "Cosa succede a quello che le persone raccontano?",
    a: "Nella restituzione nessuna frase è attribuita a una persona. Lo diciamo ai partecipanti in apertura, perché senza questa garanzia non si parla davvero.",
  },
];

const ACCENT = "#E6FF3D";
const INK = "#111";
const MONO: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" };
const SERIF_ITALIC: React.CSSProperties = {
  fontFamily: "'Instrument Serif', Georgia, serif",
  fontStyle: "italic",
  fontWeight: 400,
};

const H2: React.CSSProperties = {
  fontFamily: "'Space Grotesk', system-ui, sans-serif",
  fontSize: "clamp(26px, 3.5vw, 44px)",
  fontWeight: 700,
  lineHeight: 1.1,
  letterSpacing: "-0.025em",
};
const PAD = "clamp(56px, 9vh, 96px) clamp(24px, 6vw, 80px)";

const ChiSiamoConAIPage = () => {
  return (
    <div style={{ backgroundColor: "#fff", color: INK }}>
      <SEO
        title="Chi siamo con l'AI — Workshop su AI, ruolo e identità"
        description="Due mezze giornate con un gruppo eterogeneo: l'agenticità come leva di motivazione ed engagement, e cosa le persone temono di perdere se l'AI cambia il lavoro."
        canonical="https://venturoconsulting.it/chi-siamo-con-l-ai"
        lang="it"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <Header />

      <main>
        {/* ── Hero — nero ── */}
        <section
          style={{
            backgroundColor: INK,
            color: "#fff",
            padding: "clamp(100px, 14vh, 160px) clamp(24px, 6vw, 80px) clamp(64px, 10vh, 100px)",
          }}
        >
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: ACCENT, display: "block", marginBottom: 20 }}>
              Workshop · AI e identità
            </span>
            <h1
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontSize: "clamp(40px, 6vw, 80px)",
                fontWeight: 700,
                lineHeight: 1.03,
                letterSpacing: "-0.03em",
                margin: "0 0 28px",
              }}
            >
              Chi siamo con l&apos;<em style={{ ...SERIF_ITALIC, color: ACCENT }}>AI</em>
            </h1>
            <p
              style={{
                fontSize: "clamp(16px, 1.8vw, 20px)",
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.7)",
                maxWidth: 620,
                margin: "0 0 48px",
              }}
            >
              L&apos;AI non mette in crisi le attività. Mette in crisi il ruolo come fonte di
              identità, e con lui la motivazione. In due mezze giornate, con un gruppo eterogeneo,
              facciamo emergere dove le persone sentono di poter incidere, cosa temono di perdere
              e cosa serve perché l&apos;iniziativa diventi un&apos;abitudine.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px 40px",
                borderTop: "1px solid rgba(255,255,255,0.12)",
                paddingTop: 28,
              }}
            >
              {[
                { n: "2", label: "mezze giornate" },
                { n: "12-20", label: "persone" },
                { n: "5", label: "momenti" },
                { n: "2", label: "facilitatori" },
              ].map(({ n, label }) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 56 }}>
                  <span style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: 36, fontWeight: 700, color: ACCENT, lineHeight: 1 }}>{n}</span>
                  <span style={{ ...MONO, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Approccio — bianco ── */}
        <section style={{ padding: PAD, backgroundColor: "#fff" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 32 }}>
              Il nostro approccio
            </span>
            <h2 style={{ ...H2, margin: "0 0 40px", maxWidth: 640 }}>
              Non è un corso sull&apos;AI.<br />È ascolto di chi la sta vivendo.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  Icon: Fingerprint,
                  title: "Il ruolo è un motore di identità",
                  body: "Quando uno strumento fa in trenta secondi quello che richiedeva tre ore, la domanda che emerge non è «come lo uso?». È «quanto valgo, adesso?». Sono domande di identità, e quasi nessuno le pone ad alta voce in riunione.",
                },
                {
                  Icon: Users,
                  title: "L'agenticità è una leva di engagement",
                  body: "Scegliere, giudicare, prendere iniziativa: è lì che le persone sentono di contare. Quando l'AI si prende l'esecuzione, è su questa parte del lavoro che si gioca la motivazione. E dipende dal contesto più che dall'età.",
                },
              ].map(({ Icon, title, body }) => (
                <div
                  key={title}
                  style={{
                    padding: "28px 24px",
                    border: "1px solid #E8E8E8",
                    borderTop: `3px solid ${INK}`,
                  }}
                >
                  <Icon size={22} style={{ marginBottom: 16, color: INK }} />
                  <strong style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: 16, fontWeight: 700, display: "block", marginBottom: 10 }}>
                    {title}
                  </strong>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "#555" }}>{body}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: INK, margin: "32px 0 0", paddingLeft: 20, borderLeft: `3px solid ${INK}`, maxWidth: 720 }}>
              Nel 2014 Kevin Kelly scriveva su{" "}
              <a href="https://www.wired.com/story/brain-power/" target="_blank" rel="noopener noreferrer" style={{ color: INK, textDecoration: "underline", textUnderlineOffset: 4 }}>
                Wired
              </a>{" "}
              che avremmo passato il decennio successivo in una crisi d&apos;identità permanente,
              chiedendoci a cosa servono gli esseri umani. Quel decennio è passato, e la domanda
              oggi arriva in ogni organizzazione, ruolo per ruolo. Noi partiamo da lì.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: "#555", margin: "28px 0 0" }}>
              Il ragionamento completo è nell&apos;articolo{" "}
              <Link href="/magazine/ai-generazioni-identita" style={{ color: INK, textDecoration: "underline", textUnderlineOffset: 4 }}>
                Non è una questione di età. L&apos;AI, il ruolo e chi siamo al lavoro
              </Link>
              . Sullo stesso tema anche{" "}
              <Link href="/magazine/competenze-ai-cultura" style={{ color: INK, textDecoration: "underline", textUnderlineOffset: 4 }}>
                Non è (solo) un problema di competenze
              </Link>{" "}
              e{" "}
              <Link href="/magazine/ai-ascolto" style={{ color: INK, textDecoration: "underline", textUnderlineOffset: 4 }}>
                L&apos;AI ci darà più ascolto. Ma ascolto è un&apos;altra cosa
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ── I cinque momenti — giallo ── */}
        <section style={{ padding: PAD, backgroundColor: ACCENT }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(0,0,0,0.45)", display: "block", marginBottom: 32 }}>
              Due mezze giornate, in cinque momenti
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {moments.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.n} style={{ backgroundColor: "#fff", padding: "28px 24px", borderTop: `3px solid ${INK}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                      <Icon size={20} style={{ color: INK }} />
                      <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.1em", color: "#888" }}>{m.n}</span>
                    </div>
                    <span style={{ ...MONO, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>
                      {m.session === 1 ? "Prima sessione" : "Seconda sessione"}
                    </span>
                    <strong style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: 18, fontWeight: 700, display: "block", marginBottom: 10 }}>{m.title}</strong>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: "#555" }}>{m.desc}</p>
                  </div>
                );
              })}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: INK, margin: "32px 0 0", maxWidth: 640 }}>
              <strong>Tra le due sessioni passa una settimana.</strong> Ognuno annota i momenti in cui
              ha preso un&apos;iniziativa che contava e quelli in cui si è fermato. È il materiale da cui
              riparte la seconda sessione.
            </p>
          </div>
        </section>

        {/* ── Prima e dopo — scuro ── */}
        <section style={{ padding: PAD, backgroundColor: "#1a1a1a", color: "#fff" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", display: "block", marginBottom: 20 }}>
                Prima e dopo
              </span>
              <p style={{ ...SERIF_ITALIC, fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.6, color: "rgba(255,255,255,0.88)", margin: "0 0 20px" }}>
                Prima ascoltiamo chi promuove il workshop, per capire le sfide del progetto AI. Ai
                partecipanti mandiamo tre domande narrative, così arrivano in aula con qualcosa di
                proprio.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", margin: 0 }}>
                Entro due settimane restituiamo quello che è emerso, in un incontro e non con un
                report da leggere.
              </p>
            </div>
            <div>
              <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: ACCENT, display: "block", marginBottom: 20 }}>
                Cosa vi resta
              </span>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {outcomes.map((o) => (
                  <li key={o} style={{ borderTop: "1px solid rgba(255,255,255,0.12)", padding: "14px 0", fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.85)" }}>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── FAQ — grigio chiaro ── */}
        <section style={{ padding: PAD, backgroundColor: "#F7F7F5" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 32 }}>
              Domande frequenti
            </span>
            <div>
              {faqs.map((faq, i) => (
                <div key={i} style={{ borderTop: "1px solid #E0E0E0", padding: "24px 0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 10 }}>
                    <p style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: 15, margin: 0 }}>{faq.q}</p>
                    <ChevronDown size={16} style={{ color: "#aaa", flexShrink: 0, marginTop: 2 }} />
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: "#555", margin: 0 }}>{faq.a}</p>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #E0E0E0" }} />
            </div>
          </div>
        </section>

        {/* ── CTA — nero ── */}
        <section style={{ backgroundColor: INK, padding: "clamp(64px, 10vh, 100px) clamp(24px, 6vw, 80px)", textAlign: "center" }}>
          <div style={{ maxWidth: 580, margin: "0 auto" }}>
            <h2 style={{ ...H2, fontSize: "clamp(26px, 4vw, 44px)", color: "#fff", margin: "0 0 20px" }}>
              State introducendo l&apos;AI?
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", margin: "0 0 36px" }}>
              Raccontateci il contesto. Capiamo insieme se il workshop è il primo passo giusto per voi.
            </p>
            <a
              href="/#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: ACCENT,
                color: INK,
                padding: "16px 32px",
                fontSize: 15,
                fontWeight: 600,
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                letterSpacing: "0.02em",
                textDecoration: "none",
              }}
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

export default ChiSiamoConAIPage;
