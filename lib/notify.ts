import type { Origine } from "./origin";

/**
 * Dove arrivano gli avvisi del sito (guida, analisi EVP, contatti).
 * Non più info@: è un Google Group e gli avvisi inviati da Resend non arrivavano.
 */
export const NOTIFY_TO = ["rosario.carnovale@gmail.com"];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Legge l'origine mandata dal browser, tagliando i campi. */
export function leggiOrigine(v: unknown): Origine {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const s = (x: unknown, n: number) => (typeof x === "string" ? x.slice(0, n) : undefined);
  return { ingresso: s(o.ingresso, 200), referrer: s(o.referrer, 200), fonte: s(o.fonte, 60) };
}

/** Riga per l'avviso: da dove è arrivata la persona la prima volta in questa visita. */
export function origineHtml(o: Origine): string {
  const ref = o.referrer ? esc(o.referrer) : "diretto o sconosciuto";
  return `<p style="color:#555">Provenienza: <strong>${o.fonte ? esc(o.fonte) : ref}</strong>${
    o.fonte && o.referrer ? ` (${ref})` : ""
  } · pagina di ingresso: ${o.ingresso ? esc(o.ingresso) : "-"}</p>`;
}
