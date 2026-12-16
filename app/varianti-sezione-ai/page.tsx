import type { Metadata } from "next";
import Varianti from "./Varianti";

export const metadata: Metadata = {
  title: "Varianti sezione AI (anteprima)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Varianti />;
}
