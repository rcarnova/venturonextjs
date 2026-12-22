"use client";

import { SEO } from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";

const articles = [
  {
    category: "cultura organizzativa",
    title: "Una risposta scomoda può fermare tutte le altre.",
    excerpt:
      "Una survey interna, un risultato che toccava il vertice e risultati mai pubblicati. Cosa decidere prima, perché il silenzio non diventi la risposta.",
    date: "22 dic 2026",
    readTime: "5 min",
    link: "/magazine/survey-dopo-i-risultati",
    author: "Rosario",
    tags: ["cultura organizzativa", "comunicazione interna"],
  },
  {
    category: "cultura organizzativa",
    title: "Togli il titolo. Cosa resta?",
    excerpt:
      "Le aziende tolgono la laurea dai requisiti e l'AI cambia i ruoli. La carriera smette di appoggiarsi al titolo e chiede di sapere chi si è.",
    date: "21 dic 2026",
    readTime: "5 min",
    link: "/magazine/togli-il-titolo",
    author: "Rosario",
    tags: ["cultura organizzativa", "innovazione"],
  },
  {
    category: "cultura organizzativa",
    title: "Le licenze si comprano. L'AI si fa propria.",
    excerpt:
      "Tante aziende hanno l'AI, poche la usano davvero. Il divario tra comprare una tecnologia e farla entrare nel lavoro ha un nome da venticinque anni.",
    date: "19 dic 2026",
    readTime: "6 min",
    link: "/magazine/fare-propria-ai",
    author: "Rosario",
    tags: ["cultura organizzativa", "innovazione"],
  },
  {
    category: "cultura organizzativa",
    title: "Una cultura tossica si riconosce da ciò che tollera.",
    excerpt:
      "Il primo segnale si legge su un post-it. Dove guardare, cosa dicono i dati e perché la via d'uscita passa dal dialogo.",
    date: "16 dic 2026",
    readTime: "6 min",
    link: "/magazine/cultura-tossica-segnali",
    author: "Rosario",
    tags: ["cultura organizzativa", "leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "La promozione che somma i ruoli.",
    excerpt:
      "Chi viene promosso per competenza spesso non lascia il ruolo di prima. Cosa dice la ricerca sui middle manager e perché vanno accompagnati.",
    date: "13 dic 2026",
    readTime: "6 min",
    link: "/magazine/la-promozione-che-somma-i-ruoli",
    author: "Rosario",
    tags: ["cultura organizzativa", "leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "L'età c'entra poco. L'AI, il ruolo e chi siamo al lavoro.",
    excerpt:
      "L'AI non divide le generazioni. Mette in discussione i ruoli, e con loro l'identità delle persone. Cosa rende visibile e da dove partire.",
    date: "3 dic 2026",
    readTime: "6 min",
    link: "/magazine/ai-generazioni-identita",
    author: "Rosario",
    tags: ["cultura organizzativa", "innovazione"],
  },
  {
    category: "employer branding",
    title: "Come fare un progetto Ambassador (e soprattutto come non farlo)",
    excerpt:
      "Un programma ambassador regge solo se parte dall'identità reale dell'organizzazione. Sette regole e gli errori da evitare.",
    date: "3 dic 2026",
    readTime: "6 min",
    link: "/magazine/progetto-ambassador",
    author: "Rosario",
    tags: ["employer branding", "comunicazione interna"],
  },
  {
    category: "cultura organizzativa",
    title: "Il burnout non si misura in ore.",
    excerpt:
      "Il nuovo report Gallup dice che l'engagement pesa sul burnout più delle ore lavorate. E indica due domande da cui partire.",
    date: "1 dic 2026",
    readTime: "5 min",
    link: "/magazine/burnout-non-si-misura-in-ore",
    author: "Rosario",
    tags: ["cultura organizzativa", "engagement"],
  },
  {
    category: "cultura organizzativa",
    title: "Le persone vogliono essere viste.",
    excerpt:
      "Stipendio, welfare e poi la cosa che non si compra. Che cosa ci ha detto chi progetta il welfare in Edison, nella terza Venturo Conversation.",
    date: "30 nov 2026",
    readTime: "5 min",
    link: "/magazine/essere-visti",
    author: "Rosario",
    tags: ["cultura organizzativa", "welfare"],
  },
  {
    category: "employer branding",
    title: "Il vero significato di EVP.",
    excerpt:
      "Perché un'azienda dovrebbe produrre valore per le persone che già paga. E che cosa propone davvero, oltre lo stipendio: il caso Randstad Professionals.",
    date: "19 nov 2026",
    readTime: "5 min",
    link: "/magazine/il-vero-significato-di-evp",
    author: "Rosario",
    tags: ["employer branding", "evp"],
  },
  {
    category: "cultura organizzativa",
    title: "Le dimissioni si sentono prima di arrivare.",
    excerpt:
      "Perché in Italia le persone lasciano il lavoro, quanto costa ogni uscita e dove si trovano i segnali che i report non registrano.",
    date: "8 nov 2026",
    readTime: "5 min",
    link: "/magazine/le-dimissioni-si-sentono-prima",
    author: "Rosario",
    tags: ["cultura organizzativa", "retention"],
  },
  {
    category: "cultura organizzativa",
    title: "L'engagement non si estrae. Si costruisce la cornice.",
    excerpt:
      "Cosa ci ha insegnato un Change Agent di Reale Group su autonomia, change management e il nodo della misurazione, nella seconda Venturo Conversation.",
    date: "6 nov 2026",
    readTime: "5 min",
    link: "/magazine/l-engagement-non-si-estrae",
    author: "Rosario",
    tags: ["cultura organizzativa", "cambiamento"],
  },
  {
    category: "cultura organizzativa",
    title: "I valori non si vedono. I comportamenti sì.",
    coverTitle: "I valori non si vedono.\nI comportamenti sì.",
    excerpt:
      "Cosa ci ha insegnato una CFO di IKEA su engagement, coerenza e diritto di sbagliare, nella prima Venturo Conversation.",
    date: "31 ott 2026",
    readTime: "5 min",
    link: "/magazine/i-valori-non-si-vedono",
    author: "Rosario",
    tags: ["cultura organizzativa", "leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "La cultura batte i numeri: la lezione di Tim Cook",
    excerpt:
      "Quindici anni alla guida di Apple rivelano che i risultati straordinari sono una conseguenza della cultura, non il suo obiettivo.",
    date: "11 set 2026",
    readTime: "6 min",
    link: "/magazine/la-cultura-batte-i-numeri",
    author: "Rosario",
    tags: ["cultura organizzativa", "leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "Il motore e la benzina. Cosa spinge davvero le organizzazioni.",
    excerpt:
      "Ogni azienda investe nel motore: processi, OKR, tool. Ma senza carburante culturale, il motore resta fermo. Il pattern che vediamo nelle aziende che affrontano la prima vera salita.",
    date: "27 mag 2026",
    readTime: "5 min",
    link: "/magazine/il-motore-e-la-benzina",
    author: "Rosario",
    tags: ["cultura organizzativa", "cambiamento"],
  },
  {
    category: "cultura organizzativa",
    title: "Le buzzword sono un problema cognitivo.",
    excerpt:
      "Una ricerca di Cornell conferma ciò che chi lavora nelle organizzazioni sente da anni: chi usa linguaggio aziendale opaco tende ad essere meno competente. Il problema non è stilistico.",
    date: "14 mag 2026",
    readTime: "6 min",
    link: "/magazine/linguaggio-opaco-e-competenza",
    author: "Rosario",
    tags: ["cultura organizzativa", "leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "L'identità dichiarata e l'identità vissuta: il cortocircuito silenzioso.",
    excerpt:
      "Il 72% dei dipendenti non capisce la strategia della propria azienda. Dietro c'è la distanza tra ciò che un'organizzazione dichiara di essere e ciò che le persone vivono ogni giorno.",
    date: "27 apr 2026",
    readTime: "6 min",
    link: "/magazine/identita-dichiarata-vissuta",
    author: "Rosario",
    tags: ["brand e cultura", "comunicazione interna"],
  },
  {
    category: "cultura organizzativa",
    title: "I bookish influencer e la nuova fame di sostanza dei talenti.",
    excerpt:
      "Millennial e Gen Z seguono chi legge, non chi mostra. I talenti cercano ambienti in cui si pensa davvero: l'employer branding dichiarato non basta più.",
    date: "24 apr 2026",
    readTime: "6 min",
    link: "/magazine/bookish-talenti-sostanza",
    author: "Rosario",
    tags: ["attrazione talenti", "brand e cultura"],
  },
  {
    category: "cultura organizzativa",
    title: "Il remote working è uno specchio.",
    excerpt:
      "La Banca d'Italia misura le emissioni del lavoro ibrido. Il risultato è chiaro. La domanda interessante è un'altra: il remote non crea problemi, li rivela.",
    date: "21 apr 2026",
    readTime: "6 min",
    link: "/magazine/remote-working-specchio",
    author: "Rosario",
    tags: ["lavoro ibrido", "delega e leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "Chi è davvero presente? Identità, leadership ed employer branding.",
    excerpt:
      "Le organizzazioni che non attraggono talenti non hanno un problema di strategia o budget: hanno un problema di presenza.",
    date: "19 apr 2026",
    readTime: "4 min",
    link: "/magazine/presenza-identita",
    author: "Rosario",
    tags: ["attrazione talenti", "delega e leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "Trasparenza salariale: lo specchio che le aziende non possono più evitare.",
    excerpt:
      "Oltre alla compliance, la Direttiva UE 2023/970 offre un'occasione per capire come pensa davvero la vostra organizzazione.",
    date: "17 apr 2026",
    readTime: "5 min",
    link: "/magazine/trasparenza-salariale",
    author: "Rosario",
    tags: ["comunicazione interna", "brand e cultura"],
  },
  {
    category: "branding",
    title: "Il manuale di brand è una reliquia. L'identità è cultura.",
    excerpt:
      "Un'identità forte non si misura dallo spessore del manuale, ma da quanto profondamente è entrata nelle persone.",
    date: "14 apr 2026",
    readTime: "6 min",
    link: "/magazine/brand-manuale-reliquia",
    author: "Rosario",
    tags: ["brand e cultura", "comunicazione interna"],
  },
  {
    category: "cultura organizzativa",
    title: "La vicinanza nasce dall'intenzionalità, non dalla tecnologia.",
    excerpt:
      "La differenza vera è tra presenti e altrove, più che tra remoto e ufficio. La qualità dell'attenzione che porti in una stanza vale più di dove quella stanza si trova.",
    date: "12 apr 2026",
    readTime: "4 min",
    link: "/magazine/presenza-intenzionalita",
    author: "Rosario",
    tags: ["lavoro ibrido", "comunicazione interna"],
  },
  {
    category: "cultura organizzativa",
    title: "Le competenze non bastano. L'AI e la cultura organizzativa.",
    excerpt:
      "I progetti AI non si arenano nei datacenter, ma nelle riunioni e nelle conversazioni che non avvengono. L'adozione è prima di tutto una questione di identità.",
    date: "5 apr 2026",
    readTime: "6 min",
    link: "/magazine/competenze-ai-cultura",
    author: "Rosario",
    tags: ["innovazione", "comunicazione interna"],
  },
  {
    category: "cultura organizzativa",
    title: "Il costo del non detto. Perché il 70% dei dipendenti non c'è davvero.",
    excerpt:
      "Il distacco dei dipendenti non nasce dal nulla: nasce dal non detto che si accumula, strato dopo strato, fino a diventare cultura.",
    date: "29 mar 2026",
    readTime: "6 min",
    link: "/magazine/il-costo-del-non-detto",
    author: "Rosario",
    tags: ["comunicazione interna", "delega e leadership"],
  },
  {
    category: "cultura organizzativa",
    title: "L'AI ci darà più ascolto. Ma ascolto è un'altra cosa.",
    excerpt:
      "Come i nuovi strumenti di analisi del sentiment rischiano di ripetere l'errore delle survey: raccogliere dati senza cambiar nulla.",
    date: "22 mar 2026",
    readTime: "5 min",
    link: "/magazine/ai-ascolto",
    author: "Rosario",
    tags: ["comunicazione interna", "innovazione"],
  },
  {
    category: "cultura organizzativa",
    title: "La cultura è quello che fanno tutti.",
    excerpt:
      "Ho visto molte aziende arrendersi sulla cultura, prima ancora che sul business.",
    date: "15 mar 2026",
    readTime: "4 min",
    link: "/magazine/la-cultura-non-e-mai-sbagliata",
    author: "Rosario",
    tags: ["brand e cultura", "innovazione"],
  },
  {
    category: "Organizzazione",
    title: "La responsabilità non si delega. Si conquista.",
    excerpt:
      "Nelle organizzazioni sane le persone non aspettano che qualcuno assegni loro responsabilità. Le pretendono.",
    date: "8 mar 2026",
    readTime: "4 min",
    link: "/magazine/la-responsabilita-non-si-delega",
    author: "Rosario",
    tags: ["delega e leadership"],
  },
  {
    category: "Cultura",
    title: "I valori sono promesse.",
    excerpt:
      "Le aziende fanno promesse continuamente. Ma come ci hanno insegnato da bambini: le promesse vanno mantenute.",
    date: "1 mar 2026",
    readTime: "4 min",
    link: "/magazine/i-valori-non-sono-poster",
    author: "Rosario",
    tags: ["brand e cultura", "attrazione talenti"],
  },
];

const Magazine = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="WHY — Articoli su cultura organizzativa ed employer branding"
        description="Articoli su cultura organizzativa, engagement dei dipendenti, leadership, comunicazione interna ed employer branding."
        canonical="https://venturoconsulting.it/magazine"
        lang="it"
        alternateUrls={{
          it: "https://venturoconsulting.it/magazine",
          en: "https://venturoconsulting.it/en/magazine",
        }}
      />
      <Header />
      <main className="pt-20">
        {/* Editorial Header */}
        <section className="bg-white py-16 md:py-20 pb-0">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8">
            <h1
              className="text-[80px] md:text-[120px] lg:text-[160px] font-bold tracking-tight leading-none text-foreground"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              WHY
            </h1>
            <p
              className="mt-4 text-sm md:text-base font-mono tracking-wide uppercase"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: "#666",
                letterSpacing: "0.08em",
              }}
            >
              ogni organizzazione ha un perché.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="pt-10 pb-16 bg-background">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {articles.map((article, index) => (
                <ArticleCard key={index} index={index} {...article} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Magazine;
