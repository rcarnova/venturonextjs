import AnimatedSection from "@/components/AnimatedSection";

/**
 * Perché un progetto cambia, parlandone: segue "Di solito ci chiamano per
 * questo" e porta dalla richiesta alla cultura che l'organizzazione non vede.
 * Il blocco "Il sintomo" (la survey di engagement) è stato tolto a dicembre
 * 2026: parlava solo a chi ha già una survey.
 */

/** Gli stessi tre livelli della pagina Lumen (Schein), con le stesse parole. */
const levels = [
  {
    title: "Ciò che si vede",
    desc: "Spazi, rituali, riunioni, cosa si celebra. Lo nota chiunque, anche da fuori.",
  },
  {
    title: "Ciò che si dice",
    desc: "Valori, priorità, promesse fatte a persone e clienti. È il livello che le survey misurano.",
  },
  {
    title: "Ciò che si dà per scontato",
    desc: "Le regole non scritte che nessuno ha deciso ma tutti seguono. Quasi nessuno le vede. Qui nasce il distacco.",
  },
];

const WhyVenturoSection = () => {
  return (
      <section className="py-16 md:py-24 bg-[#111]">
        <div className="container-wide px-6 md:px-8">
          <AnimatedSection>
            <p className="font-mono text-eyebrow text-[#E6FF3D] mb-4">Perché cambia</p>
            <h2 className="text-section font-bold text-white mb-6 md:max-w-[80%]">
              Le organizzazioni non possono crescere su ciò che non vedono di sé stesse.
            </h2>
            <p className="text-body text-[rgba(255,255,255,0.65)] mb-12 md:max-w-[62%]">
              La cultura è come l&apos;acqua per chi ci nuota dentro: invisibile proprio
              perché onnipresente. Le persone ne seguono le regole ogni giorno, ma
              faticano a nominarle. In queste regole si decide l&apos;engagement, soprattutto nel
              rapporto con chi gestisce le persone ogni giorno. Il capo diretto conta più
              di qualsiasi canale.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(255,255,255,0.08)]">
              {levels.map((l, i) => (
                <div
                  key={l.title}
                  className={`bg-[#111] p-6 border-t-2 ${i === 2 ? "border-t-[#E6FF3D]" : "border-t-[rgba(255,255,255,0.25)]"}`}
                >
                  <span className="font-bold text-xl text-white block mb-2">{l.title}</span>
                  <p className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed">{l.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-body text-white mt-10 md:max-w-[62%]">
              Il distacco nasce nello scarto tra ciò che l&apos;organizzazione promette e ciò
              che le persone vivono.
            </p>
            <p className="text-xl md:text-2xl font-semibold text-white mt-12 mb-0">
              L&apos;identità non è un tema soft. È l&apos;unica strategia che regge.
            </p>
          </AnimatedSection>
        </div>
      </section>
  );
};

export default WhyVenturoSection;
