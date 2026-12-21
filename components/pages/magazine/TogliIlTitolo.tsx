import ArticleLayout from "@/components/ArticleLayout";

const content = `Quando ho mandato il mio CV a Oracle avevo poche speranze. L'annuncio diceva chiaramente che serviva la laurea, e io non l'avevo. Avevo però qualche anno di esperienza, sapevo fare quello che quel ruolo chiedeva e mi sentivo tagliato per quel lavoro.

L'ho mandato senza aspettative. Quell'invio è stato l'inizio di una storia lunga dieci anni, che per me resta ancora importantissima.

Ci ho ripensato leggendo un annuncio di queste settimane. Fino al 28 febbraio 2027 sono aperte le candidature per la terza coorte di Claude Corps, il programma lanciato da Anthropic con CodePath. Sono 12 mesi in un'organizzazione non profit a costruire soluzioni con l'AI, con uno stipendio di 85.000 dollari l'anno. L'annuncio lo dice in due righe: nessuna laurea richiesta, nessun background di programmazione richiesto. Per candidarsi basta essere all'inizio della carriera e usare già l'AI ogni giorno.

Su LinkedIn la notizia è girata con una lettura semplice: conta solo cosa sai fare. È una lettura comprensibile e anche incompleta. Basta guardare cosa chiede davvero il bando.

---

## Cosa chiedono, al posto della laurea

Il bando cerca persone che imparano in fretta, che usano l'AI con naturalezza nel lavoro di tutti i giorni, che lavorano bene con gli altri e sanno spiegare le proprie idee. Chiede anche una spinta dimostrata verso l'impatto sociale.

Solo una di queste voci è una competenza tecnica. Le altre descrivono un modo di stare al lavoro: come si impara, come si collabora, per cosa ci si muove. Il titolo di studio esce dal requisito e al suo posto entra la persona.

---

## Una carriera costruita sul titolo

Per molti di noi la carriera è stata una sequenza di titoli. Prima quello di studio, poi il job title, poi quello successivo. Ognuno diceva agli altri, e a noi stessi, chi eravamo.

L'AI sta spostando entrambi i pilastri. Una parte dei compiti che definivano un ruolo cambia o scompare, e alcune aziende smettono di usare la laurea come filtro. Quando il ruolo era anche identità, perderne i contorni fa più paura di quanto si dica nei piani di formazione.

---

## Dichiararlo è facile, cambiare è un'altra storia

Togliere la laurea da un annuncio costa poco. Cambiare chi si assume costa molto di più. Uno studio di Harvard Business School e Burning Glass Institute (2024) ha seguito le aziende che hanno eliminato quel requisito: il cambiamento promesso si è visto in meno di 1 assunzione su 700.

Circa il 45% delle aziende lo ha fatto solo sulla carta. Le poche che ci sono riuscite davvero, circa una su cinque, hanno trattenuto i non laureati meglio dei laureati, con 10 punti di retention in più.

La differenza sta altrove rispetto all'annuncio. Sta in chi fa i colloqui, in cosa si guarda quando si valuta una persona, in quali storie di successo l'azienda racconta a sé stessa.

---

## Cosa resta

Resta quello che il titolo nascondeva: cosa sappiamo fare, come impariamo, per cosa ci muoviamo, con chi lavoriamo bene. Sono cose che non stanno in un CV e che di solito nessuno ci chiede di dire ad alta voce.

Per le persone vuol dire raccontarsi senza appoggiarsi al ruolo. Per le organizzazioni vuol dire sapere quali di queste qualità contano davvero da loro, e riconoscerle quando le vedono. Senza quel lavoro, l'assunzione per competenze resta una riga in un annuncio.

---

## In sintesi, per chi deve decidere

- Quando il titolo di studio sparisce dai requisiti, i bandi chiedono qualità della persona: apprendimento, collaborazione, motivazione.
- L'assunzione per competenze funziona in poche aziende: meno di 1 assunzione su 700 è cambiata davvero.
- Dove funziona, i non laureati restano di più. La leva sta nel modo di valutare le persone, più che nell'annuncio.
- L'AI ridisegna i ruoli. Chi costruiva la propria identità sul ruolo va accompagnato a raccontarsi in un altro modo.

## Domande per verificare

- Se togliessimo il titolo di studio dai nostri annunci, chi farebbe i colloqui e cosa guarderebbe?
- Quali qualità hanno in comune le persone che da noi crescono davvero?
- Le storie di successo che raccontiamo internamente parlano di titoli o di come le persone hanno imparato?
- Se il ruolo di qualcuno cambiasse domani per effetto dell'AI, saprebbe dire cosa porta con sé?

Quando i ruoli cambiano, conviene ripartire da chi siamo. È il punto di partenza del workshop [Chi siamo con l'AI](/chi-siamo-con-l-ai).

Fonti: Anthropic, [Claude Corps: Prospective Fellows](https://www.anthropic.com/claude-corps/fellow) e [Introducing Claude Corps](https://www.anthropic.com/news/claude-corps), 2026. Joseph Fuller e altri, [Skills-Based Hiring: The Long Road from Pronouncements to Practice](https://pw.hks.harvard.edu/post/skills-based-hiring-the-long-road-from-pronouncements-to-practice), Harvard Business School Project on Managing the Future of Work e Burning Glass Institute, febbraio 2024.`;

const TogliIlTitolo = () => {
  return (
    <ArticleLayout
      category="Cultura organizzativa"
      title="Togli il titolo. Cosa resta?"
      subtitle="Le aziende tolgono la laurea dai requisiti e l'AI cambia i ruoli. La carriera smette di appoggiarsi al titolo e chiede di sapere chi si è."
      date="21 dic 2026"
      readTime="5 min"
      content={content}
    />
  );
};

export default TogliIlTitolo;
