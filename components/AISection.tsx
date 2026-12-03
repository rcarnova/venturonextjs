import { ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

/**
 * "Chi siamo con l'AI": il workshop di mezza giornata sull'agenticità.
 * Porta d'ingresso commerciale, un Lumen in piccolo. Sta in alto, tra la tesi
 * e le tre porte, su fondo giallo Venturo per staccare dalle sezioni scure
 * che lo circondano. Rimanda al contatto e all'articolo. Il prezzo non si cita.
 */

const POINTS = [
  {
    n: "01",
    title: "Un gruppo misto",
    text: "12-20 persone diverse per età, ruolo e sede, con almeno un dirigente che partecipa alla pari.",
  },
  {
    n: "02",
    title: "Mezza giornata",
    text: "Racconti, una mappa condivisa e il confronto tra generazioni. Le differenze sono spesso meno nette di quanto ci si aspetta.",
  },
  {
    n: "03",
    title: "Cosa vi resta",
    text: "Le sfide e i punti di valore con le parole delle persone, e la prima bozza del vostro manifesto di agenticità.",
  },
];

const AISection = () => {
  return (
    <section id="chi-siamo-con-l-ai" className="py-20 md:py-28 bg-[#E1FF04] text-[#0D0D0B]">
      <div className="container-wide">
        <AnimatedSection>
          <span className="inline-block font-mono text-[11px] tracking-[0.14em] uppercase bg-[#0D0D0B] text-[#E1FF04] px-3 py-1.5 mb-8">
            Nuovo workshop · AI e identità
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
              L&apos;AI non mette in crisi le attività. Mette in crisi il ruolo come fonte di identità.
            </p>
            <div className="lg:col-span-6 lg:col-start-7 text-lg leading-relaxed text-[#0D0D0B]/80">
              <p className="mb-4">
                E il problema non sono i senior: la preoccupazione attraversa tutte le età.
              </p>
              <p className="m-0">
                Quando gli agenti eseguono, alle persone resta l&apos;agenticità: scegliere, giudicare,
                prendere iniziativa oltre il proprio ruolo. In mezza giornata facciamo emergere cosa le
                persone temono di perdere e dove sentono di valere, prima di decidere come cambiare.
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
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0D0D0B] text-[#E1FF04] font-semibold text-base px-8 py-4 hover:opacity-90 transition-opacity"
            >
              Parliamone <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/chi-siamo-con-l-ai"
              className="inline-flex items-center gap-2 text-base font-semibold underline underline-offset-4 decoration-2 hover:gap-3 transition-all"
            >
              Il workshop <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/magazine/ai-generazioni-identita"
              className="inline-flex items-center gap-2 text-base font-semibold underline underline-offset-4 decoration-2 hover:gap-3 transition-all"
            >
              Leggi l&apos;articolo <span aria-hidden="true">→</span>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AISection;
