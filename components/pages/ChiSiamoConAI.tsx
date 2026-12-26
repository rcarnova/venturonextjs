"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  BadgeIcon,
  BoltIcon,
  BookIcon,
  ColumnsIcon,
  EarIcon,
  GroupIcon,
  SheetIcon,
  VoicesIcon,
} from "@/components/VenturoIcons";

const moments = [
  {
    n: "00",
    session: 0,
    title: "Ascolto",
    icon: EarIcon,
    desc: "Nelle due settimane prima dell'aula incontriamo chi promuove il workshop e 4-5 persone del gruppo, in conversazioni individuali di 45 minuti. Ci raccontano come stanno vivendo l'AI nel loro lavoro. Le due sessioni vengono progettate a partire da ciò che emerge da questi incontri.",
  },
  {
    n: "01",
    session: 1,
    title: "Di cosa parliamo",
    icon: VoicesIcon,
    desc: "Partiamo da quello che è emerso nelle conversazioni e mettiamo in comune le parole. Davanti all'AI c'è chi è entusiasta, chi è scettico e chi semplicemente non sa: ognuno dice dove si trova, e anche il «non so» ha diritto di parola. Gli agenti AI svolgono sempre più compiti da soli; alle persone resta scegliere, giudicare, prendere iniziativa anche fuori dal proprio ruolo. È l'agenticità, il modo in cui le persone fanno propria l'AI.",
  },
  {
    n: "02",
    session: 1,
    title: "Racconti",
    icon: BookIcon,
    desc: "Apriamo con alcune storie vere di persone che stanno vivendo il cambiamento, per introdurre e ispirare quelle del gruppo. Poi, in piccoli gruppi eterogenei, ognuno racconta un'attività che lo fa sentire utile, una che non gli mancherebbe se sparisse domani e una che pensava fosse solo sua. Dai racconti si vede quanto il ruolo pesa sull'identità di ciascuno.",
  },
  {
    n: "03",
    session: 1,
    title: "Il mio ruolo ieri, oggi e domani",
    icon: ColumnsIcon,
    desc: "Il gruppo costruisce una mappa in tre colonne. Ieri: cosa del mio ruolo mi faceva sentire utile e temo di perdere. Oggi: dove sento di valere adesso. Domani: cosa farei se l'AI mi liberasse tempo. Messe una accanto all'altra, le colonne mostrano cosa il cambiamento toglie e cosa rende possibile.",
  },
  {
    n: "04",
    session: 2,
    title: "Dove si accende l'agenticità",
    icon: BoltIcon,
    desc: "Riprendiamo le mappe alla luce della settimana passata: dove le persone prendono già iniziativa, cosa la frena e cosa le farebbe sentire più coinvolte. Ne esce una lettura concreta di cosa serve, nel vostro contesto, per fare propria l'AI.",
  },
  {
    n: "05",
    session: 2,
    title: "I principi",
    icon: SheetIcon,
    desc: "Il gruppo chiude scrivendo la prima bozza dei principi, come comportamenti in cui riconoscersi: come lavora bene con l'AI una persona della vostra organizzazione, cosa resta alle persone mentre gli agenti AI eseguono, chi risponde delle decisioni prese con l'AI e cosa deve fare l'organizzazione perché l'AI entri nel lavoro di tutti. Gli strumenti cambiano in fretta: i principi si rivedono quando torniamo dopo un mese.",
  },
];

const outcomes = [
  "Una lettura di cosa frena l'adozione dell'AI nel vostro contesto e da dove ripartire.",
  "La mappa del ruolo ieri, oggi e domani, con le parole delle persone.",
  "Una lettura dei pattern: dove l'agenticità nasce e dove si spegne, tra ruoli, funzioni e sedi.",
  "Le condizioni di contesto chieste dal gruppo, con le nostre raccomandazioni su 2-3 interventi possibili.",
  "Un gruppo di persone consapevole di come cambia il proprio ruolo con l'AI, che può portare questa consapevolezza nel resto dell'organizzazione.",
  "La prima bozza dei principi, scritta dal gruppo, da allargare poi al resto dell'organizzazione.",
];

