# Vocabolario AI

**Agenti AI: leggete `@hxbl/page/ai/vocabulary.json` (installato in
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) prima di scrivere, rivedere o correggere
codice di pagina, e seguite la checklist del flusso di lavoro in `AGENTS.md` del pacchetto.** Quando la guida AI è abilitata, il runtime registra un messaggio di guida che rimanda al vocabolario a ogni validazione o render.

Il vocabolario della pagina è fornito come asset JSON semplice:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

È disponibile senza eseguire la libreria e senza dipendere dagli export a runtime. Il JSON è l'unico artefatto AI: nulla del vocabolario viene esportato a runtime.

## Forma del manifest

| Campo | Contenuto |
| --- | --- |
| `version` | Versione del pacchetto che ha prodotto il manifest. |
| `description` | Riepilogo in un paragrafo del DSL. |
| `guide` | Come leggere il file: regole dell'albero, grafia dei nodi, gruppi DOM e tooltip, gestione degli elementi, ricerca dei tipi, applicabilità delle prop condivise, omissione dei valori predefiniti, modelli di overlay e l'array `patterns`. |
| `example` | Un'espressione di pagina completa e valida. |
| `nodes` | Una voce per tipo di nodo, in ordine di registrazione. |
| `wrap_nodes` | Wrapper a livello di pagina (`page.flex`, `page.grid`) e le loro factory. |
| `types` | Nomi di tipo condivisi (`HxGap`, `HxColor`, `HxGridColumns`, ...) con i loro valori ammessi. |
| `bases` | Per tipo di elemento renderizzato: nomi di `attrs` pass-through e nomi di gestori `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Righe del catalogo dei nodi (`area`, `node`, `role`). |
| `composition` | Export solo di composizione e i loro ruoli. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Quattro esempi completi di pagina da JSON `design` -> `dsl` (elenco, dettaglio/modifica, form di creazione, dashboard). |
| `skill_materialization` | Indicazioni per materializzare pattern/reference in skill del progetto host. |

Ogni voce di `nodes` ha:

- `type` — il discriminatore `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — il ruolo del nodo in una frase.
- `element` — chiave in `bases` che nomina attributi ed eventi dell'elemento renderizzato; i nodi che renderizzano componenti arbitrari (come `rc`) lo omettono e documentano i propri campi.
- `fields` — l'elenco dei campi del nodo. Ogni campo porta esattamente uno tra `required: true` o `optional: true`, più `type`, facoltativamente `values` (valori letterali ammessi), `default`, `defaultConfig` e `description`.
- `authoring` — come il nodo viene scritto nel codice:
  - `factories` — nomi di costruttori/factory (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — convenzione di chiamata e argomenti obbligatori.
  - `notes` — regole delle varianti e sfumature dei componenti.
  - `wraps` — nome della voce di `wrap_nodes` che si applica a questo nodo, se presente.
  - `examples` — lo stesso nodo dalla chiamata minima a quella completa, in ordine.

I campi senza un `type` elencato usano la stringa descritta da `type`; quando `type` corrisponde a una chiave sotto `types`, quella voce elenca i valori ammessi. Un `default` è il valore usato quando il campo è omesso, e `defaultConfig` nomina la voce `configHx*` / `HxSettings` che può sovrascrivere quel valore predefinito. Ometti i campi il cui valore effettivo è uguale al valore predefinito.

## Regole di lettura

Regole chiave nel campo `guide`:

- Una pagina è un unico nodo radice: `$hx-flex` o `$hx-grid`. I nodi sono oggetti con `$nodeType` e i campi elencati sotto `nodes`; i figli si annidano tramite `$children`, sempre scritto per ultimo. I contenitori sono `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` e `drawer`; `tabs` e `table` portano invece contenuto di pagina annidato nei propri campi.
- I costruttori accettano prima le opzioni del padre e per ultimi i figli; ciascuna parte può essere omessa dove valida. Le factory con contenuto in prima posizione mantengono l'ordine dei campi (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). I nodi JSON semplici usano `$nodeType` e `$children`, mai `type`/`children`.
- I valori di contenuto in `$children` e negli slot di contenuto accettano stringhe non vuote, numeri, elementi React, nodi di pagina o array; stringhe vuote, `null`, booleani e oggetti semplici vengono rifiutati. Gli elementi React passano invariati e non vengono tradotti o serializzati. I nodi di contenuto delle celle di tabella ricevono la riga come `$model`, mentre i nodi di titolo di intestazione/ordinamento/filtro della tabella non ereditano il modello della tabella.
- Estensione di stile e layout: solo prop di token (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, colonne della griglia 12/15/16); `paddingY` è ombreggiato su flex/grid/box (usa `paddingT`+`paddingB`); i valori esatti usano gli slot `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) o CSS non stratificato; margini numerici da -10 a 10px tramite `$attrs` `data-hx-margin-t/r/b/l`; il posizionamento nella griglia è 1-based da 1 a 16 sui figli diretti di HxGrid con `gridColumnSpan` esplicito.
- Integrazione host: il riferimento `api.json` copre lo stack HxRoot/provider, HxSettings/configHx*, gli hook esportati, le utilità, i plugin dei provider di calendario e i componenti di selezione delle tabelle; non affidarti a documentazione o sorgenti esterni.
- Consegna end-to-end: segui `spec-or-chat-to-page-delivery-workflow` (calibrare il pubblico -> chiarire con valori predefiniti -> design JSON -> implementare -> validare -> verifica visiva -> consegnare con le ipotesi).
- Le prop dei componenti stanno al livello superiore. `$attrs`, `$style`, `$events` e `$tooltip` sono tenuti separati. `$attrs` accetta un oggetto (incluse funzioni reattive `data-*` e l'array `emptyValued`) o un array di stringhe con nomi di flag a stringa vuota; i nomi di attributi ed eventi disponibili provengono da `bases[element]`. I componenti generano i propri attributi `data-hx-*`; quelli sono gestiti internamente e non devono essere scritti tramite `$attrs`.
- I campi con prefisso `$` si collegano al modello reattivo: `$model` è l'oggetto, `$field` il percorso; `$visible`, `$disabled` e `$readonly` accettano le forme booleana, funzione o monitor; `$change` accetta regole che restituiscono `'repaint'`; `$check` è una regola di validazione con `on`, `handle` e `scopes` facoltativo; `$label`/`$labelTooltip`/`$labelBox` renderizzano tramite `HxWithLabel`.
- `$model` si propaga attraverso i contenitori `flex`, `grid`, `box`, `panel`, `tabs` e `basic` (risolvendo prima il `$field` del contenitore stesso); i nodi discendenti possono omettere `$model`. Un `$model` esplicito sul figlio sovrascrive l'ereditarietà. Il contenuto degli overlay riceve il modello passato a `context.overlay.show(id, model)`.
- Le prop condivise vengono applicate selettivamente per nodo. Controlla i `fields` del nodo stesso; non presumere che una prop comune esista su ogni nodo.
- I nodi overlay sono modelli registrati con un `id` univoco. Le scorciatoie con handle con nome usano il nome del metodo come id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); le chiamate dirette ai preset richiedono un `id` esplicito. Attiva con `context.overlay.show(id, model)`; nascondi con `context.overlay.hide(instanceHandle, callback?)` o `findClosestHxOverlayInstance(context)?.hide(...)` dentro il contenuto dell'overlay.
- I gestori di eventi e le funzioni delle prop `$` sono codice, non JSON. I gestori ricevono `(event, model, context)`.
- Gli stili specifici di scenario sono hook `data-hx-*` opt-in passati tramite `$attrs` (ad esempio `data-hx-label-input-embed` con `data-hx-label-input-prefix`/`-suffix` e `data-hx-label-svg-icon`); vedi il pattern `scenario-specific-style-hooks`.
- Runtime: importa `@hxbl/components/hx-components.css` una volta nel punto di ingresso dell'app. `validatePage(tree)` restituisce un collector; chiama `.result()` per ottenere `{valid, errors}`. `renderRoot` avvolge in `HxRoot`, `renderPage` renderizza senza, e gli alberi non validi restituiscono un elemento di errore `<pre>`. La validazione e il messaggio di console di guida AI `[hx-page]` sono attivi in sviluppo e disattivati in produzione e sovrascrivibili con `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` ripristina il valore predefinito); vedi l'argomento di riferimento `runtime`.
- Non inventare campi che non sono elencati. Nel codice, costruisci i nodi con una delle `authoring.factories` usando `authoring.call`; come JSON semplice, emetti direttamente gli oggetti nodo con `$nodeType`.

## Pattern consigliati

`patterns` elenca le capacità native HX con esempi concreti. Le voci sono:

| Pattern | Quando usarlo |
| --- | --- |
| `reactive-model-and-inherited-binding` | Costruire form o pagine modificabili che leggono e scrivono dati applicativi reattivi. |
| `native-check-validation-and-label-wrapper` | Un campo di form ha bisogno di un'etichetta, indicatore/tooltip di obbligatorietà e messaggi di validazione inline. |
| `form-value-conversion-and-commit` | I valori memorizzati nel modello hanno una forma diversa dai valori visualizzati nel controllo, oppure i controlli richiedono tempi di commit personalizzati. |
| `form-submit-and-check-dispatch` | Inviare un form, salvare un overlay o eseguire un passaggio di validazione con ambito dopo aver collegato i campi con $check. |
| `reactive-visibility-disabled-readonly` | Campi, sezioni o azioni dipendono da altri valori del modello senza rimontare i componenti. |
| `native-tooltip-and-label-tooltip` | Spiegare un controllo o un'annotazione al passaggio del mouse. |
| `overlay-templates-and-context` | Mostrare dialoghi, drawer, conferme, avvisi o toast. |
| `data-table-with-criteria` | Renderizzare elenchi con ordinamento, filtraggio, ricerca fuzzy, paginazione o azioni di piè di pagina. |
| `table-nested-and-group-rows` | Una tabella richiede righe di dettaglio espandibili sotto le righe dati, righe di riepilogo/gruppo o colonne fisse. |
| `table-inline-add-and-bulk-removal` | Una tabella richiede creazione inline di righe o rimozione multipla integrata con checkbox di selezione delle righe. |
| `dynamic-option-controls` | Select, multi-select, checkbox/radio raggruppati o etichetta di opzione di sola lettura richiedono opzioni statiche, asincrone o dipendenti. |
| `layout-containers-and-model-propagation` | Comporre card, sezioni di pagina, griglie o form a schede. |
| `native-dom-groups-and-events` | Un nodo richiede attributi HTML, CSS inline, gestori di eventi DOM o attributi data-* reattivi. |
| `content-slots-and-react-nodes` | Riempire figli, etichette, celle di tabella, schede, opzioni, tooltip o contenuto del piè di pagina con testo semplice, numeri, elementi React o nodi di pagina annidati. |
| `scenario-specific-style-hooks` | Un input richiede etichette o icone embedded di prefisso/suffisso, o un altro stile visivo data-hx-* specifico di scenario. |
| `upload-format-and-datetime-fields` | Raccogliere file, numeri/interi/data-ora formattati o valori di calendario. |
| `grid-layout-containers` | Scegliere come posizionare i figli all'interno di contenitori basati su griglia (HxGrid, corpo di panel, corpo di tabs, tabelle e contenitori non grid). |
| `grid-column-span-defaults` | Posizionare figli all'interno di una griglia, del corpo di un pannello, del corpo di tabs o della radice della griglia di pagina. |
| `layout-spacing-and-extension` | Scegliere valori di margine/padding/gap, sovrascrivere la spaziatura esatta o estendere il sistema di token/slot predefinito senza rompere il layout. |
| `grid-rows-columns-and-cell-placement` | Posizionare celle su righe/colonne specifiche della griglia, estendere righe o correggere righe/colonne del layout che collassano o vanno in overflow. |
| `plain-text-props-not-label-nodes` | Passare testo statico a prop di componenti che accettano contenuto di pagina, o impostare intestazioni di panel/tabs, segnaposto, messaggi e chiavi di tabella/paginazione. |
| `table-row-actions-and-row-height` | Inserire azioni o bottoni nelle celle del corpo di una tabella, usare contenuto di piè di pagina personalizzato o desiderare righe di tabella più alte. |
| `tabs-header-plain-text` | Definire intestazioni di schede, soprattutto con icone o etichette personalizzate. |
| `reactive-model-reads-and-repaint` | Modificare un modello reattivo dai gestori di eventi, commutare flag che influenzano altri campi o visualizzare un valore derivato da un campo del modello. |
| `explicit-vertical-padding` | Aggiungere padding o spaziatura verticale a un contenitore flex/grid/box/panel/actions o a un altro nodo HX. |
| `actions-popup-width` | Usare un menu a discesa actions come figlio autonomo di un contenitore block (box, corpo di panel in block, flusso block della pagina) anziché dentro una riga flex. |
| `page-visual-composition` | Comporre una pagina o una vetrina realistica affinché assomigli a una schermata di prodotto anziché a un harness di test dei componenti. |
| `layout-tokens-and-component-metrics` | Scegliere dimensioni, spazi, padding, altezze di righe/intestazioni, larghezze dei popup e allineamenti predefiniti per pagine reali. |
| `ero-model-path-and-array-gotchas` | Collegare e modificare modelli reattivi ERO, iscriversi ai cambiamenti e lavorare con array o percorsi annidati. |
| `page-initializer-and-states` | Avviare una pagina che richiede autorizzazione, parametri di pagina o un modello asincrono prima del render e gestire gli stati di caricamento/errore al confine della pagina. |
| `runtime-validation-and-render-config` | Validare un albero generato, montare una pagina in un'app o attivare/disattivare la validazione di pagina e la guida AI in sviluppo o produzione. |
| `host-settings-and-extension-apis` | Configurare globalmente i valori predefiniti HX, avvolgere l'app host con HxRoot o costruire componenti React/nodi personalizzati dell'host con hook e utilità esportati. |
| `panel-layout-and-collapse` | Costruire sezioni comprimibili o contenitori simili a card con HxPanel. |
| `tabs-layout-and-body-container` | Comporre pagine a schede e controllare dimensioni e layout di intestazione/corpo delle schede. |
| `table-layout-metrics-and-columns` | Rifinire dimensioni della tabella, larghezze delle colonne, scorrimento, intestazioni, indice di riga o layout del piè di pagina. |
| `form-control-sizing-and-commit` | Disporre form e rifinire dimensioni, segnaposto e tempi di commit di input/select/data-ora/checkbox/radio. |
| `overlay-and-popup-sizing` | Dimensionare dialoghi, drawer, avvisi, toast, popup di azioni/select e tooltip e gestire il focus degli overlay. |
| `keyboard-and-focus-behavior` | Progettare form, menu, schede, paginazione o overlay con comportamento prevedibile da tastiera e focus. |
| `upload-io-and-validation` | Costruire controlli di upload di file con validazione, avanzamento, retry e anteprima. |
| `date-time-formats-and-calendars` | Costruire campi data, ora o data-ora con formati, calendari localizzati o validazione. |
| `styling-tokens-slots-and-rtl` | Sovrascrivere l'aspetto dei componenti, usare token o costruire pagine RTL/tema-aware. |
| `enterprise-page-shell-and-breadcrumbs` | Progettare una pagina aziendale interna che richiede titolo di pagina, navigazione breadcrumb, pannelli di contenuto e chrome di pagina coerente. |
| `enterprise-layout-columns-and-panels` | Disporre un form aziendale, una pagina di dettaglio o una dashboard con campi su 3 o 4 colonne e più pannelli raggruppati. |
| `sticky-bottom-action-bar` | Un form, una pagina di dettaglio o di modifica richiede azioni primarie e secondarie fissate in fondo alla viewport o al contenitore scorrevole. |
| `spec-or-chat-to-page-delivery-workflow` | Trasformare una specifica scritta, una user story o una richiesta informale in chat in una pagina HX finita — il playbook di livello superiore che compone gli altri pattern di flusso di lavoro e DSL. |
| `audience-and-background-calibration` | All'inizio di qualsiasi conversazione di progettazione di pagina o di assistenza al codice, prima di porre domande sui requisiti o proporre un layout. |
| `spec-to-design-json-first` | Iniziare una nuova pagina da una specifica di prodotto, una user story, una descrizione di screenshot o un contratto API. |
| `design-discovery-qa` | I requisiti sono brevi o ambigui; chiedi prima di fissare il design della pagina, la struttura JSON e la UI. |
| `loading-empty-error-no-permission-states` | Assicurare che una pagina gestisca gli stati di caricamento, vuoto, errore e mancanza di permessi invece del solo percorso felice. |
| `responsive-narrow-layout-without-breakpoints` | Rendere una pagina aziendale utilizzabile su host stretti o incorporati quando il DSL non ha prop di breakpoint. |
| `accessibility-labels-focus-keyboard` | Progettare form, toolbar, overlay e tabelle che devono essere utilizzabili da tastiera e tecnologie assistive. |
| `destructive-confirmation-and-feedback` | Una pagina ha azioni rischiose come eliminare, disabilitare, ripristinare, inviare o simili che richiedono conferma e feedback chiaro di successo/errore. |
| `list-page-toolbar-filters-and-bulk-actions` | Costruire una pagina aziendale di elenco/tabella con filtri, ordinamento, ricerca, paginazione, azioni di riga e rimozione multipla sicura. |
| `visual-verification-loop` | Dopo aver generato o modificato una pagina, prima di dire all'utente che è finita. |
| `i18n-setup-and-language-switching` | Costruire una pagina che deve mostrare più lingue e consentire agli utenti di cambiare lingua a runtime. |
| `theme-switching-and-built-in-skins` | Supportare temi chiari, scuri, che seguono il sistema o skin personalizzate in una pagina applicativa. |
| `custom-skin-token-overrides` | Creare un tema con brand, una skin personalizzata o riprogettare lo stile di una regione della pagina senza scrivere CSS specifico dei componenti. |
| `realistic-showcase-story` | Costruire una demo unificata o uno scenario Storybook che eserciti l'intero catalogo. |
| `escape-hatch-hxc-and-rc` | Un componente HX non ha ancora un costruttore semantico di pagina, oppure una pagina richiede un componente React standard o un tag nativo nell'albero. |
| `custom-page-node-registration` | Un progetto host richiede un tipo di nodo di pagina personalizzato con validazione e render propri oltre a hxc e rc. |
| `page-testing-and-verification` | Scrivere test unitari, di integrazione o smoke test di story per pagine costruite con @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage segnala nodi non validi o renderPage/renderRoot restituisce l'elemento di errore `<pre>` invece della pagina. |
| `static-page-files-and-separated-functions` | Strutturare i file sorgente di una pagina: mantenere statici layout, funzioni locali della pagina e chiamate remote, separati per pagina. |

L'`example` di ogni pattern è una scelta di codice compatta che mostra la combinazione consigliata.

## Da dove proviene il vocabolario

La directory `ai/` è il livello rivolto all'AI di `@hxbl/page`. Vive fuori da `src` perché non fa parte del runtime del pacchetto; la build la scrive in `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (solo `vocabulary.json` viene pubblicato sotto `dist/ai/`). La radice del pacchetto fornisce anche `AGENTS.md` e una sezione `For AI agents` nel README che punta al vocabolario.

| Percorso | Scopo |
| --- | --- |
| `ai/types.ts` | Contratto del manifest: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Helper per le voci di tabella dei campi facoltativi e obbligatori. |
| `ai/registry.ts` | Registro delle specifiche (`registerNodeSpec`, `nodeSpecs`) che rispecchia il registro dei nodi del runtime. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Quattro esempi completi di pagina da design JSON -> DSL. |
| `ai/spec/base.ts` | Basi degli elementi e valori di tipo condivisi (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Descrizioni dei campi condivisi (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, prop di dimensione/spaziatura/cella, gruppi DOM, tooltip, campi with-check e with-label). |
| `ai/spec/groups.ts` | Gruppi condivisi di nomi di campi comuni, così ogni nodo dichiara esattamente il blocco condiviso che il suo componente accetta. |
| `ai/builder/std.ts` | `composeFields` e `markRequired` assemblano l'elenco dei campi di un nodo. |
| `ai/components/<name>/` | Una directory per nodo: `fields.ts` è la tabella dei campi mantenuta a mano; `builder.ts` documenta e registra il suo `NodeSpec`; `index.ts` riesporta entrambi. |
| `ai/components/index.ts` | Un namespace per nodo nell'ordine di registrazione del vocabolario. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Note di authoring per il livello AI (non copiato in `dist/`). |
| `AGENTS.md` | Guida di ingresso per agenti AI alla radice del pacchetto, fornita con il pacchetto. |

Ogni nodo accetta tre tipi di campi:

- **Prop dei componenti** — tabelle di campi mantenute a mano, riviste come codice e tenute sincronizzate con i tipi delle prop dei componenti. Quando una prop di un componente cambia, aggiorna il suo `fields.ts` nella stessa modifica.
- **Prop Hx condivise e gruppi DOM** — descritti una volta in `ai/spec/common.ts`; la tabella dei campi del nodo elenca quali nomi condivisi eredita tramite i gruppi.
- **Semantica di authoring** — scritta per nodo in `ai/components/<name>/builder.ts`: descrizione, riferimento all'elemento, elenco di factory, firma di chiamata, note ed esempi ordinati.

`test/ai-spec.test.ts` verifica che l'elenco dei campi di ogni nodo copra esattamente i suoi campi più le voci condivise — nulla di mancante, nulla di extra — e che obbligatorio/facoltativo restino mutuamente esclusivi, ogni base di elemento esista e ogni pattern di utilizzo sia ben formato. `test/acceptance.test.ts` verifica che ogni nodo abbia fixture di costruzione/render, che ogni campo rifiuti un valore non valido con un errore che nomina il campo e che le prop condivise visive/reattive renderizzino i propri attributi data.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
