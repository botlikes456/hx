# Concetti

Il DSL di pagina è la forma dichiarativa dei componenti React HX: ogni nodo renderizza esattamente un componente HX, quindi un albero di pagina è logicamente identico a scrivere gli stessi componenti in React/JSX. Questa pagina spiega le convenzioni condivise da ogni nodo.

## Una pagina è un albero di dati semplici

I costruttori restituiscono oggetti semplici con un discriminatore `$nodeType`. I figli dei contenitori vivono in `$children`, sempre per ultimo. Nessun costruttore renderizza nulla; il render avviene solo in `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Il discriminatore ha il prefisso `$` così non può mai collidere con una prop di un componente o un attributo DOM. Le prop dei componenti come `color`, `variant` e `$disabled` stanno al livello superiore del nodo.

I nodi contenitore sono `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` e `drawer`. Altri nodi simili a contenitori (`tabs`, celle di tabella) portano contenuto di pagina annidato nei propri campi. Gli slot di contenuto accettano stringhe, numeri, elementi React, array e nodi di pagina annidati ovunque il tipo del campo sia `PageContentOrReactNode`.

## Convenzioni di chiamata dei costruttori

Ogni costruttore accetta prima le opzioni del padre e per ultimi i figli; ciascuna parte può essere omessa dove il componente ha senso senza di essa:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Le factory con un argomento di contenuto in prima posizione seguono la stessa idea per la loro etichetta o il loro messaggio:

| Chiamata | Primo argomento | Note |
| --- | --- | --- |
| `button(text, options?)` | testo o contenuto dell'etichetta | `text` è obbligatorio. |
| `label(text?, options?)` | testo o contenuto dell'etichetta | Ometti `text` quando è collegato tramite `$model`/`$field`; anche `label(options)` è valido. |
| `badge(text?, options?)` | testo o contenuto del badge | Ometti `text` quando è collegato tramite `$model`/`$field`; anche `badge(options)` è valido. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | testo o contenuto dell'etichetta del controllo | Ometti il testo quando il controllo non ha etichetta; anche `checkbox(options)` è valido. |
| `basic(tag, options?, children?)` | tag semantico | `tag` è uno dei valori `HxBasicTag` o `fragment`. |
| `icon(name, options?)` | nome dell'icona predefinita | Usa uno dei 62 nomi di icona integrati. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | solo opzioni | Le varianti formattate accettano prima il pattern: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | solo opzioni | `callout.<kind>({message, ...})` fornisce il tipo predefinito. |
| `page.flex.*` / `page.grid.*` | opzioni e/o figli | Marca il nodo costruito come radice della pagina. |

## Prop e i quattro gruppi

Le prop dei componenti sono appiattite al livello superiore di un nodo. Quattro gruppi sono tenuti separati perché riguardano il DOM o la composizione a livello di pagina anziché le prop dei componenti:

- `$attrs` — attributi DOM pass-through dell'elemento renderizzato.
- `$style` — CSS inline (`CSSProperties`).
- `$events` — gestori di eventi DOM con la firma `(event, model, context)`.
- `$tooltip` — testo, contenuto di pagina o `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` accetta un oggetto o un array di nomi di attributo:

- La forma a oggetto mappa attributi HTML su valori semplici. Gli attributi `data-*` accettano inoltre una funzione `(model, context) => value`, ricalcolata dal modello a ogni cambiamento. Per i valori `data-*`, `true` viene renderizzato come valore di attributo vuoto, `false`/`null`/`undefined` omettono l'attributo e gli altri valori vengono convertiti in stringa.
- La forma ad array è una scorciatoia quando ogni attributo è un flag con stringa vuota, ad esempio `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- All'interno della forma a oggetto, `emptyValued` elenca gli attributi scritti come stringa vuota, così flag e attributi con valore possono essere mescolati in un unico oggetto:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Le proprietà esplicite hanno la precedenza sullo stesso nome in `emptyValued`. I nomi di attributo disponibili dipendono dall'elemento renderizzato; la sezione `bases` del vocabolario li elenca per tipo di elemento.

