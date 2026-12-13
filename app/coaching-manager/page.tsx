import type { Metadata } from "next";
import CoachingManagerPage from "@/components/pages/CoachingManager";

const title = "Coaching individuale per manager, con le palestre";
const description =
  "Coaching individuale per manager: sessioni one-to-one e palestre, il coach accanto al manager in situazioni reali. Per chi guida persone da poco.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://venturoconsulting.it/coaching-manager" },
  openGraph: {
    title,
    description,
    url: "https://venturoconsulting.it/coaching-manager",
    siteName: "Venturo",
    locale: "it_IT",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function CoachingManager() {
  return <CoachingManagerPage />;
}
