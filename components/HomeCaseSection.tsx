import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

/**
 * La prova in home: un caso solo, raccontato come la sezione delle richieste
 * (cosa serviva, cosa è emerso, cosa è cambiato). In home il cliente resta
 * anonimo e senza foto, per scelta di Ros: niente nome e niente link diretto al
 * caso. I fatti vengono da un caso studio già pubblicato in
 * /casi-studio; "cosa è cambiato" è il racconto di Ros (dicembre 2026).
 */
const STEPS = [
  {
    label: "Cosa serviva",
    text: "Trasferire la sede. Il rischio era cambiare gli arredi e tenersi le abitudini di prima.",
  },
  {
    label: "Cosa è emerso",
    text: "Quattro valori, usciti dai workshop con tutti i dipendenti: leggerezza, comunicazione, innovazione, squadra.",
  },
  {
    label: "Cosa è cambiato",
    text: "Ognuno sapeva perché quello spazio era fatto così. E ogni cosa, lì dentro, ricordava i valori scelti insieme.",
  },
];

const HomeCaseSection = () => {
  return (
    <section id="un-caso" className="scroll-mt-16 py-16 md:py-24 bg-white">
      <div className="container-wide">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-eyebrow font-mono text-muted-foreground m-0">
                Un caso · Azienda di beni di consumo · 12 mesi
              </p>
              <h2 className="text-section text-foreground mt-4 mb-0">
                Un cambio di sede, diventato un progetto di cultura.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <dl className="m-0">
                {STEPS.map((s) => (
                  <div key={s.label} className="border-t border-black/15 py-6 md:py-7">
                    <dt className="text-eyebrow font-mono text-muted-foreground mb-3">{s.label}</dt>
                    <dd className="m-0 text-xl md:text-2xl font-medium leading-snug text-foreground">{s.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-black/15 pt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/casi-studio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  I nostri casi studio <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <span className="text-sm text-muted-foreground">In collaborazione con Smartworking srl</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default HomeCaseSection;
