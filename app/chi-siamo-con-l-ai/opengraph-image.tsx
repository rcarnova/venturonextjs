import { renderOg, ogContentType, ogSize } from "@/lib/og/render";

export const alt = "Chi siamo con l'AI";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Workshop · AI e identità",
    title: "Chi siamo con l'AI",
    subtitle: ["L'AI non mette in crisi le attività.", "Mette in crisi il ruolo come fonte di identità."],
  });
}
