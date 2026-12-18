import type { Metadata } from "next";
import ChiSiamoConAIPage from "@/components/pages/ChiSiamoConAI";

export const metadata: Metadata = {
  title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
  description:
    "Gli strumenti AI ci sono, ma l'adozione non decolla e nessuno dice perché. Un workshop per prendere consapevolezza del proprio ruolo e fare propria l'AI.",
  alternates: {
    canonical: "https://venturoconsulting.it/chi-siamo-con-l-ai",
  },
  keywords: [
    "workshop intelligenza artificiale aziende",
    "AI e identità professionale",
    "agenticità",
    "adozione dell'AI e agenticità",
    "change management AI",
    "cultura organizzativa AI",
  ],
  openGraph: {
    title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
    description:
      "Gli strumenti AI ci sono, ma l'adozione non decolla e nessuno dice perché. Un workshop per prendere consapevolezza del proprio ruolo e fare propria l'AI.",
    url: "https://venturoconsulting.it/chi-siamo-con-l-ai",
    siteName: "Venturo",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
    description:
      "Gli strumenti AI ci sono, ma l'adozione non decolla e nessuno dice perché. Un workshop per prendere consapevolezza del proprio ruolo e fare propria l'AI.",
  },
};

export default function ChiSiamoConAI() {
  return <ChiSiamoConAIPage />;
}
