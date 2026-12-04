import Link from "next/link";

const clients = [
  { name: "Ricehouse", logo: "/logos/carousel/ricehouse.webp", ratio: 1.83, boost: 1, href: "/en/case-studies/ricehouse" },
  { name: "Lely", logo: "/logos/carousel/lely.webp", ratio: 1.64, boost: 0.85, href: "/en/case-studies/lely" },
  { name: "Randstad", logo: "/logos/carousel/randstad.webp", ratio: 6.51, boost: 1, href: "/en/case-studies" },
  { name: "CVE", logo: "/logos/carousel/cve.webp", ratio: 3.85, boost: 0.85, href: "/en/case-studies/cve" },
  { name: "Findomestic", logo: "/logos/carousel/findomestic.webp", ratio: 3.93, boost: 1, href: "/en/case-studies/findomestic" },
  { name: "Sambonet", logo: "/logos/carousel/sambonet.webp", ratio: 4.95, boost: 0.92, href: "/en/case-studies" },
  { name: "Ufficio Pio", logo: "/logos/carousel/ufficio-pio.webp", ratio: 3.03, boost: 1.1, href: "/en/case-studies/ufficio-pio" },
  { name: "Eu.promotions", logo: "/logos/carousel/eupromotions.webp", ratio: 3.21, boost: 1.15, href: "/en/case-studies/eupromotions" },
  { name: "Comune di Vercelli", logo: "/logos/carousel/comune-vercelli.webp", ratio: 3.61, boost: 1.1, href: "/en/case-studies/comune-di-vercelli-gender-violence" },
];

// Uniform optical weight: every logo file is trimmed to its ink (no padding)
// and sized so that all logos cover roughly the same area, instead of the
// same height. Wide wordmarks get shorter, compact marks get taller.
// `boost` is a small manual correction for very light or very dense marks.
const LOGO_AREA = 3200; // px² at desktop size
const MAX_HEIGHT = 46;
const logoSize = (ratio: number, boost: number) => {
  const h = Math.min(MAX_HEIGHT, Math.sqrt(LOGO_AREA / ratio)) * boost;
  return { h: Math.round(h), w: Math.round(h * ratio) };
};

// Duplicate the array 3 times for seamless infinite scroll
const duplicatedClients = [...clients, ...clients, ...clients];

const ClientsSectionEN = () => {
  return (
    <section className="py-12 bg-[#000000] overflow-hidden [--logo-unit:0.8px] md:[--logo-unit:1px]">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="text-center text-section text-white opacity-90 mb-10">
          Companies we've worked with
        </h2>
      </div>

      <div className="relative">
        {/* Left gradient fade */}
        <div 
          className="absolute left-0 top-0 bottom-0 w-6 md:w-[120px] z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #000000 0%, transparent 100%)' }}
        />
        
        {/* Right gradient fade */}
        <div 
          className="absolute right-0 top-0 bottom-0 w-6 md:w-[120px] z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #000000 0%, transparent 100%)' }}
        />

        {/* Scrolling container */}
        <div className="flex items-center animate-scroll hover:[animation-play-state:paused]">
          {duplicatedClients.map((client, index) => (
            <Link
              href={client.href}
              key={`${client.name}-${index}`}
              aria-label={`Open ${client.name} case study`}
              className="flex-shrink-0 w-[180px] h-[80px] md:w-[220px] md:h-[100px] mx-3 md:mx-4 px-4 md:px-6 flex items-center justify-center"
            >
              <img
                src={client.logo}
                alt={`${client.name} logo - Venturo client`}
                style={{
                  height: `calc(var(--logo-unit) * ${logoSize(client.ratio, client.boost).h})`,
                  width: "auto",
                }}
                className="max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                width={logoSize(client.ratio, client.boost).w}
                height={logoSize(client.ratio, client.boost).h}
                loading="lazy"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSectionEN;
