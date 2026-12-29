# @hxbl/page

`@hxbl/page` è un piccolo DSL di pagina leggibile per il design system HX. Una pagina è scritta come un semplice albero, così il codice sullo schermo ha la stessa forma della pagina sullo schermo. I costruttori restituiscono oggetti semplici e non renderizzano mai nulla da soli; `renderRoot` valida l'albero e lo renderizza tramite gli stessi componenti React HX documentati in [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Installazione

```bash
pnpm add @hxbl/page
```

`@hxbl/components` e `@hxbl/data` vengono inclusi automaticamente come dipendenze a runtime. Importa il foglio di stile dei componenti una volta nel punto di ingresso dell'app, ad esempio `import '@hxbl/components/hx-components.css';`. Il DSL di pagina renderizza i componenti HX ma non include il loro CSS.

## Avvio rapido

L'esempio costruisce una radice flex in colonna con una riga di azioni e la renderizza con `renderRoot`. `renderRoot` valida l'albero, lo renderizza e avvolge il risultato in `HxRoot`, così l'elemento restituito può essere montato direttamente. Usa `renderPage` quando l'applicazione fornisce già un `HxRoot`.

## Scelta del layout della pagina

La radice della pagina deve prima scegliere la modalità di layout:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Ogni costruttore accetta prima le opzioni del padre e per ultimi i figli. Entrambe le parti possono essere omesse, quindi `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` e `page.flex.vertical({gapY: 'md'}, [...])` sono tutti validi.

`page.flex` e `page.grid` costruiscono gli stessi nodi `$hx-flex` e `$hx-grid` dei costruttori annidati `flex` e `grid`; l'unica differenza è il marcatore `data-hx-page` che aggiungono al nodo radice. La radice della pagina è semplicemente il nodo flex o grid più esterno — non esiste un tipo di nodo pagina separato.

## Opzioni, prop e gruppi

L'oggetto delle opzioni appiattisce le prop dei componenti al livello superiore (`gapX`, `alignItems`, `$visible`, `$model`, ...). Attributi DOM, CSS, gestori di eventi e tooltip sono gruppi separati:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — attributi DOM pass-through, inclusi valori reattivi `data-*`.
- `$style` — CSS inline.
- `$events` — gestori `onXxx` con firma `(event, model, context)`.
- `$tooltip` — testo, un nodo di pagina o `{content, position, showDelay, hideDelay}`.

Ogni nodo accetta i gruppi supportati dall'elemento che renderizza; vedi [Concetti](/page/concepts) per le regole complete e le prop condivise con prefisso `$`.

## Catalogo dei nodi

| Nodo | Significato |
| --- | --- |
| `page.flex.vertical(children)` o `(options, children)` | Pagina flex disposta dall'alto verso il basso. |
| `page.flex.horizontal(children)` o `(options, children)` | Pagina flex disposta da sinistra a destra. |
| `page.grid(children)` o `(options, children)` | Pagina grid; `page.grid.c12/c15/c16` fissa il numero di colonne. |
| `flex` / `flex.horizontal` / `flex.vertical` | Contenitore flex annidato. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Contenitore grid annidato. |
| `box` | Contenitore di raggruppamento con stile e propagazione del modello. |
| `panel` | Pannello comprimibile con intestazione e corpo a griglia. |
| `separator` | Divisore orizzontale/verticale. |
| `basic(tag, options?, children?)` | Elemento semantico di base (`div`, `section`, `h1`-`h6`, liste, ...) o `fragment`. |
| `icon(name, options?)` | Icona SVG predefinita integrata. |
| `label(text?, options?)` / `badge(text?, options?)` | Etichetta di testo e badge (collegabili al modello, con supporto i18n/formattazione). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Banner callout con icona + messaggio; `callout.info/success/question/warn/error` forniscono i tipi predefiniti. |
| `optionsLabel({options, $field, ...})` | Testo visualizzato delle opzioni selezionate. |
| `button(text, options?)` | Bottone; `text` è una stringa, un nodo React o un nodo di pagina. |
| `actions({tailing, ...})` | Menu di azioni a discesa con supporto nativo per popup/tastiera. |
| `buttonBar` / `buttonBar.compact` | Barra di bottoni con gruppi iniziale/finale. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Input di testo/password collegato a `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Input formattato numerico, intero o data-ora; i pattern data-ora possiedono `valueFormat`, `defaultValue` e `charPlaceholderOnEmpty`. |
| `textarea(options)` | Input di testo multilinea. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Controlli checkbox/radio singoli. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Controlli multipli e menu a discesa basati su opzioni con opzioni statiche/sincrone/asincrone. |
| `datetime({...})` / `date({...})` / `time({...})` | Selettori data-ora, data e ora con popup calendario/orario; i valori predefiniti di visualizzazione sono `@d/ymd :hns`, `@d/ymd` e `@d:hns`. |
| `upload({upload, download, ...})` | Upload tramite bottone, drag-and-drop o galleria. |
| `tabs({content, ...})` | Schede con intestazioni/corpi di contenuto di pagina. |
| `table({headers, columns, ...})` | Tabella dati con ordinamento, filtraggio, ricerca fuzzy, paginazione e azioni in piè di pagina. |
| `pagination(options)` | Controllo di paginazione con binding al modello e callback. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Modelli di overlay con un id univoco; le scorciatoie con handle con nome fissano l'id al nome del metodo, e i preset usano handle annidati o un `id` esplicito nelle chiamate dirette. |
| `hxc(component, options?, children?)` | Via di fuga per un componente React HX con le prop condivise della pagina. |
| `rc(type, props?, children?)` | Via di fuga avanzata per componenti/tag React standard. |

## Mappa della documentazione

| Area | Pagina | Contenuto |
| --- | --- | --- |
| Guida | [Panoramica](/page/overview) | Installazione, avvio rapido, radici di layout, catalogo dei nodi. |
| Guida | [Concetti](/page/concepts) | Alberi di dati semplici, prop condivise, binding del modello, validazione e renderizzazione. |
| Layout | [Layout](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, token di layout. |
| Visualizzazione | [Display](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Form | [Input di form](/page/form-inputs) | `input`, input formattati, `textarea`, `checkbox`, `radio`. |
| Form | [Opzioni e selettori di form](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Struttura | [Azioni e struttura](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Overlay](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, handle con nome, `context.overlay`. |
| Sviluppo | [Vie di fuga](/page/escape-hatch) | `hxc` e `rc`. |
| Sviluppo | [Runtime e validazione](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, risultati di errore. |
| Sviluppo | [Vocabolario AI](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, schema, guida e pattern. |

## Dati semplici e authoring con AI

Poiché l'albero è costituito da dati semplici, può essere ispezionato, testato, memorizzato e generato dall'AI:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Il vocabolario leggibile dalla macchina è un asset JSON statico fornito in `@hxbl/page/ai/vocabulary.json`; è disponibile senza eseguire la libreria e senza dipendere dagli export a runtime. Vedi [Vocabolario AI](/page/ai-vocabulary).

## Licenza

L'uso non commerciale è concesso secondo i termini MIT. L'uso commerciale richiede registrazione e certificazione gratuite. Ogni progetto commerciale deve essere registrato separatamente. Vedi [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
