"use client";

import { useState } from "react";

/**
 * Anteprima di un video YouTube che carica l'iframe solo al clic.
 *
 * Un embed YouTube normale installa cookie di profilazione Google al
 * caricamento della pagina, senza che nessuno prema play: contraddirebbe la
 * nostra privacy policy, che dichiara solo cookie tecnici. Qui finche non si
 * clicca non parte nessuna richiesta verso Google, e l'anteprima e servita
 * dal nostro dominio. Chi clicca compie una scelta esplicita.
 *
 * Si usa youtube-nocookie.com, che non traccia la visione ai fini pubblicitari.
 */
type Props = {
  videoId: string;
  poster: { src: string; width: number; height: number };
  /** Titolo del video: etichetta del pulsante e title dell'iframe */
  label: string;
  /** Rapporto larghezza/altezza: 16/9 per la puntata intera, 1 per i clip quadrati */
  aspect?: number;
  /** Lato del pulsante play in px: piu piccolo nei clip in griglia */
  playSize?: number;
  /**
   * Intensita della velatura sulla copertina. "light" per le copertine dei
   * clip, che hanno gia un'area vuota al centro per il play: con la velatura
   * piena i colori del format (fucsia, giallo) si spengono.
   */
  veil?: "normal" | "light";
};

const ACCENT = "#EC4899";
const INK = "#000000";

const VideoFacade = ({
  videoId,
  poster,
  label,
  aspect = 16 / 9,
  playSize = 72,
  veil = "normal",
}: Props) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="relative w-full border border-black"
      style={{ paddingTop: `${100 / aspect}%` }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={label}
          className="absolute inset-0 w-full h-full"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Guarda il video: ${label}`}
          className="group absolute inset-0 w-full h-full cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster.src}
            alt={`Venturo Conversation: ${label}`}
            width={poster.width}
            height={poster.height}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Velatura: senza, il play cade sul testo della copertina e sembra
              un elemento capitato li per sbaglio invece di un comando. */}
          <span
            className={`absolute inset-0 transition-colors duration-200 ${
              veil === "light" ? "bg-black/[0.06] group-hover:bg-transparent" : "bg-black/30 group-hover:bg-black/20"
            }`}
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span
              className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
              style={{ width: playSize, height: playSize, backgroundColor: ACCENT }}
            >
              <svg
                width={playSize * 0.3}
                height={playSize * 0.36}
                viewBox="0 0 22 26"
                aria-hidden="true"
              >
                <path d="M0 0 L22 13 L0 26 Z" fill={INK} />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

export default VideoFacade;
