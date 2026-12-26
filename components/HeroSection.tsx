"use client";

import Link from "next/link";

const ACCENT = "#E6FF3D";
const INK = "#111111";
const LINE: React.CSSProperties = {
  display: "block",
  fontSize: "clamp(44px, 7.6vw, 112px)",
};

/**
 * Hero della home. Il titolo e la tesi (engagement e identita); il testo sotto fa
 * da ponte verso le richieste con cui i clienti arrivano, poco piu in basso.
 */
const HeroSection = () => {
  return (
    <section
      /* A tutta altezza solo da tablet in su: su telefono lasciava un vuoto che
         spingeva il pulsante Parliamone in fondo allo schermo. */
      className="md:min-h-screen"
      style={{
        backgroundColor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        paddingTop: 88,
        paddingBottom: 48,
      }}
    >
      {/* Stessa griglia del menu (container-wide): titolo e pulsanti allineati al logo. */}
      <div className="container-wide w-full flex flex-col md:flex-1">
      <h1
        className="md:flex-1 pt-16 md:pt-0"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          margin: 0,
          lineHeight: 1.06,
          rowGap: "0.08em",
          letterSpacing: "-0.03em",
          fontWeight: 700,
          color: INK,
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        <span style={LINE}>Non c&apos;è engagement</span>
        {/* A destra solo da tablet in su: su telefono il rientro sembrava un errore */}
        <span className="block md:text-right">
          <span style={{ fontSize: LINE.fontSize }}>senza </span>
          <span
            style={{
              fontSize: LINE.fontSize,
              backgroundColor: ACCENT,
              color: INK,
              padding: "0.02em 0.12em",
              display: "inline-block",
              lineHeight: 1.05,
            }}
          >
            identità.
          </span>
        </span>
      </h1>

      <footer
        style={{
          marginTop: "clamp(32px, 5vh, 64px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div style={{ maxWidth: 600 }}>
          {/* La promessa: cosa facciamo per il cliente, in una riga. */}
          <p
            style={{
              margin: "0 0 16px",
              fontSize: "clamp(22px, 2.1vw, 30px)",
              lineHeight: 1.25,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: INK,
              textWrap: "balance",
            }}
          >
            Prepariamo le aziende al cambiamento, partendo dalla cultura che hanno già.
          </p>
          <p style={{ margin: 0, maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: "#3a3a3a" }}>
            Un corso, un libro, un piano di comunicazione funzionano se partono da come
            si vive davvero in azienda. Noi ascoltiamo le persone, facciamo emergere
            quella cultura e le diamo forma.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: INK,
              color: "#fff",
              padding: "14px 28px",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              letterSpacing: "0.02em",
              textDecoration: "none",
            }}
          >
            Parliamone <span style={{ fontSize: 16 }}>→</span>
          </a>
          <Link
            href="/lumen"
            className="inline-block py-3"
            style={{
              color: INK,
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              textDecoration: "underline",
              textUnderlineOffset: 5,
            }}
          >
            Scopri Lumen
          </Link>
        </div>
      </footer>
      </div>
    </section>
  );
};

export default HeroSection;
