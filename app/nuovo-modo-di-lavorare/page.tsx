import type { Metadata } from "next";
import NuovoModoDiLavorarePage from "@/components/pages/NuovoModoDiLavorare";

const title = "Cambio di sede e nuovo modo di lavorare";
const description =
  "Accompagniamo le persone in un cambio di sede, nel lavoro ibrido e negli spazi aperti. Change management che parte da come si lavora oggi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://venturoconsulting.it/nuovo-modo-di-lavorare" },
  openGraph: {
    title,
    description,
    url: "https://venturoconsulting.it/nuovo-modo-di-lavorare",
    siteName: "Venturo",
    locale: "it_IT",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function NuovoModoDiLavorare() {
  return <NuovoModoDiLavorarePage />;
}
