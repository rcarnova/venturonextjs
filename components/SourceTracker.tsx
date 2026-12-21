"use client";

import { useEffect } from "react";
import { salvaOrigine } from "@/lib/origin";

/** Salva da dove arriva la visita (vedi lib/origin.ts). Non disegna nulla. */
export default function SourceTracker() {
  useEffect(() => {
    salvaOrigine();
  }, []);
  return null;
}
