import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

/**
 * "Di solito ci chiamano per questo": le richieste con cui i clienti arrivano
 * davvero, con le loro parole, e la prima domanda che facciamo. Sta subito dopo
 * i loghi perché chi cerca un corso, un libro o un aiuto sul cambio di sede si
 * riconosca prima di incontrare la tesi sull'engagement.
 */
const REQUESTS = [
  {
    request: "Un corso per i manager.",
    question: "Vi chiediamo cosa dovrebbe cambiare nei team il giorno dopo.",
    link: { href: "/leadership", label: "Leadership e manager" },
  },
  {
    request: "Un libro sull'azienda.",
    question: "Vi chiediamo chi lo aprirà tra un anno, e per farci cosa.",
    link: { href: "#dopo-lascolto", label: "Cosa realizziamo" },
  },
  {
    request: "Una nuova sede.",
    question: "Vi chiediamo quali abitudini porterete con voi nel trasloco.",
    link: { href: "/casi-studio/amc-italia", label: "Il caso AMC Italia" },
  },
  {
    request: "Un piano di comunicazione interna.",
    question: "Vi chiediamo cosa vedono succedere le persone ogni giorno.",
    link: { href: "/comunicazione-interna", label: "Comunicazione interna" },
  },
];

const RequestsSection = () => {
  return (
    <section id="richieste" className="py-16 md:py-24 bg-[#F5F5F5]">
      <div className="container-wide">
        <AnimatedSection>
          <h2 className="text-section text-foreground mb-10 md:mb-14">
            Di solito ci chiamano per questo.
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <ul className="list-none p-0 m-0 border-b border-black/15">
            {REQUESTS.map((r) => (
              <li
                key={r.request}
                className="border-t border-black/15 py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 md:items-baseline"
              >
                <h3 className="md:col-span-5 text-xl md:text-2xl font-semibold text-foreground m-0">
                  {r.request}
                </h3>
                <p className="md:col-span-4 text-body text-[#555] m-0">{r.question}</p>
                <Link
                  href={r.link.href}
                  className="md:col-span-3 md:justify-self-end inline-flex items-center gap-2 mt-2 md:mt-0 text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  {r.link.label} <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="text-lg md:text-xl font-medium text-foreground mt-10 mb-0">
            A volte il progetto resta quello. A volte, parlandone, cambia.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default RequestsSection;
