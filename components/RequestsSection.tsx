"use client";

import { useEffect, useRef, useState } from "react";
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
 * Da lg in su: richieste grandi a sinistra, la nostra domanda nel riquadro
 * giallo a destra, che cambia al passaggio del mouse, al clic e da tastiera.
 * Sotto lg le domande sono tutte visibili, ognuna sotto la sua richiesta.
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

/** Attesa prima di cambiare domanda: chi va verso il riquadro attraversa altre righe. */
const HOVER_DELAY = 120;

/** Sosta del mouse oltre la quale contiamo la domanda come letta, non solo attraversata. */
const READ_DELAY = 1500;

const RequestsSection = () => {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const readTimer = useRef<ReturnType<typeof setTimeout>>();

  const stop = () => {
    clearTimeout(timer.current);
    clearTimeout(readTimer.current);
  };
  useEffect(() => stop, []);

  const show = (i: number) => {
    stop();
    setActive(i);
  };

  return (
    <section id="richieste" className="scroll-mt-16 py-16 md:py-24 bg-[#F5F5F5]">
      <div className="container-wide">
        <AnimatedSection>
          <h2 className="text-section text-foreground mb-4 lg:mb-14">
            Di solito ci chiamano per questo.
          </h2>
          <p className="lg:hidden text-body text-[#555] mt-0 mb-8">
            Sotto ogni richiesta, la prima cosa che vi chiediamo.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <ul className="list-none p-0 m-0 lg:relative lg:min-h-[460px] lg:flex lg:flex-col lg:pr-[46%]">
            {REQUESTS.map((r, i) => {
              const on = i === active;
              return (
                <li
                  key={r.request}
                  className="border-t border-black/15 last:border-b py-7 lg:py-0 lg:flex-1 lg:flex lg:items-center"
                >
                  <h3 className="m-0 lg:w-full">
                    <button
                      type="button"
                      aria-controls={`richiesta-${i}`}
                      onClick={() => {
                        show(i);
                        // Sotto lg la domanda è già visibile: il tocco sul titolo non apre nulla.
                        if (window.matchMedia("(min-width: 1024px)").matches) countRequest(r.slug, "aperta");
                      }}
                      onFocus={() => show(i)}
                      onMouseEnter={() => {
                        stop();
                        timer.current = setTimeout(() => setActive(i), HOVER_DELAY);
                        if (window.matchMedia("(min-width: 1024px)").matches) {
                          readTimer.current = setTimeout(() => countRequest(r.slug, "aperta"), READ_DELAY);
                        }
                      }}
                      onMouseLeave={stop}
                      className={`block w-full text-left bg-transparent border-0 p-0 cursor-default lg:cursor-pointer lg:py-5 font-bold tracking-[-0.02em] leading-[1.1] text-[28px] md:text-[34px] lg:text-[clamp(27px,2.5vw,36px)] text-foreground transition-[color,transform] duration-300 motion-reduce:transition-none ${
                        on ? "lg:translate-x-3" : "lg:text-[#767676] lg:hover:text-foreground"
                      }`}
                    >
                      {r.request}
                    </button>
                  </h3>

                  <div
                    id={`richiesta-${i}`}
                    className={`mt-5 border-l-4 border-[#E6FF3D] pl-5 lg:mt-0 lg:border-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[42%] lg:bg-[#E6FF3D] lg:p-10 xl:p-12 lg:flex lg:flex-col lg:justify-between transition-opacity duration-300 motion-reduce:transition-none ${
                      on ? "lg:opacity-100 lg:visible" : "lg:opacity-0 lg:invisible"
                    }`}
                  >
                    <p className="hidden lg:block text-eyebrow font-mono text-[#111] m-0">
                      La prima cosa che vi chiediamo
                    </p>
                    <p
                      style={SERIF_ITALIC}
                      className="m-0 text-[#111] text-[27px] md:text-[32px] lg:text-[clamp(40px,4.1vw,60px)] leading-[1.12] lg:leading-[1.05]"
                    >
                      {r.question}
                    </p>
                    <Link
                      href={r.link.href}
                      onClick={() => countRequest(r.slug, "link")}
                      className="self-start inline-flex items-center gap-2 mt-4 lg:mt-0 text-sm font-semibold text-[#111] underline underline-offset-4 hover:opacity-70 transition-opacity"
                    >
                      {r.link.label} <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="text-lg md:text-xl font-medium text-foreground mt-10 mb-0">
            Dalla vostra risposta capiamo insieme quale progetto vi serve.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default RequestsSection;
