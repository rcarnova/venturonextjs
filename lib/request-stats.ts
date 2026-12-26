import { pageview } from "@vercel/analytics";

/**
 * Conta quali richieste della home ("Di solito ci chiamano per questo")
 * interessano di più. Gli eventi personalizzati di Vercel richiedono il piano
 * Pro, quindi ogni gesto è registrato come visita a un indirizzo che non esiste
 * come pagina:
 *   /richieste/<slug>/aperta  domanda aperta con un clic o una sosta del mouse
 *   /richieste/<slug>/link    clic sul link sotto la domanda
 * Si leggono in Vercel, Analytics, Pages. Niente cookie, nessun dato personale.
 * Queste righe non sono visite vere: vanno tolte dal totale delle pagine viste.
 */
export type RequestAction = "aperta" | "link";

const counted = new Set<string>();

/** Conta ogni gesto una volta sola per caricamento del sito. */
export function countRequest(slug: string, action: RequestAction) {
  const path = `/richieste/${slug}/${action}`;
  if (counted.has(path)) return;
  counted.add(path);
  pageview({ route: `/richieste/[richiesta]/${action}`, path });
}
