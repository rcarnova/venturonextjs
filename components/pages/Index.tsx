"use client";

import { lazy, Suspense } from "react";
import { SEO } from "@/components/SEO";

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

const ClientsSection = lazy(() => import("@/components/ClientsSection"));

const RequestsSection = lazy(() => import("@/components/RequestsSection"));
const WhyVenturoSection = lazy(() => import("@/components/WhyVenturoSection"));
const HowWeWorkSection = lazy(() => import("@/components/HowWeWorkSection"));
const DeliverSection = lazy(() => import("@/components/DeliverSection"));
const HomeCaseSection = lazy(() => import("@/components/HomeCaseSection"));
const AISection = lazy(() => import("@/components/AISection"));
const ConversationSection = lazy(() => import("@/components/ConversationSection"));

const TeamPreviewSection = lazy(() => import("@/components/TeamPreviewSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const Footer = lazy(() => import("@/components/Footer"));

const LazyFallback = <div />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      
      <SEO
        title="Venturo — Cultura organizzativa ed engagement delle persone"
        description="Quando l'engagement dei dipendenti cala, il problema è in una cultura che l'organizzazione non vede. La facciamo emergere con Lumen: conversazioni, non survey."
        canonical="https://venturoconsulting.it/"
        lang="it"
        alternateUrls={{ it: "https://venturoconsulting.it/", en: "https://venturoconsulting.it/en" }}
      />
      <Header />
      <main>
        {/*
          Ordine: tesi, loghi, le richieste con cui ci chiamano, la cultura che
          non si vede, un caso vero (AMC Italia), il metodo (Lumen), cosa
          realizziamo, il workshop sull'AI (giallo), Venturo Conversation, il
          team e il contatto. Le tre porte (LeversSection) sono uscite dalla
          home a dicembre 2026: portavano alle stesse pagine delle richieste e
          dei servizi. Restano nel menu "Per chi".
        */}
        <HeroSection />
        <Suspense fallback={LazyFallback}>
          <ClientsSection />
        </Suspense>
        <Suspense fallback={LazyFallback}>
          <RequestsSection />
          <WhyVenturoSection />
        </Suspense>
        <Suspense fallback={LazyFallback}>
          <HomeCaseSection />
          <HowWeWorkSection />
          <DeliverSection />
          <AISection />
          <ConversationSection />
          <TeamPreviewSection />
          <ContactSection />
        </Suspense>
      </main>
      <Suspense fallback={LazyFallback}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
