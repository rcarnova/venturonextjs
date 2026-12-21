import { NextRequest, NextResponse } from "next/server";
import { NOTIFY_TO, leggiOrigine, origineHtml } from "@/lib/notify";

/**
 * Modulo contatti del sito (home e /en). Prima chiamava una funzione Supabase
 * "send-contact-email" che non esiste più: i messaggi non arrivavano.
 * Ora l'avviso parte da qui con Resend, con la provenienza della visita.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const en = body.lang === "en";
  const fail = (it: string, enMsg: string, status = 400) =>
    NextResponse.json({ success: false, error: en ? enMsg : it }, { status });

  if (body.website) return NextResponse.json({ success: true }); // trappola per bot
  const name = String(body.name ?? "").trim().slice(0, 100);
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 120);
  const message = String(body.message ?? "").trim().slice(0, 5000);

  if (!name || !message) return fail("Servono nome e messaggio.", "Name and message are required.");
  if (!EMAIL_RE.test(email)) return fail("Serve un indirizzo email valido.", "A valid email address is required.");

  const key = process.env.RESEND_API_KEY;
  if (!key) return fail("Invio non configurato.", "Sending is not configured.", 500);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Venturo <info@venturoconsulting.it>",
      to: NOTIFY_TO,
      reply_to: email,
      subject: `Nuovo contatto dal sito: ${name}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:640px;color:#111;font-size:14px;line-height:1.6">
        <p><strong>${esc(name)}</strong> &lt;${esc(email)}&gt;${en ? " · sito inglese" : ""}</p>
        <p style="white-space:pre-wrap;border-left:3px solid #E1FF00;padding-left:12px">${esc(message)}</p>
        ${origineHtml(leggiOrigine(body.origine))}
        <p style="color:#888">Rispondendo a questa mail scrivi direttamente a ${esc(email)}.</p>
      </div>`,
    }),
  });
  if (!res.ok) {
    console.error("Contatto non inviato", res.status, await res.text());
    return fail(
      "Non siamo riusciti a inviare il messaggio. Scrivici a info@venturoconsulting.it.",
      "We couldn't send your message. Write to info@venturoconsulting.it.",
      500
    );
  }
  return NextResponse.json({ success: true });
}
