# Runtime e validazione

I costruttori costruiscono solo dati semplici. Il runtime valida l'albero e lo renderizza in elementi React HX. I punti di ingresso pubblici sono esportati dalla radice del pacchetto insieme ai tipi dei nodi e alla classe `HxPageRuntime`.

## Renderizzazione

### `renderRoot(node, initializer?)`

Valida l'albero, lo renderizza e avvolge il risultato in `HxRoot`, così l'elemento restituito può essere montato direttamente senza ulteriore configurazione di provider. Il nodo radice deve essere un nodo `$hx-flex` o `$hx-grid` (usa `page.flex` o `page.grid` per marcarlo come radice della pagina).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Valida l'albero e lo renderizza senza avvolgerlo in `HxRoot`. Usalo quando l'applicazione fornisce già un `HxRoot` (ad esempio all'interno di una shell dell'app o delle demo della documentazione). Sia `renderRoot` sia `renderPage` accettano opzionalmente [`PageInitOptions`](#page-initialization). Quando l'albero non è valido restituiscono un elemento `<pre>` invece di generare un errore; il testo dell'elemento elenca ogni problema di validazione come righe numerate `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Il render percorre l'albero in modo ricorsivo: i nodi di pagina vengono distribuiti al renderer registrato per il loro `$nodeType`, gli array e gli slot di contenuto vengono renderizzati ricorsivamente e i nodi React passano invariati.

### Inizializzazione della pagina

`renderRoot(node, initializer?)` e `renderPage(node, initializer?)` accettano un oggetto `PageInitOptions` per la configurazione asincrona a livello di pagina:

| Opzione | Tipo | Comportamento |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Facoltativo. Risolve l'autorizzazione corrente, passata al fetch del modello. |
| `params` | `() => PageParameters` | Facoltativo. Legge in modo sincrono i parametri della pagina, passati al fetch del modello. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Facoltativo. Recupera il modello della pagina; il risultato viene collegato come `$model` radice prima del render. |
| `ReadyPage` | `FC<ReadyPageProps>` | Facoltativo. Renderizza `{page}` mentre l'inizializzazione è in corso. |
| `ErrorPage` | `FC<ErrorPageProps>` | Facoltativo. Renderizza `{page, error, reload}` quando `authorize`, `params` o `model` genera un errore; chiamare `reload()` azzera e ritenta l'inizializzazione. |
| `Page` | `FC<PageProps>` | Wrapper avanzato facoltativo che sostituisce il predefinito `PageWithHxRoot` (per `renderRoot`) o `PageWithoutHxRoot` (per `renderPage`); riceve `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

L'inizializzazione viene eseguita al mount della pagina e si azzera/riesegue ogni volta che cambia la prop `page`. `authorize`, `params` e `model` vengono eseguiti in quest'ordine; un errore imposta lo stato di errore e renderizza `ErrorPage` invece della pagina. La validazione viene eseguita prima dell'inizializzazione, quindi una pagina i cui discendenti collegano `$field` dovrebbe avere un `$model` radice segnaposto (come sopra) oppure disabilitare la validazione.

## Validazione

### `validatePage(tree)`

Valida qualsiasi albero prodotto dai costruttori o scritto come dati semplici e raccoglie ogni problema invece di generare un errore. Il collector restituito ha `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Un nodo senza `$nodeType` segnala il percorso del nodo stesso:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

La forma del risultato è:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

I percorsi identificano il nodo e il campo che falliscono: il percorso radice è il `$nodeType` radice; i figli sono indirizzati come `parent[index] > $hx-child`; i campi annidati usano `parent.field` o `parent > $tooltip > $hx-child`.

Controlli di validazione:

- Forma del nodo, presenza e registrazione di `$nodeType`; i tipi di nodo sconosciuti segnalano `Unknown node type "..."`.
- Campi obbligatori, tipi dei campi, valori di enum, valori letterali e valori di contenuto (stringhe non vuote, nodi di pagina, nodi React, array).
- Stato reattivo, regole di cambiamento, regole di validazione, chiavi/posizioni/ritardi dei tooltip, gruppi DOM (`$attrs`/`$style`/`$events`) e campi with-label/with-check.
- Binding del modello: `$model` è obbligatorio a meno che un contenitore antenato lo fornisca tramite propagazione del modello; `$field` è obbligatorio sui nodi di form a campo singolo.
- Id dei modelli di overlay: gli id devono essere univoci nell'intero albero della pagina (a meno che lo stesso oggetto nodo sia referenziato due volte, cosa comunque rifiutata come duplicato), ignorando i dati del modello e gli elementi React durante la percorrenza.

### Interruttori di configurazione

La validazione e il messaggio di console di guida AI `[hx-page]` sono abilitati per impostazione predefinita fuori dalla produzione e disabilitati in produzione (`NODE_ENV=production` o `import.meta.env.PROD` / `MODE=production`). In produzione, `validatePage(tree).result()` restituisce `{valid: true, errors: []}` senza percorrere l'albero, e `renderPage` / `renderRoot` renderizzano direttamente.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Il messaggio di guida viene registrato a ogni validazione o render indipendentemente dal fatto che la validazione riesca o fallisca, e indipendentemente dall'interruttore di validazione.

## Export e tipi

La radice del pacchetto (`@hxbl/page`) esporta:

- Costruttori: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Costanti: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Tipi: tipi di nodi e opzioni come `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode` e i tipi di nodo/opzioni specifici dei componenti.

`HxPageRuntime` è la classe dietro gli helper del runtime esportati. Contiene il registro dei nodi (`register(type, render, validate)`), i metodi `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, gli helper di factory dei nodi (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) e gli helper condivisi (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Le pagine standard non hanno bisogno di chiamarla direttamente; è pubblica per integrazioni avanzate e lavoro su nodi personalizzati.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
