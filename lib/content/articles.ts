import type { PersonKey } from "@/lib/site";

/**
 * Dati degli articoli, senza i componenti: li usano la pagina (metadati e
 * dati strutturati), l'immagine di anteprima e il layout (firma).
 * seoTitle: titolo per Google, entro i limiti del risultato di ricerca.
 * Il titolo creativo resta in pagina e nell'immagine di anteprima.
 */
export type ArticleMeta = {
  title: string;
  seoTitle?: string;
  description: string;
  enSlug: string;
  datePublished: string;
  author: PersonKey;
};

export const ARTICLES: Record<string, ArticleMeta> = {
  "togli-il-titolo": {
    title: "Togli il titolo. Cosa resta?",
    seoTitle: "Carriera senza laurea: competenze, ruolo e identità",
    description: "Un programma di Anthropic non chiede la laurea, l'AI ridisegna i ruoli. Cosa resta quando titolo di studio e job title non bastano più a dire chi siamo.",
    enSlug: "beyond-the-title",
    datePublished: "2026-12-21",
    author: "rosario",
  },
  "fare-propria-ai": {
    title: "Le licenze si comprano. L'AI si fa propria.",
    seoTitle: "Dall'adozione dell'AI al farla propria",
    description: "Licenze attivate, corsi fatti, eppure l'uso dell'AI resta in superficie. Cos'è l'assimilation gap e cosa serve perché le persone facciano propria l'AI.",
    enSlug: "making-ai-your-own",
    datePublished: "2026-12-19",
    author: "rosario",
  },
  "cultura-tossica-segnali": {
    title: "Una cultura tossica si riconosce da ciò che tollera.",
    seoTitle: "Cultura tossica in azienda: come riconoscerla",
    description: "I segnali di una cultura tossica stanno in ciò che un'organizzazione premia e tollera. Dove guardare, cosa dicono i dati, domande per verificare.",
    enSlug: "toxic-culture-signals",
    datePublished: "2026-12-16",
    author: "rosario",
  },
  "la-promozione-che-somma-i-ruoli": {
    title: "La promozione che somma i ruoli.",
    seoTitle: "Middle manager: la promozione che somma i ruoli",
    description: "Promossi per competenza, i nuovi manager si ritrovano con due ruoli sommati. Perché succede, cosa dice la ricerca e come non disperdere l'energia iniziale.",
    enSlug: "the-promotion-that-adds-up-roles",
    datePublished: "2026-12-13",
    author: "rosario",
  },
  "ai-generazioni-identita": {
    title: "L'età c'entra poco. L'AI, il ruolo e chi siamo al lavoro.",
    seoTitle: "AI e generazioni al lavoro: il nodo è l'identità",
    description: "L'AI non divide le generazioni. Mette in crisi i ruoli. Perché il bias senior/junior non regge, e cosa l'AI rende visibile dell'identità delle persone.",
    enSlug: "ai-generations-identity",
    datePublished: "2026-12-03",
    author: "rosario",
  },
  "progetto-ambassador": {
    title: "Come fare un progetto Ambassador (e soprattutto come non farlo)",
    seoTitle: "Progetto Ambassador: come farlo (e come non farlo)",
    description: "Un progetto ambassador regge solo se parte dall'identità reale dell'azienda. Regole pratiche ed errori da evitare per employee ambassador credibili.",
    enSlug: "ambassador-program",
    datePublished: "2026-12-03",
    author: "rosario",
  },
  "burnout-non-si-misura-in-ore": {
    title: "Il burnout non si misura in ore.",
    seoTitle: "Burnout ed engagement: cosa dice il nuovo report Gallup",
    description: "Per Gallup l'engagement pesa sul burnout 8,6 volte più delle ore lavorate. Le due domande da cui partire, il ruolo dei manager e del feedback.",
    enSlug: "burnout-is-not-measured-in-hours",
    datePublished: "2026-12-01",
    author: "rosario",
  },
  "essere-visti": {
    title: "Le persone vogliono essere viste.",
    seoTitle: "Welfare aziendale e riconoscimento: perché non basta",
    description: "Stipendio e welfare non bastano: le persone vogliono essere viste. Competenze riconosciute, valori condivisi e manager presenti, con Edison.",
    enSlug: "being-seen",
    datePublished: "2026-11-30",
    author: "rosario",
  },
  "il-vero-significato-di-evp": {
    title: "Il vero significato di EVP.",
    seoTitle: "EVP: cosa significa Employee Value Proposition",
    description: "EVP sta per Employee Value Proposition: il valore che un'azienda produce per chi assume. Perché nasce dall'ascolto, con il caso Randstad Professionals.",
    enSlug: "the-real-meaning-of-evp",
    datePublished: "2026-11-19",
    author: "rosario",
  },
  "le-dimissioni-si-sentono-prima": {
    title: "Le dimissioni si sentono prima di arrivare.",
    seoTitle: "Dimissioni in Italia: perché le persone se ne vanno",
    description: "Stipendio, conciliazione, organizzazione del lavoro: perché in Italia le persone lasciano il lavoro, quanto costa ogni uscita e dove ascoltare i segnali.",
    enSlug: "resignations-can-be-heard-early",
    datePublished: "2026-11-08",
    author: "rosario",
  },
  "l-engagement-non-si-estrae": {
    title: "L'engagement non si estrae. Si costruisce la cornice.",
    seoTitle: "Engagement e autonomia: la lezione di un Change Agent",
    description: "Un Change Agent di Reale Group su engagement, change management e autonomia dei team. Cosa ci siamo portati a casa dalla seconda Venturo Conversation.",
    enSlug: "engagement-is-not-extracted",
    datePublished: "2026-11-06",
    author: "rosario",
  },
  "i-valori-non-si-vedono": {
    title: "I valori non si vedono. I comportamenti sì.",
    seoTitle: "Valori e comportamenti: la lezione di una CFO di IKEA",
    description: "Una CFO di IKEA su engagement, coerenza tra valori e comportamenti e diritto di sbagliare. Cosa ci siamo portati a casa dalla prima Venturo Conversation.",
    enSlug: "values-are-invisible",
    datePublished: "2026-10-31",
    author: "rosario",
  },
  "la-responsabilita-non-si-delega": {
    title: "La responsabilità non si delega. Si conquista.",
    description: "Nelle organizzazioni sane le persone non aspettano che qualcuno assegni loro responsabilità. Le pretendono.",
    enSlug: "responsibility-is-claimed",
    datePublished: "2026-03-08",
    author: "rosario",
  },
  "i-valori-non-sono-poster": {
    title: "I valori sono promesse.",
    description: "Le aziende fanno promesse continuamente. Ma come ci hanno insegnato da bambini: le promesse vanno mantenute.",
    enSlug: "values-are-promises",
    datePublished: "2026-03-01",
    author: "rosario",
  },
  "la-cultura-non-e-mai-sbagliata": {
    title: "La cultura è quello che fanno tutti.",
    description: "Ho visto molte aziende arrendersi sulla cultura, prima ancora che sul business.",
    enSlug: "culture-is-never-wrong",
    datePublished: "2026-03-15",
    author: "rosario",
  },
  "ai-ascolto": {
    title: "L'AI ci darà più ascolto. Ma ascolto è un'altra cosa.",
    description: "Come i nuovi strumenti di analisi del sentiment rischiano di ripetere l'errore delle survey: raccogliere dati senza cambiar nulla.",
    enSlug: "ai-listening",
    datePublished: "2026-03-22",
    author: "rosario",
  },
  "il-costo-del-non-detto": {
    title: "Il costo del non detto. Perché il 70% dei dipendenti non c'è davvero.",
    seoTitle: "Il costo del non detto e l'engagement dei dipendenti",
    description: "Il distacco dei dipendenti non nasce dal nulla: nasce dal non detto che si accumula, strato dopo strato, fino a diventare cultura.",
    enSlug: "cost-of-the-unsaid",
    datePublished: "2026-03-29",
    author: "rosario",
  },
  "competenze-ai-cultura": {
    title: "Le competenze non bastano. L'AI e la cultura organizzativa.",
    seoTitle: "AI e cultura organizzativa: non solo competenze",
    description: "I progetti AI non si arenano nei datacenter, ma nelle riunioni e nelle conversazioni che non avvengono.",
    enSlug: "ai-skills-culture",
    datePublished: "2026-04-05",
    author: "rosario",
  },
  "presenza-intenzionalita": {
    title: "La vicinanza nasce dall'intenzionalità, non dalla tecnologia.",
    seoTitle: "Lavoro ibrido: la vicinanza nasce dall'intenzionalità",
    description: "La differenza vera è tra presenti e altrove, più che tra remoto e ufficio. La qualità dell'attenzione che porti in una stanza vale più di dove quella stanza si trova.",
    enSlug: "presence-intentionality",
    datePublished: "2026-04-12",
    author: "rosario",
  },
  "presenza-identita": {
    title: "Chi è davvero presente? Identità, leadership ed employer branding.",
    seoTitle: "Chi è davvero presente? Identità ed employer branding",
    description: "Le organizzazioni che non attraggono talenti non hanno un problema di strategia o budget: hanno un problema di presenza.",
    enSlug: "presence-identity",
    datePublished: "2026-04-19",
    author: "rosario",
  },
  "brand-manuale-reliquia": {
    title: "Il manuale di brand è una reliquia. L'identità è cultura.",
    seoTitle: "Manuale di brand, una reliquia: l'identità è cultura",
    description: "Un'identità forte non si misura dallo spessore del manuale, ma da quanto profondamente è entrata nelle persone.",
    enSlug: "brand-manual-relic",
    datePublished: "2026-04-14",
    author: "rosario",
  },
  "trasparenza-salariale": {
    title: "Trasparenza salariale: lo specchio che le aziende non possono più evitare.",
    seoTitle: "Trasparenza salariale: la direttiva UE come specchio",
    description: "Oltre alla compliance, la Direttiva UE 2023/970 offre un'occasione per capire come pensa davvero la vostra organizzazione.",
    enSlug: "pay-transparency",
    datePublished: "2026-04-17",
    author: "rosario",
  },
  "remote-working-specchio": {
    title: "Il remote working è uno specchio.",
    seoTitle: "Il remote working è uno specchio dell'organizzazione",
    description: "La Banca d'Italia misura le emissioni del lavoro ibrido. Il risultato è chiaro. La domanda interessante è un'altra: il remote non crea problemi, li rivela.",
    enSlug: "remote-work-as-mirror",
    datePublished: "2026-04-21",
    author: "rosario",
  },
  "bookish-talenti-sostanza": {
    title: "I bookish influencer e la nuova fame di sostanza dei talenti.",
    seoTitle: "Bookish influencer e talenti: la fame di sostanza",
    description: "Millennial e Gen Z seguono chi legge, non chi mostra. I talenti cercano ambienti in cui si pensa davvero.",
    enSlug: "bookish-talents-substance",
    datePublished: "2026-04-24",
    author: "rosario",
  },
  "la-cultura-batte-i-numeri": {
    title: "La cultura batte i numeri: la lezione di Tim Cook",
    description: "Quindici anni alla guida di Apple rivelano che i risultati straordinari sono una conseguenza della cultura, non il suo obiettivo.",
    enSlug: "culture-beats-numbers",
    datePublished: "2026-09-11",
    author: "rosario",
  },
  "il-motore-e-la-benzina": {
    title: "Il motore e la benzina. Cosa spinge davvero le organizzazioni.",
    seoTitle: "Il motore e la benzina: cosa muove le organizzazioni",
    description: "Ogni azienda investe nel motore: processi, OKR, tool. Ma senza carburante culturale il motore resta fermo, soprattutto alla prima vera salita.",
    enSlug: "engine-and-fuel",
    datePublished: "2026-05-27",
    author: "rosario",
  },
  "linguaggio-opaco-e-competenza": {
    title: "Le buzzword sono un problema cognitivo.",
    seoTitle: "Buzzword aziendali: un problema cognitivo, non di stile",
    description: "Una ricerca di Cornell conferma ciò che molti sentono da anni: chi usa linguaggio aziendale opaco tende a essere meno competente. Non è una questione di stile.",
    enSlug: "corporate-jargon-and-competence",
    datePublished: "2026-05-14",
    author: "rosario",
  },
  "identita-dichiarata-vissuta": {
    title: "L'identità dichiarata e l'identità vissuta: il cortocircuito silenzioso.",
    seoTitle: "Identità dichiarata e identità vissuta in azienda",
    description: "Il 72% dei dipendenti non capisce la strategia della propria azienda. Dietro c'è la distanza tra identità dichiarata e vissuta.",
    enSlug: "declared-vs-lived-identity",
    datePublished: "2026-04-27",
    author: "rosario",
  },
};