Per lo stile personalizzato o per individuare i componenti, preferisci gli attributi `data-*` a `className`. I componenti scrivono anche automaticamente i propri attributi `data-hx-*` (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, marcatori dei wrapper, marcatori di stato, ...). Non passare quegli attributi generati tramite `$attrs`.

### `$events`

I gestori ricevono `(event, model, context)`:

- `event` è l'evento sintetico di React.
- `model` è il modello reattivo risolto (esplicito o ereditato; `undefined` quando non ce n'è).
- `context` è il contesto HX (`overlay`, `checks`, tooltip, gerarchia, tema e lingua).

I nomi `onXxx` disponibili dipendono dall'elemento renderizzato. I gestori `onClick` di bottoni ed etichette sono protetti dalla guardia di eventi ripetuti (AEMT) del componente: mentre un gestore è ancora in esecuzione, un secondo click viene ignorato; un gestore che restituisce una promise mantiene la guardia fino al suo completamento.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

La forma a oggetto accetta esattamente `content`, `position`, `zIndex`, `showDelay` e `hideDelay`. `content` può essere testo, un nodo di pagina o un nodo React. Icone ed elementi basici accettano solo i gruppi DOM supportati dal loro componente; vedi le loro sezioni per i dettagli.

## Prop condivise Hx

Ogni nodo elenca solo le prop condivise che il suo componente accetta effettivamente. Non sono disponibili su tutti i nodi.

| Prop | Forme | Significato |
| --- | --- | --- |
| `$model` | `HxObject` | Modello reattivo che il nodo legge e scrive. I contenitori lo propagano (o il sotto-modello risolto dal proprio `$field`) ai figli diretti. |
| `$field` | stringa di percorso | Percorso del campo relativo al `$model` del nodo; supporta `a.b`, `a.b.[0]`, `./`, `../` e `/abs`. Il percorso risolto viene esposto automaticamente come `data-hx-model-path`. |
| `$visible` | booleano \| `(model) => boolean` \| monitor | Se l'elemento è visibile (predefinito `true`). Gli elementi nascosti ricevono `data-hx-visible="no"`. |
| `$disabled` | booleano \| `(model) => boolean` \| monitor | Se l'elemento è disabilitato (predefinito `false`). |
| `$readonly` | booleano \| `(model) => boolean` \| monitor | Stato di sola lettura su input, format-input, textarea e selettori datetime. |
| `$change` | `{on, handle}` \| array di regole | Listener di cambiamento del modello; restituisci `'repaint'` (o un array che lo contiene) per richiedere un ri-render. |
| Dimensioni | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Token di dimensione (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Token di padding (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margine | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Token di margine (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Bordo | `border`, `borderRadius` | Flag di bordo e token di raggio. |
| Posizionamento nella cella | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Posizionamento della cella all'interno di un genitore flex o grid. Internamente corrispondono alle prop di stile `fGrow` / `gCol` del componente. |

Note di applicabilità:

- I componenti `HxStdProps` aggiungono `$visible` + `$change`; `HxEditProps` aggiunge `$disabled`; i campi di sola lettura aggiungono `$readonly`; i componenti di form a campo singolo aggiungono `$model`/`$field` con `$field` obbligatorio.
- `HxCommonProps` aggiunge le prop di dimensioni, spaziatura, bordo e posizionamento nella cella; i nodi possono anche accettare i gruppi DOM e `$tooltip` come elencato nel loro insieme di campi.
- `$disabled` è assente su `flex`, `grid`, `panel`, `tabs`, `table` e `pagination`. I nodi overlay non accettano token di dimensione/spaziatura; espongono invece campi specifici degli overlay.
- Gli elementi `basic` accettano solo `$model` e i gruppi DOM; `icon` accetta solo margini, `$style` e `$attrs` `data-hx-*`.
- La propagazione di `$model` passa attraverso `flex`, `grid`, `box`, `panel`, `tabs` e `basic`. Un `$model` esplicito sul figlio sovrascrive quello ereditato. I modelli di overlay ricevono il modello passato a `context.overlay.show(id, model)`.

### Forme di stato reattivo

Le forme booleana, funzione e monitor funzionano allo stesso modo per `$visible`, `$disabled` e `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

La forma a funzione viene valutata al mount e quando cambia l'identità della funzione, ma non viene rivalutata ai cambiamenti del modello. Usa la forma a monitor per lo stato guidato dal modello. In un monitor, `on` è un percorso o un array di percorsi relativo a `$model`; `handle` restituisce il nuovo booleano; `default` fornisce il valore iniziale senza chiamare `handle`. Un valore restituito `undefined` viene trattato come `true` per `$visible` e come `false` per `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` accetta una regola o un array di regole. Richiede che `$model` si risolva per iscriversi ai percorsi. Restituisci `null`, `undefined`, nulla o qualsiasi altro valore per non richiedere un ri-render.

## Binding e ereditarietà del modello

Crea un modello con `ERO.reactive` di [`@hxbl/data`](/data/overview), collega il contenitore radice con `$model` e lascia che i discendenti usino `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Un contenitore con `$field` risolve quel percorso come sotto-modello prima di passarlo ai figli; i contenitori annidati continuano la propagazione. I nodi discendenti possono quindi omettere `$model` e usare `$field` relativo al modello ereditato. La sintassi dei percorsi supporta percorsi a punti, indici di array (`items.[0].name`), relativi con punti (`./name`), relativi al genitore (`../name`) e assoluti (`/customer.name`).

Quando un modello è collegato, l'elemento renderizzato riceve `data-hx-model-path` con il percorso risolto, ad esempio `data-hx-model-path="customer.name"`. Viene omesso quando non è collegato alcun modello reattivo.

## Wrapper With-Label e With-Check

I nodi di form che supportano etichette e validazione accettano direttamente i campi del wrapper invece di richiedere nodi di layout aggiuntivi.

### Campi with-label

`$label`, `$labelTooltip` e `$labelBox` esistono su label e badge e sui campi di form supportati. Con `$label` o `$labelTooltip`, il nodo viene renderizzato tramite `HxWithLabel`, aggiungendo una riga di etichetta sopra il componente. Senza nessuno dei due, viene renderizzato il componente semplice e `$labelBox` viene ignorato.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` è contenuto di pagina. `icon` seleziona `'required'` (predefinito), `'info'`, `'question'` o qualsiasi contenuto di pagina/nodo React personalizzato.

### Campi with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` e `$checkMsg` esistono sui nodi di form con wrapper with-check; upload supporta `$check` e `$checkMsg` ma non `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` è una singola regola:

- `on` — percorso/i da monitorare; predefinito al `$field` del nodo. Elenca ogni campo letto da `handle`.
- `handle(event, model, context)` — restituisci `undefined` per passare, una stringa per un messaggio di errore o `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — limita quali dispatch manuali `context.checks.check(...)` eseguono la regola; i cambiamenti di valore lo ignorano.
- `alwaysKeepMessageDOM` — renderizza sempre l'elemento del messaggio per evitare spostamenti di layout.

Esegui più controlli su un campo dentro un unico `handle` e restituisci il primo errore.

## Internazionalizzazione

Le stringhe passate ai componenti sono chiavi i18n quando hanno il prefisso `~`, ad esempio `label('~Common.Save')`. Il prefisso `~` viene risolto tramite il pacchetto di lingua HX installato; per un tilde letterale usa l'escape `\~`. I valori collegati al modello possono aderire alla traduzione con `valueUseI18N` su label, badge e button.

## Validazione e renderizzazione

`validatePage(tree)` raccoglie ogni problema che trova invece di generare un errore. `renderRoot` e `renderPage` validano prima e restituiscono un elemento di errore `<pre>` che elenca ogni problema quando l'albero non è valido. Vedi [Runtime e validazione](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