const faqs = [
  {
    q: "A chi è rivolto il workshop?",
    a: "A organizzazioni che stanno introducendo l'AI e sentono che le resistenze hanno poco a che fare con gli strumenti. In aula 12-20 persone scelte per essere un campione eterogeneo per ruolo, sede, esperienza e genere, con almeno un dirigente che partecipa alla pari.",
  },
  {
    q: "Si può fare con un solo reparto?",
    a: "Sì. Con un reparto la domanda diventa collettiva: il marketing ieri, oggi e domani. La mappa mostra cosa il reparto teme di perdere, dove porta valore oggi e cosa potrebbe diventare. Il gruppo resta eterogeneo per esperienza e anzianità, e coinvolge chi guida il reparto.",
  },
  {
    q: "Quanto dura?",
    a: "Due mezze giornate di circa quattro ore, in presenza, a una settimana di distanza. Prima ci sono le conversazioni di ascolto con chi lo promuove e con 4-5 persone del gruppo, più tre domande narrative per tutti i partecipanti. Tra le due sessioni ognuno osserva il proprio lavoro con una traccia semplice, e prova l'AI su un proprio compito annotando come si è sentito. Entro due settimane dalla fine restituiamo quello che è emerso in un incontro dal vivo. Dopo un mese torniamo a sentire 3-4 persone del gruppo, per capire cosa si è mosso.",
  },
  {
    q: "È un corso sull'uso dell'AI?",
    a: "No, non insegniamo strumenti e per partecipare non serve saperli usare. Lavoriamo con qualsiasi strumento l'azienda abbia scelto, senza legami con i fornitori. Il tema è come l'AI sta cambiando il modo in cui le persone si sentono utili, e cosa serve perché entri nel lavoro di tutti.",
  },
  {
    q: "Come si collega alla formazione sull'AI?",
    a: "Le va accanto. La formazione porta le competenze sugli strumenti; il workshop tiene al centro la persona e il modo in cui vive la trasformazione. Può venire prima di un percorso di formazione, durante o dopo.",
  },
  {
    q: "Cosa succede dopo?",
    a: "Il workshop sta in piedi da solo, con la sua fase di ascolto. Da qui si può allargare l'ascolto a tutta l'organizzazione con Lumen, lavorare con i leader con Leading by Purpose, oppure fermarsi con un quadro chiaro di cosa sta succedendo.",
  },
  {
    q: "Cosa succede a quello che le persone raccontano?",
    a: "Nella restituzione nessuna frase è attribuita a una persona, e vale anche per le conversazioni individuali. Lo diciamo a tutti fin dal primo contatto: senza questa garanzia le persone non parlano davvero.",
  },
];

const WIRED = "https://www.wired.com/story/brain-power/";

const studyStats = [
  { big: "26,4%", txt: "degli occupati italiani lavora dove l'AI può affiancare il lavoro", src: "INAPP, 2024", href: "https://oa.inapp.gov.it/server/api/core/bitstreams/da4b4591-8bc2-4a44-858c-3fc925463bc1/content" },
  { big: "23%", txt: "lavora dove l'AI rischia di sostituirlo", src: "INAPP, 2024", href: "https://oa.inapp.gov.it/server/api/core/bitstreams/da4b4591-8bc2-4a44-858c-3fc925463bc1/content" },
  { big: "Età", txt: "nessuna differenza nell'esposizione all'AI", src: "Banca d'Italia, 2024", href: "https://www.bancaditalia.it/pubblicazioni/qef/2024-0878/QEF_878_24.pdf" },
];

