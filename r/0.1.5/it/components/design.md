# Progettazione dei componenti

Questa pagina parla di come `@hxbl/components` è **ingegnerizzato come codice** — i pattern ricorrenti dietro ogni componente — e dei vantaggi che quei pattern portano. Non riguarda il design visivo (vedi [Concetti comuni](/components/common) per i token di stile e il riferimento [Attributi data](/components/data-attributes)). Una volta comprese le nove idee seguenti, i ~35 componenti sembrano un unico sistema invece di un mucchio di widget.

---

## 1. Tipi di prop componibili — un'API ovunque

I componenti non ridefiniscono mai due volte lo stesso concetto. Un piccolo insieme di interfacce condivise è composto in `src/types/`:

- `HxStdProps` = `$visible` + prop di cambiamento; `HxEditProps` aggiunge `$disabled`; `HxEditSingleFieldProps` aggiunge `$model`/`$field`.
- I componenti che *possono* portare un modello usano `HxComponentMightHaveDataProps` (`$model` facoltativo) o `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` facoltativi) invece di dichiarare le prop inline; i contenitori di layout (box/flex/grid/panel/tabs), label, button, separator, actions e le prop pass-through di tooltip/toast compongono tutte queste interfacce.
- `HxCommonProps<ExDAT, T>` raggruppa le prop di larghezza/altezza, padding/margin, bordo, cella flex e cella grid **più** una firma di indice tipizzata per il pass-through `data-hx-*`. Ogni componente dichiara quali attributi `data-hx-*` possiede in un'unione `Excluded…DataAttrNames` e la passa come `ExDAT`, così gli attributi che scrive da solo non fanno parte delle sue prop pubbliche.
- Il dimensionamento usa unioni di token rigide (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) che mappano 1:1 sui token di design. Le lunghezze CSS grezze passano da `style`, non da queste prop.

