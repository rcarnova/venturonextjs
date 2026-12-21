"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Send } from "lucide-react";
import AnimatedSection from "../AnimatedSection";
import GlowTitle from "../GlowTitle";
import { leggiOrigineBrowser } from "@/lib/origin";

const ContactSectionEN = () => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSendError(false);
    
    try {
      const res = await fetch("/api/contatto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, lang: "en", origine: leggiOrigineBrowser() }),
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
          <div className="text-center max-w-xl mx-auto mb-12">
            <GlowTitle className="text-3xl md:text-section text-warm-white" variant="light">
              Let's talk
            </GlowTitle>
            <p className="text-body text-warm-white/70 mt-4">
              Tell us about your challenge. No commitment, just a conversation to understand if we can help.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="scale" delay={200}>
          {sentName !== null ? (
            <div role="status" className="max-w-lg mx-auto text-center rounded-xl border border-warm-white/20 p-8">
              <p className="text-xs font-mono uppercase tracking-widest text-warm-white/50 mb-3">Message sent</p>
              <p className="text-2xl text-warm-white mb-3">Thank you{sentName ? `, ${sentName}` : ""}.</p>
              <p className="text-body text-warm-white/70">We have received your message. We will get back to you soon.</p>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-5">
            <div>
              <Input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-warm-white/10 border-warm-white/20 text-warm-white placeholder:text-warm-white/50 focus:border-warm-white h-12 glow-input"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-warm-white/10 border-warm-white/20 text-warm-white placeholder:text-warm-white/50 focus:border-warm-white h-12 glow-input"
              />
            </div>
            <div>
            <Textarea
              placeholder="Briefly describe the situation you want to address"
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
              onCheckedChange={(checked) => setPrivacyAccepted(checked as boolean)}
              required
              className="mt-0.5 border-warm-white/40 data-[state=checked]:bg-warm-white data-[state=checked]:text-charcoal"
            />
            <label 
              htmlFor="privacy" 
              className="text-[0.9rem] leading-relaxed text-warm-white/70 cursor-pointer"
            >
              I have read the <Link href="/en/privacy" className="underline hover:text-warm-white transition-colors">privacy policy</Link> and consent to the processing of my personal data to be contacted regarding this request.*
            </label>
          </div>
          {sendError && (
            <p role="alert" className="text-sm text-[#E6FF3D] mb-4">We couldn't send your message. Please try again or write to info@venturoconsulting.it.</p>
          )}
          <Button 
            type="submit" 
            className="w-full bg-warm-white text-charcoal hover:bg-warm-white/90 shadow-medium hover:shadow-elevated text-base px-8 py-6 h-auto glow-btn-light"
            disabled={isSubmitting || !privacyAccepted}
          >
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                Send message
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

export default ContactSectionEN;
