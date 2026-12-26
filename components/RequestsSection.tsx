"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { countRequest } from "@/lib/request-stats";

/**
 * "Di solito ci chiamano per questo": le richieste con cui i clienti arrivano
 * davvero, con le loro parole, e la prima domanda che facciamo. Sta subito dopo
 * i loghi perché chi cerca un corso, un libro o un aiuto sul cambio di sede si
 * riconosca prima di incontrare la tesi sull'engagement.
 *
 * In risalto c'è la domanda: grande e sempre visibile. La richiesta è
 * l'etichetta che la introduce. Tutta la riga è un link.
 */
const REQUESTS = [
  {
    slug: "corso-manager",
    request: "Un corso per i manager.",
    question: "Cosa dovrebbe cambiare nei team il giorno dopo?",
    link: { href: "/leadership", label: "Leadership e manager" },
  },
  {
    slug: "formazione-ai",
    request: "Una formazione sull'AI.",
    question: "Cosa temono di perdere le persone?",
    link: { href: "/chi-siamo-con-l-ai", label: "Chi siamo con l'AI" },
  },
  {
    slug: "libro",
    request: "Un libro sull'azienda.",
    question: "Chi lo aprirà tra un anno, e per farci cosa?",
    link: { href: "#dopo-lascolto", label: "Cosa realizziamo" },
  },
  {
    slug: "cambio-sede",
    request: "Un cambio di sede.",
    question: "Quali abitudini porterete con voi nella nuova sede?",
    link: { href: "/nuovo-modo-di-lavorare", label: "Nuovo modo di lavorare" },
  },
  {
    slug: "comunicazione-interna",
    request: "Un piano di comunicazione interna.",
    question: "Cosa vedono succedere le persone ogni giorno?",
    link: { href: "/comunicazione-interna", label: "Comunicazione interna" },
  },
  {
    slug: "marca",
    request: "Un nuovo racconto della marca.",
    question: "Chi ci lavora si riconoscerebbe?",
    link: { href: "/casi-studio/eupromotions", label: "Un caso vero" },
  },
  {
    slug: "candidati",
    request: "Più candidati, e quelli giusti.",
    question: "Cosa racconta a un amico chi lavora già da voi?",
    link: { href: "/employer-branding", label: "Employer branding" },
  },
];

const SERIF_ITALIC: React.CSSProperties = {
  fontFamily: "'Instrument Serif', Georgia, serif",
  fontStyle: "italic",
  fontWeight: 400,
};

const RequestsSection = () => {
  return (
    <section id="richieste" className="scroll-mt-16 py-16 md:py-24 bg-[#E6FF3D] text-[#111]">
      <div className="container-wide">
        <AnimatedSection>
          <h2 className="text-section mb-10 lg:mb-14">
            Di solito ci chiamano per questo.
            <br />
            Noi partiamo da una domanda.
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <ul className="list-none p-0 m-0 border-b border-[#111]">
            {REQUESTS.map((r) => (
              <li key={r.slug} className="border-t border-[#111]">
                <Link
                  href={r.link.href}
                  onClick={() => countRequest(r.slug)}
                  className="group grid grid-cols-[1fr_auto] lg:grid-cols-[250px_1fr_auto] items-center gap-x-6 gap-y-2 -mx-4 px-4 lg:mx-0 lg:px-0 py-6 lg:py-5 text-[#111] no-underline transition-[background-color,color,padding] duration-300 motion-reduce:transition-none lg:hover:px-6 lg:focus-visible:px-6 hover:bg-[#111] hover:text-[#E6FF3D] focus-visible:bg-[#111] focus-visible:text-[#E6FF3D] focus-visible:outline-none"
                >
                  <h3 className="m-0 col-span-2 lg:col-span-1 text-base font-semibold leading-snug">{r.request}</h3>
                  <p
                    style={SERIF_ITALIC}
                    className="m-0 text-[32px] md:text-[40px] lg:text-[clamp(34px,3.1vw,45px)] leading-[1.08] [text-wrap:balance]"
                  >
                    {r.question}
                  </p>
                  <ArrowRight
                    className="w-6 h-6 lg:w-7 lg:h-7 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Vai a: {r.link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="text-lg md:text-xl font-medium mt-10 mb-0">
            Dalla vostra risposta capiamo insieme quale progetto vi serve.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default RequestsSection;
