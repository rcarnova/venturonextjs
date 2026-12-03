import { ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

/**
 * "Chi siamo con l'AI": il workshop di mezza giornata sull'agenticità.
 * Porta d'ingresso commerciale, un Lumen in piccolo. Rimanda all'articolo
 * del magazine e al contatto. Il prezzo non si cita.
 */

const POINTS = [
  {
    title: "Un gruppo misto",
    text: "12-20 persone diverse per età, ruolo e sede, con almeno un dirigente che partecipa alla pari.",
  },
  {
    title: "Mezza giornata",
    text: "Racconti, una mappa condivisa e il confronto tra generazioni. Le differenze sono spesso meno nette di quanto ci si aspetta.",
  },
  {
    title: "Cosa vi resta",
    text: "Le sfide e i punti di valore con le parole delle persone, e la prima bozza del vostro manifesto di agenticità.",
  },
];

const AISection = () => {
  return (
    <section id="chi-siamo-con-l-ai" className="section-padding bg-muted/30">
      <div className="container-wide">
        <AnimatedSection>
          <div className="max-w-3xl mb-10 md:mb-14">
            <span className="text-eyebrow font-mono text-muted-foreground">Workshop · AI e identità</span>
            <h2 className="text-section text-foreground mt-4 mb-5">Chi siamo con l&apos;AI.</h2>
            <p className="text-body text-muted-foreground mb-4">
              L&apos;AI non mette in crisi le attività. Mette in crisi il ruolo come fonte di identità.
              E il problema non sono i senior: la preoccupazione attraversa tutte le età.
            </p>
            <p className="text-body text-muted-foreground m-0">
              Quando gli agenti eseguono, alle persone resta l&apos;agenticità: scegliere, giudicare,
              prendere iniziativa oltre il proprio ruolo. Il workshop fa emergere cosa le persone temono
              di perdere e dove sentono di valere, prima di decidere come cambiare.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 mb-10 md:mb-12">
          {POINTS.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 80}>
              <article className="h-full border-t-2 border-foreground pt-5">
                <h3 className="text-xl font-semibold text-foreground mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed m-0">{p.text}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-foreground text-background font-semibold text-sm px-7 py-3.5 hover:opacity-90 transition-opacity"
            >
              Parliamone <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/magazine/ai-generazioni-identita"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 hover:gap-3 transition-all"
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
