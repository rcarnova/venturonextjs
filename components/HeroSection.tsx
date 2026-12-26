import Link from "next/link";

const ACCENT = "#E6FF3D";
const INK = "#111111";
/* Grigio che passa AA su bianco anche a dimensioni piccole. */
const SOFT = "#6B6B6B";

/**
 * Hero della home: un testo unico, tutto nello stesso corpo. In nero la
 * promessa, in grigio il modo di lavorare.
 */
const HeroSection = () => {
  return (
    <section
      /* A tutta altezza solo da tablet in su: su telefono lasciava un vuoto che
         spingeva il pulsante Parliamone in fondo allo schermo. */
      className="md:min-h-screen flex flex-col bg-white pt-[88px] pb-12"
    >
      {/* Stessa griglia del menu (container-wide): testo e pulsanti allineati al logo. */}
      <div className="container-wide w-full flex flex-col md:flex-1">
        <div
          className="md:flex-1 pt-10 md:pt-8 flex flex-col justify-center"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          <div
            className="text-[34px] md:text-[clamp(42px,5vw,80px)] font-semibold leading-[1.16] md:leading-[1.12] tracking-[-0.025em]"
            style={{ color: INK }}
          >
            <h1 className="inline m-0" style={{ font: "inherit", letterSpacing: "inherit" }}>
              Prepariamo le aziende al cambiamento, partendo dalla{" "}
              <span style={{ backgroundColor: ACCENT, padding: "0 0.1em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
                cultura che hanno già.
              </span>
            </h1>{" "}
            <p className="inline m-0" style={{ color: SOFT }}>
              Ascoltiamo le persone, facciamo emergere quella cultura e le diamo forma.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-12 flex flex-wrap items-center gap-6">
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
      </div>
    </section>
  );
};

export default HeroSection;
