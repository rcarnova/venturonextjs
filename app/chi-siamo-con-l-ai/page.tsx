import type { Metadata } from "next";
import ChiSiamoConAIPage from "@/components/pages/ChiSiamoConAI";

export const metadata: Metadata = {
  title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
  description:
    "Due mezze giornate con un gruppo eterogeneo: l'agenticità come leva di motivazione ed engagement, e cosa le persone temono di perdere quando l'AI cambia il lavoro.",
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
      "L'AI non mette in crisi le attività. Mette in crisi il ruolo come fonte di identità. Due mezze giornate per farlo emergere, prima di decidere come cambiare.",
    url: "https://venturoconsulting.it/chi-siamo-con-l-ai",
    siteName: "Venturo",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi siamo con l'AI — Workshop su AI, ruolo e identità",
    description:
      "L'AI non mette in crisi le attività. Mette in crisi il ruolo come fonte di identità. Due mezze giornate per farlo emergere.",
  },
};

export default function ChiSiamoConAI() {
  return <ChiSiamoConAIPage />;
}
