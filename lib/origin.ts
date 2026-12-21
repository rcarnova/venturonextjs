/**
 * Provenienza della visita, salvata alla prima pagina vista (SourceTracker)
 * e mandata con i moduli, così negli avvisi sappiamo da dove arriva un contatto.
 * fonte = ?da= oppure ?utm_source= del link d'ingresso.
 */
const KEY = "venturo_origine";

export type Origine = { ingresso?: string; referrer?: string; fonte?: string };

export function salvaOrigine() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const p = new URLSearchParams(window.location.search);
    let referrer = "";
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== window.location.hostname) referrer = r.hostname;
    } catch {}
    const o: Origine = {
      ingresso: window.location.pathname + window.location.search,
      referrer,
      fonte: p.get("da") || p.get("utm_source") || "",
    };
    sessionStorage.setItem(KEY, JSON.stringify(o));
  } catch {}
}

export function leggiOrigineBrowser(): Origine {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
