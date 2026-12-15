import ArticleLayout from "@/components/ArticleLayout";

const content = `Nella terza Venturo Conversation abbiamo parlato con Edoardo Zaccardi, che in Edison si occupa di welfare con un ruolo che si chiama Welfare & Social Dynamics. Gli abbiamo fatto la domanda che facciamo a tutti gli ospiti: che cosa muove davvero le persone al lavoro?

Da chi progetta servizi per i dipendenti ci aspettavamo una risposta sui servizi. È arrivata un'altra cosa, in una frase sola: oggi le persone vogliono essere viste dalle aziende.

---

## Tre livelli di scambio

Per generazioni lo scambio tra persona e azienda è stato semplice: tempo e competenze in cambio di uno stipendio che cresceva. Lo stipendio resta la base, e in alcuni settori è ancora la prima cosa da sistemare. Ma da solo non regge più.

Il secondo livello sono i servizi di welfare, per la persona e per la famiglia. Una ricerca Censis citata da Edoardo dice che oltre l'80% degli occupati si aspetta che l'azienda contribuisca al proprio benessere. Non lo vive come un regalo, lo considera parte dell'accordo.

Il terzo livello è quello di cui si parla meno, perché non si compra. Le persone vogliono relazioni. Vogliono sentirsi accolte nella loro complessità, non trattate come una voce di costo con un pacchetto di benefit attaccato.

---

## Che cosa vuol dire essere visti

Edoardo mette in fila tre cose.

**Poter esprimere le proprie competenze e vederle riconosciute.** Non serve sempre un premio o una promozione. A volte basta un feedback, detto da qualcuno che ha guardato davvero il lavoro fatto.

**Lavorare in un'azienda in cui si crede.** Condividerne i valori e il purpose, sapere perché si fa quello che si fa. Chi si riconosce in ciò che l'azienda dichiara regge meglio anche i momenti difficili.

**Una leadership che rende vera la promessa.** Si può comunicare benissimo all'esterno e avere la carta dei valori più bella. Se poi quei valori non si vivono dal primo giorno, dall'onboarding in avanti, la promessa si rompe. E chi la rende vera, ogni giorno, è il capo diretto.

---

## Perché i servizi da soli non bastano

Un servizio di welfare si progetta per categorie: giovani, genitori, persone vicine alla pensione. È inevitabile, ed è utile. Ma una categoria non vede nessuno.

Edoardo lo dice con un esempio. Dietro un under 30 senza figli ci può essere una persona che si prende cura di un genitore malato. Nessun cluster lo segnala. Lo può sapere solo qualcuno che ha avuto il tempo e la fiducia per chiederlo, e un'azienda che ha detto chiaramente che di certe cose si può parlare.

Per questo il welfare, da solo, rischia di diventare un catalogo. Ricco, ben fatto, ma impersonale. Essere visti richiede una relazione, e una relazione non si eroga.

---

## Chi vede, e con quali strumenti

Se vedere le persone è una questione di relazione, il peso cade sui manager. Molte organizzazioni si fermano a questo punto. Ai manager si chiede ascolto, benessere, inclusione, colloqui, sopra un'operatività che non è diminuita. Spesso senza che nessuno li abbia formati per farlo, e mentre vengono valutati solo sui numeri. La domanda che si fanno è comprensibile: chi me lo fa fare?

In Edison hanno provato a rispondere in due modi. Ogni anno incontrano i manager che hanno nel team persone in attesa di un figlio o appena rientrate, per spiegare che cosa l'azienda mette a disposizione e quali pregiudizi evitare. E hanno creato un supporto per i manager che si trovano davanti a situazioni personali molto difficili di un collaboratore: chi alza la mano viene messo in contatto con specialisti che lo aiutano a gestire sé stesso, la persona e il team.

Alla fine della puntata Massimo gli ha chiesto: se domani non avessi più servizi da offrire, su che cosa lavoreresti? La risposta è stata immediata. Sulla formazione dei manager, sui comportamenti: gentilezza, accoglienza, attenzione.

---

## Che cosa ne ricaviamo

Per noi questa conversazione conferma una cosa che vediamo nei progetti. Per vedere le persone bisogna prima ascoltarle, e l'ascolto non si delega a un questionario annuale. È il motivo per cui in Lumen lavoriamo con le conversazioni: le persone raccontano quello che nessun indicatore registra, e spesso da quei racconti si capisce perché restano o perché se ne vanno.

È anche il punto da cui dovrebbe partire ogni [proposta di valore per chi lavora in azienda](/magazine/il-vero-significato-di-evp). Una promessa regge se qualcuno, dentro, la sta già vivendo. E la vive quando si sente visto.

---

## In sintesi, per chi deve decidere

- Lo stipendio è la base e i servizi di welfare sono ormai un'aspettativa. Nessuno dei due, da solo, fa sentire una persona vista.
- Essere visti vuol dire tre cose: competenze riconosciute, valori condivisi, una leadership che rende vera la promessa.
- I servizi si progettano per categorie, le persone no. Dietro ogni cluster ci sono storie che solo una relazione fa emergere.
- Se ai manager si chiede di vedere le persone, servono investitura, formazione e un posto dove chiedere aiuto.

## Domande per verificare

- Quando è stata l'ultima volta che una persona del vostro team ha ricevuto un feedback specifico sul suo lavoro, non sui risultati?
- Il vostro welfare è stato progettato ascoltando le persone o guardando le categorie?
- I vostri manager sono valutati anche su come stanno le persone del loro team?
- Se toglieste domani tutti i servizi, che cosa resterebbe della vostra proposta?

La conversazione completa con Edoardo Zaccardi, con l'audio, il video e la sintesi a capitoli, è nella [pagina della puntata](/venturo-conversation/welfare-manager-edison).`;

const EssereVisti = () => {
  return (
    <ArticleLayout
      category="Cultura organizzativa"
      title="Le persone vogliono essere viste."
      subtitle="Stipendio, welfare e poi la cosa che non si compra. Che cosa ci ha detto chi progetta il welfare in Edison, nella terza Venturo Conversation."
      date="30 nov 2026"
      readTime="5 min"
      content={content}
    />
  );
};

export default EssereVisti;
