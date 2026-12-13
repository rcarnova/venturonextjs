import { renderOg, ogContentType, ogSize } from "@/lib/og/render";

export const alt = "Coaching individuale per manager";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Percorso per manager · Coaching individuale",
    title: "Il ruolo si impara dove si gioca.",
    subtitle: ["Coaching individuale per chi guida persone.", "Con le palestre: il coach accanto al manager in situazioni reali."],
  });
}
