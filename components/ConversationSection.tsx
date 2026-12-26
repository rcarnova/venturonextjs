"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import VenturoConversationLogo from "@/components/VenturoConversationLogo";
import { NEXT_EPISODE, REGISTRATION_URL, PAST_EPISODES } from "@/lib/venturo-conversation";

/**
 * Venturo Conversation in home, con la grafica del format (bianco, filetti
 * neri, mono maiuscolo, fucsia). E il punto in cui la home dice in pratica
 * quello che sostiene in teoria: l'engagement nasce dalle conversazioni.
 * Lumen le fa dentro le organizzazioni, Venturo Conversation in pubblico.
 */

const INK = "#000000";
const TEXT = "#333333";
const MUTED = "#666666";
const ACCENT = "#EC4899";
// Su bianco #EC4899 non passa AA per il testo piccolo: per il testo serve piu scuro.
const ACCENT_ON_LIGHT = "#BE185D";

const EPISODES = PAST_EPISODES.slice(0, 4);

/** Vero finche la prossima puntata non e finita: dopo, il blocco sparisce da solo. */
const useUpcoming = () => {
  const [upcoming, setUpcoming] = useState(true);
  useEffect(() => {
    setUpcoming(Date.now() < Date.parse(NEXT_EPISODE.endsAt));
  }, []);
  return upcoming;
};

const ConversationSection = () => {
  const upcoming = useUpcoming();
  return (
    <section id="venturo-conversation" className="bg-white" style={{ borderTop: `1px solid ${INK}` }}>
      <div className="container-wide py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Tesi */}
          <div className="lg:col-span-7">
            <VenturoConversationLogo
              wrapperClassName="mb-10"
              imgClassName="w-full max-w-[300px] h-auto"
              fallbackSize={32}
            />
            <p className="font-mono text-eyebrow mb-5" style={{ color: ACCENT_ON_LIGHT }}>
              CONVERSAZIONE = ENGAGEMENT
            </p>
            <h2
              className="font-bold"
              style={{
                color: INK,
                fontSize: "clamp(30px, 4.4vw, 52px)",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
              }}
            >
              L&apos;engagement non si comunica. Si conversa.
            </h2>
            <p className="mt-6 max-w-[620px]" style={{ color: TEXT, fontSize: 17, lineHeight: 1.65 }}>
              Le persone si coinvolgono quando qualcuno fa loro una domanda vera e ascolta
              la risposta. Dentro le organizzazioni lo facciamo con Lumen. Fuori, in
              pubblico, con Venturo Conversation: ogni due settimane una domanda forte su
              cultura ed engagement, più punti di vista, nessuna risposta già scritta.
            </p>
          </div>

          {/* Prossima puntata: nascosta quando la data e passata e NEXT_EPISODE
              non e ancora stato aggiornato, per non mostrare una data vecchia. */}
          {upcoming && (
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="font-mono text-eyebrow mb-4" style={{ color: ACCENT_ON_LIGHT }}>
              PROSSIMA CONVERSAZIONE
            </p>
            <dl style={{ borderTop: `1px solid ${INK}` }}>
              <div className="py-4" style={{ borderBottom: "1px solid #dcdcdc" }}>
                <dt className="sr-only">Tema</dt>
                <dd className="font-semibold" style={{ color: INK, fontSize: 17, lineHeight: 1.35 }}>
                  {NEXT_EPISODE.title}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4" style={{ borderBottom: "1px solid #dcdcdc" }}>
                <dt className="font-mono text-eyebrow shrink-0" style={{ color: MUTED }}>QUANDO</dt>
                <dd className="text-right" style={{ color: TEXT, fontSize: 15 }}>{NEXT_EPISODE.dateLabel}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4" style={{ borderBottom: "1px solid #dcdcdc" }}>
                <dt className="font-mono text-eyebrow shrink-0" style={{ color: MUTED }}>CON</dt>
                <dd className="text-right" style={{ color: TEXT, fontSize: 15, lineHeight: 1.45 }}>
                  <strong style={{ color: INK }}>{NEXT_EPISODE.guest.name}</strong>
                  <br />
                  {NEXT_EPISODE.guest.role}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Partecipa su Google Meet a: ${NEXT_EPISODE.title} (si apre in una nuova scheda)`}
                className="inline-flex items-center gap-2 font-mono text-eyebrow px-7 py-4 transition-opacity hover:opacity-85"
                style={{ backgroundColor: ACCENT, color: INK }}
              >
                PARTECIPA <span aria-hidden="true">&#8599;</span>
              </a>
              <Link
                href="/venturo-conversation"
                className="inline-block py-3 font-mono text-eyebrow underline underline-offset-4 hover:text-black"
                style={{ color: MUTED }}
              >
                IL FORMAT
              </Link>
            </div>
          </div>
          )}
        </div>

        {/* Le ultime puntate, una per ospite: i clip per ora sono solo della prima. */}
        <div className="mt-16 md:mt-24 pt-10" style={{ borderTop: `1px solid ${INK}` }}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h3 className="font-bold m-0" style={{ color: INK, fontSize: "clamp(20px, 2.2vw, 26px)", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
              Con chi abbiamo parlato.
            </h3>
            <Link
              href="/venturo-conversation"
              className="inline-block py-3 font-mono text-eyebrow underline underline-offset-4 hover:text-black"
              style={{ color: ACCENT_ON_LIGHT }}
            >
              TUTTE LE PUNTATE →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 md:gap-8">
            {EPISODES.map((episode) => (
              <Link
                key={episode.slug}
                href={`/venturo-conversation/${episode.slug}`}
                className="group block"
              >
                <img
                  src={episode.image.src}
                  alt=""
                  width={episode.image.width}
                  height={episode.image.height}
                  loading="lazy"
                  className="w-full h-auto border border-black transition-opacity group-hover:opacity-85"
                />
                <h4 className="font-semibold mt-4 mb-0 group-hover:underline underline-offset-4" style={{ color: INK, fontSize: 16, lineHeight: 1.35 }}>
                  {episode.guest.name}
                </h4>
                <p className="mt-1 mb-0" style={{ color: MUTED, fontSize: 14, lineHeight: 1.45 }}>
                  {episode.guest.role}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConversationSection;
