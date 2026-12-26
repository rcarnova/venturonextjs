import type { Metadata } from "next";
import IndexPage from "@/components/pages/Index";
import JsonLd from "@/components/JsonLd";
import { organizationLd, websiteLd, personLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Venturo — Cultura organizzativa ed engagement delle persone",
  description:
    "Prepariamo le aziende al cambiamento, partendo dalla cultura che hanno già. Ascoltiamo le persone, la facciamo emergere con Lumen e le diamo forma.",
  alternates: {
    canonical: "https://venturoconsulting.it/",
    languages: {
      it: "https://venturoconsulting.it/",
      en: "https://venturoconsulting.it/en",
      "x-default": "https://venturoconsulting.it/",
    },
  },
  openGraph: {
    title: "Venturo — Cultura organizzativa ed engagement delle persone",
    description:
      "Prepariamo le aziende al cambiamento, partendo dalla cultura che hanno già. Ascoltiamo le persone, la facciamo emergere con Lumen e le diamo forma.",
    url: "https://venturoconsulting.it/",
    siteName: "Venturo",
    locale: "it_IT",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "https://venturoconsulting.it/og-venturo.png",
        width: 1200,
        height: 630,
        alt: "Venturo — Cultura organizzativa ed engagement delle persone",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Venturo — Cultura organizzativa ed engagement delle persone",
    description:
      "Prepariamo le aziende al cambiamento, partendo dalla cultura che hanno già. Ascoltiamo le persone, la facciamo emergere con Lumen e le diamo forma.",
    images: ["https://venturoconsulting.it/og-venturo.png"],
  },
};

export default function Home() {
  return (
    <>
      {/* Chi è Venturo, per Google: nome, logo, persone, profili. Serve anche a
          distinguerci dalle altre aziende che si chiamano Venturo. */}
      <JsonLd data={[organizationLd, websiteLd, personLd("rosario"), personLd("massimo"), personLd("arianna")]} />
      <IndexPage />
    </>
  );
}