**Vantaggio — impara una volta, usa ovunque.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` significano la stessa cosa su ogni componente. I team smettono di rileggere le tabelle delle prop e iniziano ad anticipare le API. Override e aggiunte finiscono nella firma di indice tipizzata `data-hx-*`, così i componenti restano aperti all'estensione senza allargare la propria superficie di prop.

## 2. Stile tramite attributi data — niente CSS-in-JS

I componenti renderizzano DOM semplice e scrivono attributi `data-hx-*` come propria superficie di stile/stato:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- Il **marcatore di tipo** del componente (`data-hx-button`, `data-hx-label`, …) è sempre sull'elemento radice — un selettore stabile su cui il CSS basa ogni regola.
- Anche lo stato (hover, active, focus, disabled, checked, …) è un attributo, quindi **il CSS reagisce nativamente allo stato** — nessuna gestione di classi JavaScript o diffing di stili inline.
- La mappatura da prop ad attributi è centralizzata in un `HxDataPropToAttrValueComputer` per componente (vedi [Utilità](/components/utilities)); `DOMUtils.exposePropsToDOM()` esegue il computer, **rimuove le prop consumate** (`trimOffKeys`) così non trapelano mai nel DOM, poi sparge il resto. I valori degli attributi possono essere funzioni di `($model, context)` e vengono normalizzati (`true` → `''`, `false`/`null` → attributo assente).

**Vantaggio — stile senza JS.** Non c'è un runtime CSS-in-JS nel bundle, nessun diffing dei tag style a ogni cambio di stato e nessuna ipotesi sulla specificità nel codice applicativo: i consumatori puntano direttamente a `[data-hx-button][data-hx-color="danger"]`. Poiché lo stato vive nell'attributo, la stessa regola CSS copre sia il focus del mouse sia quello da tastiera.

## 3. Variabili di slot + cascade layer — sovrascrivi senza combattere

Ogni elemento negli alberi hx deriva il proprio stile da **proprietà personalizzate di slot** (`--hx-*-this` / `--hx-*-this-default`):

- Le regole condivise in `src/styles/common/` consumano gli slot; i moduli per componente in `src/styles/components/<name>/` forniscono i valori predefiniti degli slot.
- Per sovrascrivere un aspetto di un componente imposti **un solo slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) invece di ri-stilizzare gli interni.

Tutti i fogli di stile hx sono importati nel cascade layer `hx` (`@layer hx`). Il CSS applicativo non stratificato **batte quindi sempre le regole hx indipendentemente dalla specificità** — niente `!important`, nessuna ginnastica con `:where()` (vedi [Common](/components/common#cascade-layer)).

**Vantaggio — i consumatori vincono per impostazione predefinita.** Una regola non stratificata di una riga cambia l'aspetto di un intero componente. Tiene anche la libreria dal combattere con l'host: il tuo markup, il tuo tema, l'ultima parola è tua.

## 4. Token di design come unica scala

Tutti gli spazi, le dimensioni, i colori e la tipografia provengono da moduli di token per categoria in `src/styles/variables/` (vedi [Common](/components/common#styling-convention)). Poiché le unioni di prop mappano direttamente sui token, `paddingX="md"` e `--hx-padding-x-…` sono lo stesso linguaggio.

**Vantaggio — un ritmo coerente e un cambio di tema immediato.** Ri-skinning è uno scambio di token, non una crociata componente per componente, e i componenti non possono mai scivolare in valori in pixel ad hoc.

## 5. Binding reattivo — `$model` / `$field`

I componenti in grado di gestire form si collegano in lettura/scrittura tramite il sistema reattivo `ERO` e `$model` **si auto-propaga ai figli** (`DOMUtils.interposeToChildren()`), così lo imposti una volta sul contenitore di livello superiore. `$visible` / `$disabled` / `$readonly` accettano un booleano, una funzione valutata al mount / ri-render del padre o un monitor `{on, handle}` che si riesegue quando il percorso osservato cambia; i gestori di eventi inoltrati ricevono `(event, model, context)`.

Se `$field` di un contenitore si risolve in `null`/`undefined`, `resolveChildModel` scrive `{}` in quello slot durante il render, così i figli ricevono un modello scrivibile. La scrittura è silenziosa (`mute-all`) perché avviene durante il render.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

Il primo render trasforma `form.profile` in `{}`; digitare scrive `form.profile.name`. Non viene emesso alcun evento di cambiamento per la materializzazione. Svuotare lo slot (`ERO.setValue(form, 'profile', null)`) lo rimaterializza al render successivo.

Solo gli oggetti vengono materializzati — una chiave numerica è una stringa a runtime, quindi `[]` non può essere inferito. `resolveChildModel` è quindi solo per oggetti: i componenti Hx attuali propagano solo `$model` oggetto, mentre componenti foglia come `HxMCheckbox` collegano direttamente **valori** di array. I contenitori e i componenti di terze parti non devono usarlo per uno slot array; creerebbe `{}`. Anche `HxObject` rifiuta gli array come `$model` a livello di tipo.

**Vantaggio — niente prop drilling, niente impalcature di stato derivato.** Un form grande dichiara il proprio `$model` una volta; i sotto-campi fanno il proprio `$field`. Visibilità/disabilitazione che dipende dai dati è espressa come monitor `{on, handle}`, non come sincronizzazione ad hoc con stato `useEffect`.

## 6. Configurazione globale letta al momento del render

Ogni gruppo di componenti espone una funzione `configHx*()`. I valori predefiniti vivono a livello di modulo e vengono **letti al momento del render** (non catturati in closure), quindi la configurazione si applica globalmente e immediatamente; una prop esplicita vince sempre.

**Vantaggio — valori predefiniti a livello di libreria, override a livello di app, zero dolore di migrazione.** Puoi fornire gli stessi valori predefiniti dei componenti a ogni consumatore, e un consumatore può comunque regolare una singola istanza senza toccare la configurazione.

## 7. Event bus con ambito di provider

Popup, select, datetime-picker, actions e upload comunicano attraverso il proprio albero interno tramite istanze `EventEmitter` con ambito di provider (i nomi dei canali `EvtHx*`), invece di sollevare lo stato a una radice condivisa o forzare callback di prop attraverso ogni livello.

**Vantaggio — interni disaccoppiati, ri-render selettivo.** Un popup aperto può inviare eventi di focus/hover/selezione al proprio figlio senza ri-renderizzare l'intero albero della pagina; il genitore resta silenzioso perché nulla di globale è cambiato.

## 8. Reset sicuri da incorporare

La libreria azzera solo ciò che possiede: `box-sizing` e `position: relative` si applicano solo dentro i sottoalberi `[data-hx-root]` / `[data-hx-portal-root]` e il reset di `html`/`body` è opt-in tramite `data-hx-reset-styles` (vedi [Common](/components/common#global-reset)).

**Vantaggio — inserimento senza rompere la pagina host.** Incorporare componenti hx in un'app esistente non può travolgere il box model dell'host, e il cascade layer impedisce che gli stili hx battano quelli dell'app.

## 9. Tastiera e puntatore condividono un unico stato

I popup focalizzabili guidano la griglia con un'unica evidenziazione: il focus reale vive sul contenitore, le celle sono segni visivi e l'hover del mouse alimenta la stessa evidenziazione (hover-follow). Vedi [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Vantaggio — parità di accessibilità quasi gratis.** Il percorso da tastiera e quello con il mouse non possono divergere, perché sono lo stesso stato.

---

## Compromessi

- **Il CSS fa parte dell'API.** Tematizzazione e override richiedono di scrivere CSS contro selettori di attributo; non c'è una prop `sx` amichevole per JS su cui ripiegare.
- **Attributi nel DOM.** La superficie `data-hx-*` è visibile nei devtools e aggiunge qualche byte per elemento — il costo di tenere lo stile in puro CSS.
- **Disciplina per mantenere i selettori con ambito.** Funziona solo perché i componenti concordano di scrivere il proprio marcatore di tipo sulla radice e di registrare i propri attributi posseduti nell'elenco di esclusione; un componente che rompe quel contratto fa trapelare silenziosamente stranezze di stile.

Prese insieme, queste sono le proprietà che si accumulano nel corso della vita di una libreria: **coerenza per costruzione, tematizzazione tramite token, override con CSS semplice, binding con un unico modello e interni che ri-renderizzano solo ciò che è cambiato.**
