# E se i dati fossero lo stato, le pagine un DSL e l'intero stack fosse orientato all'AI?

*Niente copie useState. Niente sincronizzazioni useEffect. Niente impalcature useRef. Solo modelli reattivi, binding automatico, un DSL per le pagine — e un vocabolario che gli agenti AI possono leggere.*

*Pubblicato anche su [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Esistono già molte librerie di componenti React. Alcune sono splendidamente progettate, alcune hanno centinaia di componenti, altre includono ogni primitiva di accessibilità che potresti desiderare. Aggiungerne un'altra richiede una ragione migliore di "quelle esistenti non corrispondevano ai nostri gusti".

HX è la nostra risposta a quella domanda: **i dati sono lo stato e una pagina è un DSL.** Esiste per una ragione — **la maggior parte delle librerie di componenti React lascia all'applicazione la parte difficile.**

Ti danno un bottone, un input, una tabella e una finestra di dialogo. Poi l'applicazione deve decidere dove vivono i dati, come un campo di un form li raggiunge, come un messaggio di validazione arriva al campo, come un bottone disabilitato capisce che il form non è valido, come tabella e form restano sincronizzati e come evitare che tutto ciò si trasformi in una pila di hook `useState`, `onChange` e `useEffect`. È in quel codice di colla che la maggior parte delle applicazioni React aziendali passa il tempo — e dove vivono la maggior parte dei loro bug.

HX prende posizione su quella domanda invece di lasciarla aperta. Non è solo un insieme di widget; è un piccolo stack di quattro idee collegate:

1. **Modello reattivo** — un livello dati indipendente dal framework con eventi di cambiamento indirizzati per percorso.
2. **Binding automatico** — i componenti leggono e scrivono il modello tramite `$model` e `$field`.
3. **React senza stato** — lo stato di business vive nel modello, non nei componenti.
4. **DSLilize** — un'intera pagina può essere descritta come un albero di dati leggibile.

Le quattro idee sono il motivo per cui la libreria esiste. Tutto il resto ne consegue — incluso il livello orientato all'AI: poiché una pagina è un albero di dati con un vocabolario fornito e testato, un umano o un agente possono generarla e validarla rispetto allo stesso contratto. Cambiano anche il modo in cui i team aziendali dividono il lavoro: un designer o un business analyst può descrivere una pagina nello stesso albero che uno sviluppatore approfondirà poi sul posto, senza riscriverla.

## Il problema del codice di colla

Ecco un tipico form React — il pattern che ogni sviluppatore React ha scritto cento volte:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Inizia in piccolo. Poi aggiungi una libreria di form per gestire la validazione, uno store condiviso per sincronizzare due pannelli, uno stato derivato o un `useEffect` per disabilitare un bottone quando un campo è vuoto, una copia dei dati della riga per la tabella e un'azione di reset che deve ricordare ogni campo. Ogni copia dello stato è un altro punto in cui il valore può divergere.

Niente di tutto questo è una critica a React. Il modello dei componenti controllati di React è semplice e prevedibile. Ma significa che ogni libreria di componenti costruita sopra di esso deve restituire all'applicazione lo stesso problema di cablaggio.

HX lo risolve nel livello dati.

## 01 — Modello reattivo

`@hxbl/data` è un modello reattivo basato su proxy con **eventi di cambiamento indirizzati per percorso**. Crea un oggetto semplice, avvolgilo con `reactive()` e modificalo come JavaScript ordinario:

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

L'evento porta con sé il percorso (`customer.name` o `items.[0].quantity`), il vecchio valore e il nuovo valore. Funzionano anche i jolly: `customer.*` osserva l'intero sottoalbero, `*` osserva tutto. Anche gli array sono reattivi, quindi `push`, `splice`, `sort` e simili emettono cambiamenti.

A questo livello non è coinvolto lo stato di React. Il modello è uno store mutabile che può essere letto in modo sincrono da qualsiasi punto — un gestore di eventi, una funzione di validazione, un servizio, un test — senza chiedere a React il valore corrente.

## 02 — Binding automatico

I componenti si collegano direttamente a quel modello:

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

Non c'è nessuna coppia `value` / `onChange` da scrivere. Digitare nell'input scrive attraverso il proxy e ogni componente iscritto a quel percorso si aggiorna — che si trovi accanto all'input, in un'altra scheda, in una cella di una tabella o in una toolbar che ne dipende. Non servono context condivisi, event bus o ri-render del padre; la sincronizzazione tra componenti scaturisce dal sistema di eventi del modello.

Anche `$model` **si eredita lungo l'albero**. Impostalo una volta su un contenitore e i discendenti hanno bisogno solo di `$field`:

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

Gli stati reattivi fanno parte della stessa storia di binding. `$visible`, `$disabled` e `$readonly` accettano un booleano, una funzione o un monitor `{on, handle}` che rivaluta quando il percorso osservato cambia. Un bottone può dipendere dal fatto che `customer.name` non sia vuoto; un campo può diventare di sola lettura quando `order.locked` cambia. La validazione si dichiara con `$check` e viene eseguita attraverso lo stesso modello reattivo.

Il risultato è un solo modello, un solo stile di binding e nessun livello di cablaggio tra i due.

## 03 — React senza stato

Questa è l'idea che di solito viene fraintesa, quindi vale la pena essere precisi: **i dati sono lo stato**.

"React senza stato" non significa che un'app React non abbia affatto stato. Significa che **lo stato di business non vive nello stato dei componenti**. È il modello a possederlo. I componenti sono piccoli renderer che si iscrivono ai percorsi che visualizzano e scrivono nei percorsi che modificano. Un `useState` di React è riservato a questioni solo di UI come un popup aperto o una riga in hover.

Ciò ha conseguenze pratiche:

- Un form non tiene una copia del record in modifica.
- Una tabella non tiene una copia delle righe che renderizza.
- Una toolbar non ha bisogno di prop passate attraverso quattro livelli solo per sapere se il form è valido.
- Il reset è una mutazione del modello, non un giro attraverso lo stato locale di ogni componente.

La libreria usa comunque React normalmente: sono componenti React 18/19 ordinari, renderizzati da React, con hook e context dove l'implementazione ne ha bisogno. La differenza è dove risiede la fonte di verità. Il modello di render di React non cambia; i componenti si iscrivono esplicitamente ai percorsi e si aggiornano solo quando i percorsi che interessano cambiano.

Questo rende anche il modello facile da testare. Puoi modificarlo, chiamare un validatore e verificare il risultato senza montare un albero di componenti.

## 04 — DSLilize

Se i dati sono lo stato, la domanda successiva è naturale: perché la pagina stessa dovrebbe essere JSX cablato a mano?

HX fornisce un secondo pacchetto, `@hxbl/page`, che descrive una pagina come un **albero leggibile di dati semplici**. Una pagina assomiglia alla pagina:

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

Gli stessi nomi che conosci già dalla libreria di componenti — `$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change` — funzionano a livello di albero. I costruttori restituiscono oggetti semplici e non renderizzano mai nulla da soli. Il runtime valida l'albero e lo renderizza tramite gli stessi componenti reali di `@hxbl/components`.

"DSLilize" è il verbo che usiamo per questo: trasformare una pagina in una descrizione leggibile e serializzabile. È ancora TypeScript, ancora controllato dal compilatore, ancora React sotto il cofano — ma il livello di composizione sono dati.

Perché è importante?

- **La pagina si legge come il risultato.** Layout, campi, tabelle e azioni sono visibili in un unico albero indentato invece di essere sparsi nei file dei componenti.
- **L'intera pagina condivide un modello.** Binding, validazione, stati reattivi e azioni ereditano dalla radice.
- **È ispezionabile come dato.** Poiché l'albero è fatto di oggetti semplici, gli strumenti possono percorrerlo, validarlo o generarlo.
- **È progettato per essere letto da strumenti.** Poiché l'albero è dati semplici, può essere ispezionato, validato, serializzato o generato — anche da un agente AI. La sezione successiva spiega come funziona.

Non sosteniamo che ogni applicazione debba scrivere le pagine come alberi. `@hxbl/components` resta una normale libreria di componenti React e il DSL ha una via di fuga (`hxc` / `rc`) per qualsiasi componente React o tag nativo. Ma per pagine aziendali ricche di form e tabelle, descrivere la pagina come dati rimuove un altro strato di colla.

## Dal designer o BA alla produzione, senza riscritture

Uno dei passaggi più costosi in un team di sviluppo aziendale avviene tra chi comprende la pagina di business e chi la implementa.

Un business analyst o un designer sa cosa deve contenere la schermata dell'ordine: quali campi stanno insieme, quali sono di sola lettura dopo l'invio, come la tabella si posiziona sotto il form, quale azione apre una finestra di conferma, quale messaggio di validazione appare quando il nome del cliente è troppo corto. Lo esprime in un ticket, in una cornice Figma, in un foglio di calcolo o in una riunione. Poi uno sviluppatore lo traduce in React: albero di componenti, stato, gestori, validazione, overlay. I requisiti cambiano, la cornice Figma cambia, il ticket viene aggiornato — e l'implementazione React viene tradotta di nuovo. Ogni passaggio di traduzione perde dettagli, e le persone a cui stanno a cuore le regole di business non possono leggere il codice in cui quelle regole vivono.

HX cambia il mezzo di questo passaggio.

Poiché una pagina è un albero semplice di nodi documentati, un designer o un BA può descriverla direttamente — a mano, modificando un artefatto JSON di design o con un assistente AI che legge il vocabolario fornito. Lavorano con gli stessi concetti che usa l'implementazione: `flex.vertical`, `grid.c12`, `input` con `$label`, `table` con definizioni di colonne, un `button` i cui `$events` aprono una finestra di dialogo. Il risultato non è un mockup da riscrivere in seguito. È una descrizione leggibile della pagina che esprime già struttura, etichette, layout e intento di interazione.

Poi lo sviluppatore prende lo stesso albero e lo approfondisce sul posto:

- collega un `$model` alla radice e aggiunge i percorsi `$field`;
- aggiunge la validazione `$check`, le regole `$visible` / `$disabled` / `$readonly` e i monitor `$change`;
- collega gestori di eventi reali tramite `$events` e l'API `context` (`overlay`, `checks`, `language`, `theme`);
- sostituisce le opzioni segnaposto con sorgenti dinamiche, collega la paginazione, cabla overlay e toast;
- aggiunge vie di fuga `hxc` / `rc` dove serve un componente React personalizzato.

Niente viene buttato via tra le due fasi. Il diff tra "la descrizione del BA" e "la pagina di produzione" è la logica di business stessa — binding, validazione, gestori, dati — non una riscrittura da un artefatto visivo a un modello di programmazione diverso. Un designer può ancora leggere l'albero quando lo sviluppatore ha finito. Un BA può rivedere se la regola che ha chiesto è effettivamente dove intendeva che fosse. Quando i requisiti cambiano, il cambiamento avviene in un unico punto leggibile, e `validatePage(tree)` segnala gli errori strutturali con i percorsi esatti dei nodi prima che qualcuno apra un browser.

Questa divisione del lavoro non riguarda la sostituzione di designer o sviluppatori. I designer possiedono ancora il design visivo, le sfumature dell'interazione e i design system; gli sviluppatori possiedono ancora architettura, flusso dei dati, prestazioni e qualità di produzione. Ciò che scompare è lo strato di traduzione con perdite tra "cosa significa la pagina" e "cos'è la pagina". L'albero della pagina è entrambe le cose. È questa la parte che mancava a molti team aziendali: una descrizione condivisa ed eseguibile della schermata che sopravvive al passaggio dal linguaggio di business al codice di produzione.


## Orientato all'AI per progettazione

Molte librerie stanno ora aggiungendo "supporto AI" come sottile involucro: un prompt, una pagina di documentazione, magari un server MCP. HX tratta gli agenti AI come consumatori di prima classe della stessa architettura, perché le quattro idee precedenti producono già qualcosa con cui gli agenti sono insolitamente bravi a lavorare: **un vocabolario finito e un albero di dati che può essere validato prima di essere renderizzato.**

Il livello rivolto all'AI è fornito all'interno di `@hxbl/page` come singolo asset JSON, esportato in `@hxbl/page/ai/vocabulary.json`. Non è documentazione in prosa generata a posteriori; è il contratto su cui i test verificano. Contiene:

- **`nodes`** — ogni nodo di pagina e le sue factory esatte, campi, tipi, valori predefiniti, regole di validazione e regole di contenuto.
- **`guide`** — come leggere l'albero: forma dei nodi, gruppi DOM, propagazione di `$model`, modelli di overlay e riferimenti.
- **`patterns`** — ricette orientate ai compiti ("quando ti serve X, combina i nodi così"), incluso il flusso end-to-end da una richiesta utente a una pagina verificata: calibrare il pubblico, porre domande chiarificatrici con valori predefiniti, scrivere prima un design JSON strutturato, derivare il modello ERO e l'albero della pagina, coprire stati di caricamento/vuoto/errore e accessibilità, poi verificare visivamente il risultato renderizzato in un browser.
- **`reference`** — materiale di consultazione esatto: token, metriche di spaziatura, regole di griglia, semantica dei campi, regole del modello dati, i18n, temi, comportamento del runtime e API native dell'host.
- **`page_examples`** — esempi completi che abbinano un design JSON strutturato al DSL di pagina validato per pagine di elenco, dettaglio/modifica, creazione su form e dashboard.
- **`skill_materialization`** — indicazioni per trasformare pattern e voci di riferimento in skill del progetto host.

Insieme a ciò, il pacchetto fornisce una checklist `AGENTS.md` che indica all'agente di leggere prima il vocabolario, elenca gli errori più facili da commettere (`gridColumnSpan` solo sui figli diretti della griglia, oggetti monitor per `$visible`/`$disabled` basati sul modello, regole di `valueFormat` per data/ora, `hxc` vs `rc` e così via) e documenta come verificare una pagina.

Perché funziona meglio che dare a un agente una grande libreria di componenti e sperare?

1. **La grammatica è chiusa ed esplicita.** Un agente non deve indovinare se una prop è `paddingY` o `paddingT`, se un valore è un token o un numero di pixel, o quali attributi `data-hx-*` siano gestiti dalla libreria. Il vocabolario elenca i campi accettati e i valori validi per ogni nodo.
2. **Le pagine sono serializzabili.** Poiché una pagina è un albero di oggetti semplici, un agente può produrre un design JSON strutturato, poi trasformarlo in un albero di pagina, validarlo e spiegare le sue scelte. La forma sullo schermo resta la forma nei dati.
3. **Gli errori sono strutturati, non eccezioni.** `validatePage(tree)` restituisce un collector il cui `.result()` produce `{valid, errors}`; `renderPage` / `renderRoot` renderizzano un elenco numerato `Path=..., Message=...` quando un albero non è valido, invece di lasciare l'agente con una schermata vuota o uno stack trace. La validazione è attiva per impostazione predefinita fuori dalla produzione e può essere attivata/disattivata esplicitamente.
4. **Il runtime rimanda gli agenti alla fonte di verità.** Ogni validazione o render registra un messaggio di guida solo per sviluppo che punta al vocabolario e alla guida per agenti (configurabile tramite `configHxPageAiGuidance`), così un agente può scoprire il contratto da una pagina che fallisce invece di cercare su internet.
5. **Il vocabolario è testato, non aspirazionale.** `test/ai-spec.test.ts` verifica che le tabelle dei campi, i campi condivisi e i gruppi DOM restino sincronizzati con i nodi del runtime e che ogni pattern sia ben formato. Lo standard di accettazione è esplicito: un agente deve poter usare correttamente ogni nodo, scoprire le capacità native, comporre pagine senza tentativi ed errori e seguire il flusso di consegna dal solo `vocabulary.json`.

Il binding funziona nella stessa direzione. `$model` e `$field` sono stringhe che portano percorsi in un oggetto semplice (`order.customer`, `items.[0].quantity`), quindi un agente può leggere e scrivere lo stesso modello con normali operazioni JSON, e ogni componente collegato a un percorso si aggiorna da solo. Il vocabolario condiviso tra `@hxbl/components`, `@hxbl/data` e `@hxbl/page` significa che un agente impara le regole una volta e le applica a input, tabelle, selettori, contenitori di layout e overlay allo stesso modo.

Questo non significa che le pagine HX siano "generate dall'AI" o che un agente sostituisca lo sviluppatore. Significa che la libreria espone un contratto leggibile dalla macchina, validazione deterministica e un piccolo insieme di primitive componibili invece di nascondere il comportamento dietro convenzioni implicite dei componenti. È utile anche per gli umani che leggono un codice sconosciuto — lo stesso vocabolario che permette a un agente di costruire correttamente una pagina è ciò che rende l'albero della pagina leggibile a un nuovo compagno di squadra.


## Stile senza combattimenti

Lo stato di React non è l'unico punto in cui le librerie di componenti creano attrito. L'altro è lo stile.

HX non usa CSS-in-JS. I componenti renderizzano DOM semplice ed espongono la propria superficie di stile tramite attributi `data-hx-*`:

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

Anche lo stato come hover, focus, active, disabled e checked è un attributo, quindi il CSS reagisce allo stato in modo nativo — la stessa regola copre il focus del mouse e il focus da tastiera.

Altre due decisioni rendono le personalizzazioni noiose:

- **Proprietà personalizzate per slot.** Ogni valore visivo è una proprietà personalizzata `--hx-*`. Riprogettare lo stile di solito significa ridefinire un token o uno slot (`--hx-button-font-family`, `--hx-bg-color-this-default`) invece di combattere una catena di specificità.
- **Un unico cascade layer.** Ogni foglio di stile HX vive in `@layer hx`. Il CSS dell'applicazione non stratificato vince sempre indipendentemente dalla specificità — niente `!important`, niente trucchi `:where()`, niente corsa agli armamenti al momento della generazione del codice.

La libreria azzera solo ciò che possiede: `box-sizing` e `position: relative` sono limitati a `[data-hx-root]` / `[data-hx-portal-root]`, e il reset di `html` / `body` è opt-in. Inserire HX in un'app esistente non può modificare silenziosamente il box model della pagina host.

Queste scelte fanno parte dell'API. Se preferisci prop `sx` e oggetti di stile a runtime, HX ti sembrerà prescrittivo e di basso livello. Se preferisci CSS prevedibile che puoi leggere nei devtools, sarà un sollievo.

## Cosa c'è nella confezione

Lo stack attualmente fornisce tre pacchetti:

- **`@hxbl/data`** — il modello reattivo con eventi di cambiamento indirizzati per percorso e senza dipendenze a runtime.
- **`@hxbl/components`** — componenti React: input e input formattati, checkbox e radio, select, un selettore data-ora multi-calendario, bottoni e barre di azioni, primitive di layout, pannelli, schede, tabelle e paginazione, overlay (dialog, drawer, alert, toast, popup), upload, tooltip, hook e utilità. Circa 35 componenti, tutti con lo stesso vocabolario di prop, attributi `data-hx-*` e cascade layer.
- **`@hxbl/page`** — il DSL di pagina, la validazione a runtime, gli overlay e i costruttori di layout, più il vocabolario AI.

Alcune funzionalità meritano una menzione speciale:

- **Selettore data-ora multi-calendario.** Oltre al calendario gregoriano, il selettore supporta provider di calendario come l'era giapponese, il calendario buddhista, cinese, ebraico, etiope, islamico e persiano, con intestazioni, nomi dei mesi e gestione delle ere per calendario. Ogni provider viene abilitato esplicitamente e la navigazione da tastiera e con il puntatore condividono un unico stato di evidenziazione, così il mouse non ha mai un percorso di interazione che manca alla tastiera.
- **Tabelle collegate al modello.** Array di righe, definizioni di colonne e celle si collegano tramite lo stesso meccanismo `$field` degli input. Modificare un campo in un form e visualizzarlo in un altro pannello o tabella non richiede codice di sincronizzazione.
- **Token di design tipizzati.** Le prop usano unioni di token (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) che corrispondono 1:1 a proprietà personalizzate CSS. I valori in pixel ad hoc passano da `style`, non dall'API dei token.
- **Canali di eventi con ambito di provider.** Popup, select, selettori, upload e azioni comunicano internamente tramite emitter di eventi con ambito invece di sollevare lo stato a un provider radice.

## I compromessi

HX non è un sostituto diretto di una libreria di componenti controllati, e non cerca di esserlo. Adottarlo significa adottare le sue opinioni:

- **Il modello è prescrittivo.** HX fornisce il proprio livello dati e il proprio stile di binding. Se la tua applicazione ha già un contenitore di stato che adori, HX non vi si collega come farebbe una libreria di form.
- **Il modello vive fuori dal ciclo di render di React.** Modificare il modello non ri-renderizza l'albero da solo; i componenti si iscrivono esplicitamente ai percorsi. È questo che rende gli aggiornamenti mirati e la logica testabile, ma è un modello mentale diverso da `useState`.
- **Il CSS fa parte dell'API.** Riprogettare lo stile significa scrivere CSS contro attributi e proprietà personalizzate documentati. Non c'è una prop di stile JavaScript su cui ripiegare.
- **L'ecosistema è giovane.** HX è alla versione 0.1.x. La superficie dei componenti è sostanziale, ma la community e le integrazioni di terze parti si stanno ancora formando.
- **È uno stack completo, non un pacchetto di widget.** Le quattro idee sono più utili insieme che separatamente. Se ti serve solo un bottone, un ecosistema più ampio può essere la scelta migliore.

Anche la licenza merita una lettura prima di adottarlo: l'uso non commerciale è concesso secondo i termini MIT, mentre l'uso commerciale richiede registrazione e certificazione gratuite per progetto. La registrazione commerciale è gratuita; vedi il file `LICENSE` del repository per i termini esatti.

## A chi è rivolto?

HX è costruito per team che scrivono applicazioni interne ricche di dati in React: gestione ordini, form back-office, tabelle configurabili, flussi multi-step e pagine che combinano modello, validazione, azioni e overlay. È anche un esperimento su come appare una libreria di componenti quando livello dati, contratto di binding e descrizione della pagina sono progettati insieme invece di essere aggiunti a posteriori in tre librerie separate.

È anche per team in cui designer, business analyst e sviluppatori devono lavorare sulla stessa pagina aziendale: l'albero della pagina è leggibile da tutti e tre, e lo sviluppatore può approfondire ciò che il BA o il designer ha descritto invece di ricominciare da uno screenshot.

Se hai mai copiato un record nello stato di React solo perché un form potesse modificarlo, scritto un `useEffect` per disabilitare un bottone in base a un campo o combattuto con `!important` per riprogettare lo stile di un componente di terze parti, vale la pena dare un'occhiata a HX.

## Link

- **Landing page:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentazione:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (componenti):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (page DSL):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
