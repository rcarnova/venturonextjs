import { pageview } from "@vercel/analytics";

/**
 * Conta quali richieste della home ("Di solito ci chiamano per questo")
 * interessano di più. Gli eventi personalizzati di Vercel richiedono il piano
 * Pro, quindi ogni clic è registrato come visita a un indirizzo che non esiste
 * come pagina: /richieste/<slug>/link
 * Si leggono in Vercel, Analytics, Pages. Niente cookie, nessun dato personale.
 * Queste righe non sono visite vere: vanno tolte dal totale delle pagine viste.
 */
const counted = new Set<string>();

/** Conta ogni richiesta una volta sola per caricamento del sito. */
export function countRequest(slug: string) {
  if (counted.has(slug)) return;
  counted.add(slug);
  pageview({ route: "/richieste/[richiesta]/link", path: `/richieste/${slug}/link` });
}
