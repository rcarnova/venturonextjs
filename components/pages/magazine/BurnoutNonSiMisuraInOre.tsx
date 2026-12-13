import ArticleLayout from "@/components/ArticleLayout";

const content = `Il 30 novembre Gallup ha pubblicato i nuovi dati sul burnout. Negli Stati Uniti il 29% delle persone che lavorano dice di sentirsi esaurito dal lavoro molto spesso o sempre. Se si aggiunge chi lo prova "a volte", si arriva al 72%. Il dato è quasi fermo dal 2019: le aziende ne parlano da anni, ma il numero non si muove.

Sono dati americani, raccolti su oltre ventimila persone, e vanno letti con questa cautela. Ma la parte più interessante del report non riguarda quante persone sono in burnout. Riguarda il perché, e smonta l'idea più diffusa su come si cura.

---

## Non è una questione di ore

La risposta più comune al burnout è togliere carico: meno ore, più giorni liberi, un programma di benessere, qualche benefit in più. Sono scelte ragionevoli, ma secondo Gallup non toccano il punto principale.

A parità di età, settore e livello, il legame tra burnout ed engagement è 8,6 volte più forte di quello tra burnout e ore lavorate. Tra tutti i fattori che Gallup ha analizzato, l'engagement è quello che pesa di più, da solo più dei dati demografici. Le persone coinvolte nel loro lavoro hanno il 67% di probabilità in meno di dichiararsi in burnout.

Vale una precisazione. Tutti i fattori insieme spiegano poco più di un quarto delle differenze tra le persone: il burnout ha anche cause che un'azienda non vede e non controlla. Ma dentro la parte che l'azienda può governare, il messaggio è netto. Non ci si esaurisce soprattutto perché si lavora tanto. Ci si esaurisce per come si lavora.

---

## Le due domande che contano di più

Delle dodici domande con cui Gallup misura l'engagement, due sono le più legate al burnout. Sono semplici, quasi banali.

**"Al lavoro ho la possibilità di fare ogni giorno quello che so fare meglio."** Chi passa le giornate su attività che non usano il suo talento si consuma, anche se non lavora più degli altri. Un po' è fatica, un po' è sentirsi sprecati. È lo stesso tema che abbiamo raccolto nella [conversazione con Edison](/magazine/essere-visti): le persone vogliono poter esprimere le proprie competenze e vederle riconosciute.

**"Ho i materiali e gli strumenti che mi servono per lavorare bene."** Sembra una questione di dotazioni, e a volte lo è. Ma nella nostra esperienza gli strumenti che mancano più spesso non si comprano: un'informazione che arriva tardi, una decisione che nessuno prende, un processo che costringe a rifare tre volte la stessa cosa. Lavorare con il freno tirato stanca più che lavorare tanto.

Nessuna delle due domande riguarda il carico di lavoro. Riguardano entrambe come il lavoro è organizzato e guidato.

---

## Chi dovrebbe prevenirlo sta peggio

C'è un dato che dice molto. I manager riportano burnout più spesso di chi non guida nessuno: 32% contro 27%. Le persone a cui chiediamo di accorgersi della fatica degli altri sono le più stanche.

È un circolo che vediamo spesso nei percorsi con i manager. Sulla loro scrivania si sommano obiettivi, persone da seguire, colloqui, benessere del team, quasi sempre senza strumenti né tempo dedicato. E un manager esaurito difficilmente riesce a dare a qualcun altro quello che a lui manca.

---

## Il feedback dimezza il rischio

Il dato più concreto del report riguarda il feedback. Chi ha ricevuto un feedback significativo nell'ultima settimana ha la metà delle probabilità di dichiararsi in burnout: 15% contro 32%. Ed è cinque volte più propenso a dire che la sua azienda si prende cura di lui.

Un feedback non costa niente, se non tempo e attenzione. Per questo è rivelatore: quando manca, di solito non manca il budget, manca l'abitudine di guardare davvero il lavoro degli altri.

---

## Che cosa ne ricaviamo

Il burnout di solito viene trattato come un problema individuale, da gestire con il welfare o con un percorso di supporto. Il report di Gallup suggerisce di guardarlo anche come un segnale di cultura: dice come sono distribuiti i talenti, come circolano le informazioni, quanto i manager sono messi in condizione di guidare.

Ha anche un costo visibile. Tra le persone in burnout, il 74% sta cercando un altro lavoro, attivamente o guardandosi intorno. Tra le altre, il 45%. Ogni uscita ha un prezzo che si può [stimare con i propri numeri](/simulatore-turnover), e quasi sempre è più alto di quanto si pensi.

Le due domande di Gallup si possono fare anche da noi, ma un questionario dice quante persone rispondono "no". Non dice perché. Per capirlo servono conversazioni: è lì che emerge che cosa impedisce a una persona di fare ciò che sa fare meglio, o quale strumento le manca davvero. È il lavoro che facciamo con [Lumen](/lumen).

---

## In sintesi, per chi deve decidere

- Il burnout è stabile da anni nonostante i programmi di benessere: togliere ore aiuta, ma non è la leva principale.
- L'engagement pesa più di ogni altro fattore. Le persone coinvolte hanno il 67% di probabilità in meno di essere in burnout.
- Le due domande più legate al burnout riguardano il talento usato bene e gli strumenti per lavorare, non il carico.
- I manager sono i più esposti: se devono prevenire il burnout degli altri, servono tempo, strumenti e formazione anche per loro. Soprattutto quando la promozione [somma il ruolo nuovo a quello di prima](/magazine/la-promozione-che-somma-i-ruoli).
- Un feedback significativo dimezza il rischio, e non costa niente.

## Domande per verificare

- Quante persone nel vostro team passano la maggior parte del tempo su attività che non usano il loro talento?
- Quali strumenti mancano davvero, oltre a quelli che si comprano: informazioni, decisioni, processi?
- I vostri manager hanno tempo e strumenti per accorgersi della fatica delle persone, o sono i primi a essere esauriti?
- Quando è stata l'ultima volta che qualcuno nel vostro team ha ricevuto un feedback specifico sul suo lavoro?

Fonte: Gallup, [More Than 1 in 4 U.S. Workers Report Frequent Burnout](https://www.gallup.com/workplace/716780/workers-report-frequent-burnout.aspx), 30 novembre 2026. Indagini trimestrali su lavoratori statunitensi tra febbraio e agosto 2026, oltre 20.000 persone per rilevazione.`;

const BurnoutNonSiMisuraInOre = () => {
  return (
    <ArticleLayout
      category="Cultura organizzativa"
      title="Il burnout non si misura in ore."
      subtitle="Il nuovo report Gallup dice che l'engagement pesa sul burnout più delle ore lavorate. E indica due domande da cui partire."
      date="1 dic 2026"
      readTime="5 min"
      content={content}
    />
  );
};

export default BurnoutNonSiMisuraInOre;
