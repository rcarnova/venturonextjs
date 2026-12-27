"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Per quanto tempo aspettiamo la sezione e correggiamo gli spostamenti. */
const MAX_WAIT_MS = 4000;
/** Dopo tanto tempo con la sezione ferma al suo posto, abbiamo finito. */
const STABLE_MS = 600;

/**
 * Porta alla sezione indicata dopo il # quando si arriva da un'altra pagina.
 * Le sezioni della home si caricano dopo il primo disegno: quando Next prova a
 * scorrere, #contact spesso non esiste ancora e il visitatore resta in cima.
 * Qui aspettiamo la sezione e restiamo agganciati finché la pagina si assesta.
 * Se il visitatore scorre, tocca o usa la tastiera, ci fermiamo subito.
 */
const ScrollToHash = () => {
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    let stableSince = 0;
    const start = performance.now();
    const userEvents = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

    const stop = () => {
      cancelAnimationFrame(frame);
      userEvents.forEach((e) => window.removeEventListener(e, stop));
    };

    const follow = (now: number) => {
      const id = window.location.hash.slice(1);
      if (now - start > MAX_WAIT_MS || (!id && now - start > 500)) return stop();

      const target = id ? document.getElementById(id) : null;
      if (target) {
        const before = window.scrollY;
        target.scrollIntoView({ behavior: "instant", block: "start" });
        if (Math.abs(window.scrollY - before) > 1) stableSince = 0;
        else if (!stableSince) stableSince = now;
        else if (now - stableSince > STABLE_MS) return stop();
      }
      frame = requestAnimationFrame(follow);
    };

    userEvents.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    frame = requestAnimationFrame(follow);
    return stop;
  }, [pathname]);

  return null;
};

export default ScrollToHash;
