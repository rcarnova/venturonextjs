"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Send } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import GlowTitle from "./GlowTitle";
import { leggiOrigineBrowser } from "@/lib/origin";

const ContactSection = () => {
  // Dopo l'invio il modulo lascia il posto a una conferma visibile.
  const [sentName, setSentName] = useState<string | null>(null);
  const [sendError, setSendError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  // Il pulsante resta sempre attivo: grigio e disattivato sembrava rotto.
  // Se manca il consenso lo diciamo accanto alla casella.
  const [privacyMissing, setPrivacyMissing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) {
      setPrivacyMissing(true);
      document.getElementById("privacy")?.focus();
      return;
    }
    setIsSubmitting(true);
    setSendError(false);
    
    try {
      const res = await fetch("/api/contatto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, lang: "it", origine: leggiOrigineBrowser() }),
      });
      const data = await res.json().catch(() => ({}));

      if (!data?.success) {
        throw new Error(data?.error || "Failed to send email");
      }
      setSentName(formData.name.trim().split(" ")[0] || "");
      
      setFormData({ name: "", email: "", message: "" });
      setPrivacyAccepted(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSendError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="pt-[80px] pb-20 md:pb-28 lg:pb-32 bg-charcoal">
      <div className="container-narrow">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <GlowTitle className="text-3xl md:text-section text-warm-white md:!text-[40px]" variant="light">
              Volete sapere cosa raccontano le vostre persone quando nessuno chiede un punteggio?
            </GlowTitle>
            <p className="text-body text-warm-white/70 mt-4">
              Una conversazione di 30 minuti. Nessun impegno. Ci raccontate cosa vedete, noi vi diciamo cosa chiederemmo. Funziona meglio se al tavolo ci sono HR, comunicazione e chi gestisce le persone.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="scale" delay={200}>
          {sentName !== null ? (
            <div role="status" className="max-w-lg mx-auto text-center rounded-xl border border-warm-white/20 p-8">
              <p className="text-xs font-mono uppercase tracking-widest text-warm-white/50 mb-3">Messaggio inviato</p>
              <p className="text-2xl text-warm-white mb-3">Grazie{sentName ? `, ${sentName}` : ""}.</p>
              <p className="text-body text-warm-white/70">Abbiamo ricevuto il tuo messaggio. Ti ricontattiamo a breve.</p>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-5">
            <div>
              <Input
                type="text"
                placeholder="Il tuo nome"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-warm-white/10 border-warm-white/20 text-warm-white placeholder:text-warm-white/50 focus:border-warm-white h-12 glow-input"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="La tua email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-warm-white/10 border-warm-white/20 text-warm-white placeholder:text-warm-white/50 focus:border-warm-white h-12 glow-input"
              />
            </div>
            <div>
            <Textarea
              placeholder="Descrivi brevemente la situazione che vuoi affrontare"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={4}
              className="bg-warm-white/10 border-warm-white/20 text-warm-white placeholder:text-warm-white/50 focus:border-warm-white resize-none glow-input"
            />
          </div>
          <div className="flex items-start gap-3 mt-6 mb-4">
            <Checkbox
              id="privacy"
              checked={privacyAccepted}
              onCheckedChange={(checked) => {
                setPrivacyAccepted(checked as boolean);
                if (checked) setPrivacyMissing(false);
              }}
              aria-invalid={privacyMissing}
              aria-describedby={privacyMissing ? "privacy-missing" : undefined}
              className="mt-0.5 border-warm-white/40 data-[state=checked]:bg-warm-white data-[state=checked]:text-charcoal"
            />
            <label 
              htmlFor="privacy" 
              className="text-[0.9rem] leading-relaxed text-warm-white/70 cursor-pointer"
            >
              Ho letto l'<Link href="/privacy" className="underline hover:text-warm-white transition-colors">informativa privacy</Link> e acconsento al trattamento dei miei dati personali per essere ricontattato in merito a questa richiesta.*
            </label>
          </div>
          {privacyMissing && (
            <p id="privacy-missing" role="alert" className="text-sm text-[#E6FF3D] -mt-2 mb-4">
              Per inviare il messaggio serve il consenso all&apos;informativa privacy.
            </p>
          )}
          {sendError && (
            <p role="alert" className="text-sm text-[#E6FF3D] mb-4">Non siamo riusciti a inviare il messaggio. Riprova o scrivici a info@venturoconsulting.it.</p>
          )}
          <Button 
            type="submit" 
            className="w-full bg-warm-white text-charcoal hover:bg-warm-white/90 shadow-medium hover:shadow-elevated text-base px-8 py-6 h-auto glow-btn-light"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Invio in corso..."
            ) : (
              <>
                Invia messaggio
                <Send className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
          </form>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ContactSection;
