import { ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

/**
 * "Chi siamo con l'AI": il workshop in due mezze giornate sull'agenticità,
 * letta come dimensione della motivazione e dell'engagement.
 * Porta d'ingresso commerciale, un Lumen in piccolo. Sta dopo i servizi, su
 * fondo giallo Venturo, in versione breve: i dettagli sono nella sua pagina.
 * Rimanda al contatto e all'articolo. Il prezzo non si cita.
 */

const AISection = () => {
  return (
    <section id="chi-siamo-con-l-ai" className="py-16 md:py-24 bg-[#E1FF04] text-[#0D0D0B]">
      <div className="container-wide">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-end">
            <div className="lg:col-span-6">
              <span className="inline-block font-mono text-[11px] tracking-[0.14em] uppercase bg-[#0D0D0B] text-[#E1FF04] px-3 py-1.5 mb-8">
                Nuovo workshop · AI e agenticità
              </span>
              <h2 className="font-semibold tracking-tight leading-[0.95] text-[44px] sm:text-6xl md:text-7xl lg:text-8xl m-0">
                Chi siamo
                <br />
                con l&apos;AI.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-2xl md:text-3xl font-semibold leading-tight mt-0 mb-5">
                L&apos;AI c&apos;è. Le persone frenano, e nessuno dice perché.
              </p>
              <p className="text-lg leading-relaxed text-[#0D0D0B]/80 mt-0 mb-8">
                In due mezze giornate, con 12-20 persone di ruoli diversi, facciamo emergere cosa
                temono di perdere, dove sentono di poter fare la differenza e di cosa hanno bisogno
                per prendere iniziativa ogni giorno.
              </p>
              <Link
                href="/chi-siamo-con-l-ai"
                className="inline-flex items-center gap-2 bg-[#0D0D0B] text-[#E1FF04] font-semibold text-base px-8 py-4 hover:opacity-90 transition-opacity"
              >
                Scopri il workshop <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AISection;
