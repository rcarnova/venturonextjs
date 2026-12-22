import ArticleLayout from "@/components/ArticleLayout";

const content = `Qualche anno fa, in un'azienda con cui lavoravamo, abbiamo lanciato una survey interna. Non misurava l'engagement: chiedeva alle persone quali cambiamenti avrebbero voluto nella sede e negli spazi comuni. Una domanda pratica, quasi leggera.

Tra le risposte, una richiesta tornava molto spesso: mettere fine a un comportamento scorretto che qualcuno teneva in ufficio, fastidioso per chi lavorava accanto. Ricordo cosa ho pensato leggendola. Giusto, ma chi si comporta così in un ufficio?

Quando abbiamo guardato i risultati con la responsabile HR, ho notato che faceva una faccia strana. Era d'accordo con le persone: era un comportamento fastidioso e poco coerente con lo spirito dell'azienda. Il problema era un altro: quel comportamento era dell'amministratore delegato.

I risultati di quella survey non sono mai stati pubblicati. Non solo quella risposta: tutto. Le idee sugli spazi, le richieste semplici, le cose che avrebbero potuto cambiare in una settimana. Una risposta scomoda ha fermato tutte le altre.

---

## Il silenzio è comunque una risposta

Chi compila una survey fa un piccolo atto di fiducia. Si prende del tempo, dice cosa pensa, a volte rischia. Poi aspetta.

Se non torna niente, le persone non pensano che i risultati siano in elaborazione. Pensano che la loro opinione non conti, o peggio, che abbiano detto qualcosa che non si poteva dire. Alla survey successiva risponderanno in meno, e con più prudenza.

I dati vanno nella stessa direzione. In un'analisi di Gallup sui gruppi di lavoro che avevano fatto una survey, quelli che percepivano il miglior lavoro di follow-up sui risultati hanno visto l'engagement crescere in media del 10%; quelli nel quartile più basso lo hanno visto calare del 3%. Gallup lo dice senza giri di parole: ignorare i risultati è un modo sicuro per abbassare l'engagement. E non è un caso raro. Secondo una ricerca di Opinion Research Corporation riportata da SHRM, quasi metà delle aziende che facevano survey sul clima non cambiava nulla dopo averne letto i risultati.

Sono dati di qualche anno fa. Quello che descrivono, chi lavora con le organizzazioni lo vede ancora.

---

## Perché un dato scomodo blocca tutto

In quell'azienda nessuno aveva deciso di nascondere i risultati. È successo per inerzia. Pubblicarli voleva dire mettere il vertice davanti a una critica; non pubblicarli non costava niente, almeno in apparenza. E così la decisione si è presa da sola.

Il punto debole non era la survey. Mancava una decisione presa prima: cosa facciamo se le risposte toccano chi guida l'azienda? Senza quel patto, il primo dato imbarazzante diventa un buon motivo per non restituire niente.

C'è anche un paradosso. Le persone sapevano benissimo di chi stavano parlando. Il silenzio non ha protetto nessuno: ha solo confermato che di certe cose, lì dentro, non si parla. E una [cultura si capisce anche da quello che tollera](/magazine/cultura-tossica-segnali).

---

## Tre decisioni da prendere prima di lanciare una survey

**1. Chi vede i risultati, e quando.** Va deciso e scritto prima, insieme alla direzione. Le persone devono sapere da subito che riceveranno una restituzione e in che tempi.

**2. Cosa succede se un risultato riguarda il vertice.** È la conversazione più difficile, e va fatta prima di raccogliere una sola risposta. Un amministratore delegato che accetta in anticipo di essere nominato in modo indiretto toglie alla survey il suo punto di rottura.

**3. Cosa si restituisce sempre, anche quando non si può fare tutto.** Una restituzione onesta non promette di realizzare ogni richiesta. Dice cosa abbiamo sentito, cosa faremo, cosa non faremo e perché. Anche il "no" spiegato rafforza la fiducia; il silenzio la consuma.

---

## Cosa sarebbe potuto succedere

Se in quell'azienda i risultati fossero stati pubblicati, quella richiesta sarebbe stata una voce tra tante. E l'amministratore delegato avrebbe avuto un'occasione rara: dire davanti a tutti "ho letto, avete ragione, smetto". Un gesto così vale più di qualsiasi piano di comunicazione interna, perché mostra che le risposte arrivano davvero fino in cima.

Un risultato scomodo può diventare il momento più credibile di tutta la survey. Dipende da cosa si decide di farne.

---

## In sintesi, per chi deve decidere

- Il rischio più grande di una survey è il silenzio dopo, più di un risultato negativo.
- Le persone leggono la mancata restituzione come un messaggio: parlare non serve.
- I dati di Gallup collegano il follow-up sui risultati alla crescita dell'engagement, e la sua assenza al calo.
- Prima di lanciare una survey, decidete chi vede i risultati, cosa succede se toccano il vertice e cosa restituirete comunque.
- Un dato scomodo gestito apertamente rafforza la credibilità di chi guida.

## Domande per verificare

- Le persone sanno già, prima di rispondere, quando e come vedranno i risultati?
- Avete deciso con la direzione cosa fare se una risposta riguarda il vertice?
- Dell'ultima survey, cosa è stato restituito alle persone? Cosa no, e perché?
- C'è un argomento che nessuno inserirebbe mai in un questionario? Cosa vi dice questo della vostra cultura?

Quello che una survey non riesce a chiedere, lo cerchiamo in conversazione. [Lumen](/lumen) parte da lì.

Fonti: Joanne Earl, Melissa Dunn Lampe e Andrew Buksin, [What to Do With Employee Survey Results](https://news.gallup.com/businessjournal/23956/what-to-do-with-employee-survey-results.aspx), Gallup Business Journal, agosto 2006. Rebecca R. Hastings, [Employee Surveys: Prepare to Act](https://www.shrm.org/topics-tools/news/employee-relations/employee-surveys-prepare-to-act), SHRM, giugno 2009, che riporta l'indagine annuale 2008 di Opinion Research Corporation.`;

const SurveyDopoRisultati = () => {
  return (
    <ArticleLayout
      category="Cultura organizzativa"
      title="Una risposta scomoda può fermare tutte le altre."
      subtitle="Una survey interna, un risultato che toccava il vertice e un'occasione di trasparenza persa. Cosa decidere prima, perché i risultati non finiscano nel cassetto."
      date="22 dic 2026"
      readTime="5 min"
      content={content}
    />
  );
};

export default SurveyDopoRisultati;
