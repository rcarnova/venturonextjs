import { ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

/**
 * "Chi siamo con l'AI": il workshop in due mezze giornate sull'agenticità,
 * letta come dimensione della motivazione e dell'engagement.
 * Porta d'ingresso commerciale, un Lumen in piccolo. Sta in alto, tra la tesi
 * e le tre porte, su fondo giallo Venturo per staccare dalle sezioni scure
 * che lo circondano. Rimanda al contatto e all'articolo. Il prezzo non si cita.
 */

const POINTS = [
  {
    n: "01",
    title: "Un gruppo eterogeneo",
    text: "12-20 persone diverse per ruolo, sede ed esperienza, con almeno un dirigente che partecipa alla pari.",
  },
  {
    n: "02",
    title: "Due mezze giornate",
    text: "A una settimana di distanza. Prima racconti e una mappa condivisa, poi la lettura di dove l'iniziativa si accende e dove si spegne.",
  },
  {
    n: "03",
    title: "Cosa vi resta",
    text: "Le leve e i freni dell'agenticità con le parole delle persone, e la prima bozza dei vostri principi.",
  },
];

const AISection = () => {
  return (
    <section id="chi-siamo-con-l-ai" className="py-20 md:py-28 bg-[#E1FF04] text-[#0D0D0B]">
      <div className="container-wide">
        <AnimatedSection>
          <span className="inline-block font-mono text-[11px] tracking-[0.14em] uppercase bg-[#0D0D0B] text-[#E1FF04] px-3 py-1.5 mb-8">
            Nuovo workshop · AI e agenticità
          </span>
          <h2 className="font-semibold tracking-tight leading-[0.95] text-[44px] sm:text-6xl md:text-7xl lg:text-8xl m-0">
            Chi siamo
            <br />
            con l&apos;AI.
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-10 md:mt-14">
            <p className="lg:col-span-5 text-2xl md:text-3xl font-semibold leading-tight m-0">
              L&apos;AI c&apos;è. Le persone frenano, e nessuno dice perché.
            </p>
            <div className="lg:col-span-6 lg:col-start-7 text-lg leading-relaxed text-[#0D0D0B]/80">
              <p className="mb-4">
                Licenze attivate, corsi fatti, eppure l&apos;uso resta in superficie. Dietro c&apos;è spesso
                una domanda che nessuno fa ad alta voce: quanto conto, adesso? Finché resta non detta,
                frena l&apos;adozione e pesa sulla motivazione di ogni giorno. Le licenze si comprano; fare
                propria l&apos;AI richiede che le persone sappiano cosa resta a loro.
              </p>
              <p className="m-0">
                In due mezze giornate facciamo emergere cosa le persone temono di perdere, dove sentono di
                poter fare la differenza e di cosa hanno bisogno per prendere iniziativa ogni giorno, prima
                di decidere come cambiare.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mt-14 md:mt-20">
          {POINTS.map((p, i) => (
            <AnimatedSection key={p.n} delay={150 + i * 80}>
              <article className="h-full border-t-[3px] border-[#0D0D0B] pt-5">
                <span className="font-mono text-sm block mb-3">{p.n}</span>
                <h3 className="text-xl md:text-2xl font-semibold mb-3">{p.title}</h3>
                <p className="text-base leading-relaxed text-[#0D0D0B]/80 m-0">{p.text}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={200}>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-14 md:mt-16">
            <Link
              href="/chi-siamo-con-l-ai"
              className="inline-flex items-center gap-2 bg-[#0D0D0B] text-[#E1FF04] font-semibold text-base px-8 py-4 hover:opacity-90 transition-opacity"
            >
              Scopri il workshop <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AISection;
