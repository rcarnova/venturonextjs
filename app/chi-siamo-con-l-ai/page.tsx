import type { Metadata } from "next";
import ChiSiamoConAIPage from "@/components/pages/ChiSiamoConAI";

export const metadata: Metadata = {
  title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
  description:
    "Ascolto e due mezze giornate con un gruppo eterogeneo: cosa le persone temono di perdere con l'AI e dove sentono di poter prendere iniziativa.",
  alternates: {
    canonical: "https://venturoconsulting.it/chi-siamo-con-l-ai",
  },
  keywords: [
    "workshop intelligenza artificiale aziende",
    "AI e identità professionale",
    "agenticità",
    "agenticità ed engagement",
    "change management AI",
    "cultura organizzativa AI",
  ],
  openGraph: {
    title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
    description:
      "Con l'AI cambia il modo in cui le persone si sentono utili. Ascoltiamo il gruppo, poi due mezze giornate per farlo emergere prima di decidere come cambiare.",
    url: "https://venturoconsulting.it/chi-siamo-con-l-ai",
    siteName: "Venturo",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
    description:
      "Con l'AI cambia il modo in cui le persone si sentono utili. Ascolto e due mezze giornate per farlo emergere.",
  },
};

export default function ChiSiamoConAI() {
  return <ChiSiamoConAIPage />;
}