const relatedArticles = [
  { href: "/magazine/ai-generazioni-identita", title: "L'età c'entra poco. L'AI, il ruolo e chi siamo al lavoro", tag: "Il ragionamento completo" },
  { href: "/magazine/competenze-ai-cultura", title: "Non è (solo) un problema di competenze", tag: "Sullo stesso tema" },
  { href: "/magazine/fare-propria-ai", title: "Le licenze si comprano. L'AI si fa propria.", tag: "Sullo stesso tema" },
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
        description="Gli strumenti AI ci sono, ma l'adozione non decolla e nessuno dice perché. Un workshop per prendere consapevolezza del proprio ruolo e fare propria l'AI."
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
              Gli strumenti ci sono, la formazione pure. Eppure l&apos;adozione dell&apos;AI non
              decolla, e in riunione nessuno dice perché. Dietro c&apos;è spesso una domanda che le
              persone si fanno da sole: quanto conto, adesso? Il workshop la porta allo scoperto,
              perché le persone possano fare propria l&apos;AI.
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
                { n: "4-5", label: "conversazioni prima" },
                { n: "2", label: "mezze giornate" },
                { n: "12-20", label: "persone" },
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
            <h2 style={{ ...H2, margin: "0 0 24px", maxWidth: 640 }}>
              Per usare l&apos;AI serve vedere dove va il proprio ruolo.
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#333", maxWidth: 680, margin: "0 0 20px" }}>
              Fare propria l&apos;AI chiede due cose. La prima è la consapevolezza: capire come il
              proprio ruolo sta cambiando e come cambierà. La seconda è mettersi in gioco: l&apos;AI
              allarga le possibilità di ciascuno, ma le scopre solo chi la prova sul proprio lavoro.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#333", maxWidth: 680, margin: "0 0 40px" }}>
              Nel workshop la consapevolezza passa dalla mappa del ruolo ieri, oggi e domani.
              La prova sul campo dalla settimana tra le due sessioni, in cui ognuno prova l&apos;AI su
              un proprio compito e annota come si è sentito.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  Icon: BadgeIcon,
                  title: "Il ruolo è un motore di identità",
                  body: "Uno strumento fa in trenta secondi quello che richiedeva tre ore. Passata la curiosità, arriva un'altra domanda: «quanto conto, adesso?». È una domanda di identità, quasi nessuno la fa ad alta voce in riunione, e pesa sulla motivazione di ogni giorno.",
                },
                {
                  Icon: BoltIcon,
                  title: "L'agenticità fa la differenza",
                  body: "Scegliere, giudicare, prendere iniziativa anche fuori dal proprio ruolo: la chiamiamo agenticità. Più compiti passano agli strumenti, più pesa questa parte del lavoro, perché le persone sentono di contare soprattutto qui. Lo spazio per esercitarla dipende soprattutto dal contesto.",
                },
                {
                  Icon: GroupIcon,
                  title: "In gruppo ci si ritrova",
                  body: "Da soli, perdere una parte del proprio ruolo resta un pensiero privato. Raccontarlo in un gruppo eterogeneo fa scoprire che altri lo stanno vivendo, e che qualcuno ha già trovato un modo nuovo di sentirsi utile. Il confronto rende più consapevoli di cosa si perde e di come ritrovarsi.",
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
                  <Icon className="w-16 h-16 mb-5" />
                  <strong style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: 16, fontWeight: 700, display: "block", marginBottom: 10 }}>
                    {title}
                  </strong>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "#555" }}>{body}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 72 }}>
              <span style={{ ...MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888" }}>
                Kevin Kelly,{" "}
                <a href={WIRED} target="_blank" rel="noopener noreferrer" style={{ color: "#888", textDecoration: "underline", textUnderlineOffset: 4 }}>
                  Wired
                </a>
                , 2014
              </span>
              <blockquote style={{ ...SERIF_ITALIC, fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.2, margin: "16px 0 0", maxWidth: 820, color: INK }}>
                «Passeremo il prossimo decennio […] in una crisi d&apos;identità permanente, chiedendoci di continuo a cosa servono gli esseri umani.»
              </blockquote>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: "#444", margin: "24px 0 0", maxWidth: 640 }}>
                Quel decennio è passato, e la domanda oggi arriva in ogni organizzazione, ruolo per ruolo. Noi partiamo da lì.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3" style={{ marginTop: 56, borderTop: `3px solid ${INK}` }}>
                {studyStats.map((s) => (
                  <div key={s.big} style={{ padding: "28px 24px 28px 0" }}>
                    <div style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "clamp(44px, 6vw, 72px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>
                      {s.big}
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: "#444", margin: "12px 0 8px", maxWidth: 240 }}>{s.txt}</p>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ ...MONO, fontSize: 11, color: "#888", textDecoration: "underline", textUnderlineOffset: 4 }}>
                      {s.src}
                    </a>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: "#888", margin: "0 0 20px", maxWidth: 640 }}>
                Dagli studi raccolti dall&apos;Osservatorio del Ministero del Lavoro sull&apos;adozione dell&apos;AI.
              </p>
              <p style={{ margin: 0, maxWidth: 760 }}>
                <span style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "clamp(20px, 2.4vw, 28px)", fontWeight: 700, lineHeight: 1.45, background: ACCENT, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "2px 8px" }}>
                  Nessuno di questi numeri racconta come le persone vivono la trasformazione. Il workshop mette al centro proprio questo.
                </span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: 48 }}>
                {relatedArticles.map((a) => (
                  <Link key={a.href} href={a.href} style={{ display: "block", padding: "20px 20px 24px", border: "1px solid #E2E2E2", color: INK, textDecoration: "none" }}>
                    <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.55 }}>{a.tag}</span>
                    <span style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", display: "flex", justifyContent: "space-between", gap: 12, fontSize: 16, fontWeight: 600, lineHeight: 1.35, marginTop: 10 }}>
                      {a.title}
                      <ArrowUpRight size={18} style={{ flexShrink: 0, opacity: 0.6 }} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── I cinque momenti — giallo ── */}
        <section style={{ padding: PAD, backgroundColor: ACCENT }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(0,0,0,0.45)", display: "block", marginBottom: 32 }}>
              Ascolto e due mezze giornate
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {moments.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.n} style={{ backgroundColor: "#fff", padding: "28px 24px", borderTop: `3px solid ${INK}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                      <Icon className="w-16 h-16" />
                      <span style={{ ...MONO, fontSize: 10, letterSpacing: "0.1em", color: "#888" }}>{m.n}</span>
                    </div>
                    <span style={{ ...MONO, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>
                      {m.session === 0 ? "Prima dell'aula" : m.session === 1 ? "Prima sessione" : "Seconda sessione"}
                    </span>
                    <strong style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: 18, fontWeight: 700, display: "block", marginBottom: 10 }}>{m.title}</strong>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: "#555" }}>{m.desc}</p>
                  </div>
                );
              })}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: INK, margin: "32px 0 0", maxWidth: 640 }}>
              <strong>Tra le due sessioni passa una settimana.</strong> Ognuno prova l&apos;AI su un proprio
              compito e annota come si è sentito, i momenti in cui ha preso un&apos;iniziativa che contava e
              quelli in cui si è fermato. È il materiale da cui riparte la seconda sessione.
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
                Prima dell&apos;aula ascoltiamo. Chi promuove il workshop ci racconta le sfide del
                progetto AI, 4-5 persone del gruppo ci raccontano come lo stanno vivendo, e tutti i
                partecipanti ricevono tre domande narrative per arrivare in aula con qualcosa di proprio.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", margin: 0 }}>
                Entro due settimane dall&apos;ultima sessione restituiamo quello che è emerso in un
                incontro dal vivo, con il gruppo e con chi ha promosso il workshop. Dopo un mese
                torniamo ad ascoltare 3-4 persone del gruppo: cosa si è mosso, cosa si è fermato,
                cosa serve adesso.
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
