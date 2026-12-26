import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

/**
 * La prova in home: un caso solo, raccontato come la sezione delle richieste
 * (cosa serviva, cosa è emerso, cosa è rimasto). I fatti vengono tutti dal caso
 * studio /casi-studio/amc-italia: se cambia quello, va aggiornato anche questo.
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
    label: "Cosa è rimasto",
    text: "Un ufficio progettato con le persone. Ogni scelta di spazio, strumento e processo è passata da quei quattro valori.",
  },
];

const HomeCaseSection = () => {
  return (
    <section id="un-caso" className="scroll-mt-16 py-16 md:py-24 bg-white">
      <div className="container-wide">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 lg:items-stretch">
            <div className="lg:col-span-5">
              <img
                src="/images/cases/amc-italia/ufficio-5.jpg"
                alt="Persone al lavoro intorno a un tavolo nella nuova sede di AMC Italia"
                width={773}
                height={1030}
                loading="lazy"
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:max-h-[680px]"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-eyebrow font-mono text-muted-foreground m-0">
                Un caso · AMC Italia · 12 mesi
              </p>
              <h2 className="text-section text-foreground mt-4 mb-8 md:mb-10">
                Una nuova sede, diventata un progetto di cultura.
              </h2>
              <dl className="m-0">
                {STEPS.map((s) => (
                  <div
                    key={s.label}
                    className="border-t border-black/15 py-5 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-6"
                  >
                    <dt className="font-semibold text-foreground">{s.label}</dt>
                    <dd className="m-0 text-body text-[#555]">{s.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-black/15 pt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/casi-studio/amc-italia"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  Leggi il caso <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
