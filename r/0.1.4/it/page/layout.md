# Layout

I nodi di layout rispecchiano i componenti di layout HX. Accettano le prop condivise di dimensione, spaziatura, bordo e posizionamento nella cella descritte in [Concetti](/page/concepts), più le opzioni specifiche dei contenitori seguenti. I contenitori flex, grid, box, panel e basic propagano il loro modello (risolto prima tramite il proprio `$field`, quando impostato) ai figli.

## Radici di pagina

Una radice di pagina è un nodo `$hx-flex` o `$hx-grid` più esterno. Costruiscila con il namespace `page` così la radice riceve il marcatore `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Costruttori: `flex`, `flex.horizontal`, `flex.vertical`. Chiama `flex(options?, children?)` o `flex(children)`.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Impostato da `flex.horizontal` (`dir-x`) e `flex.vertical` (`dir-y`); non scriverlo mai a mano. |
| `wrap` | `boolean` | `true` | Consente ai figli di andare a capo su più righe. |
| `justifyContent` | valore flex justify | `'normal'` | Distribuzione sull'asse principale (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | valore flex align | `'normal'` | Allineamento sull'asse trasversale (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | valore flex align-content | `'normal'` | Distribuzione sull'asse trasversale delle righe andate a capo (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Token di spaziatura orizzontale/verticale (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Il costruttore `flex` semplice lascia `direction` a `HxFlex`. Le opzioni di layout compaiono anche come attributi `data-hx-*` sull'elemento renderizzato. I figli possono usare `flexGrow` e `flexAlignSelf` per il posizionamento nella singola cella.

## `grid`

Costruttori: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Chiama `grid(options?, children?)` o `grid(children)`.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Scritto da `grid.c12`/`c15`/`c16`; il costruttore semplice lo lascia a `HxGrid`. |
| `justifyItems` | valore grid justify-items | `'normal'` | Allineamento degli elementi sull'asse inline (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | valore grid justify-content | `'normal'` | Distribuzione delle colonne (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Allineamento degli elementi sull'asse del blocco. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Distribuzione delle righe. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Spazi tra colonne e righe. |

I figli si posizionano con `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` e `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Costruttore: `box(options?, children?)` o `box(children)`.

Un contenitore di raggruppamento `HxBox` con le prop condivise di dimensione, spaziatura, bordo e cella. Propaga il proprio modello risolto ai figli diretti, quindi gli input annidati possono omettere `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Costruttore: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Un pannello comprimibile con una riga di intestazione e un corpo a griglia. I figli vengono renderizzati all'interno dell'`HxGrid` del corpo ed ereditano il modello del pannello.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `title` | contenuto di pagina | — | Titolo del pannello; accetta un nodo di pagina annidato. |
| `collapsible` | `boolean` | `false` | Se il pannello può comprimersi. |
| `defaultCollapsed` | `boolean` | `false` | Stato iniziale compresso. |
| `restoreScroll` | `boolean` | `true` | Ripristina la posizione di scorrimento durante il toggle. |
| `headerJustifyContent` | valore flex justify | `'space-between'` | Allineamento dell'intestazione sull'asse principale. |
| `headerAlignItems`, `headerAlignContent` | valori flex align | `'start'` | Allineamento dell'intestazione sull'asse trasversale. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Spazi dell'intestazione. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Token di padding dell'intestazione. |
| `$header` | oggetto di gruppi DOM | — | `$attrs`, `$style`, `$events` del div di intestazione. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Numero di colonne della griglia del corpo. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | valori di allineamento grid | `'normal'` | Allineamento della griglia del corpo. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Spazi del corpo. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Token di padding del corpo. |
| `$body` | oggetto di gruppi DOM | — | `$attrs`, `$style`, `$events` della griglia del corpo. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Costruttore: `separator(options?)`. Un nodo foglia senza figli.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Divisore orizzontale o verticale. |
| `color` | `HxColor` | — | Token di colore del divisore. |
| `size` | `HxSize` | — | Lunghezza della linea (orizzontale) o altezza verticale. |

La spaziatura usa `marginX` / `marginY`.

## `basic`

Costruttore: `basic(tag, options?, children?)`.

Renderizza un elemento semantico di base HX. `tag` è uno tra `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` o `fragment`.

Gli elementi basici non supportano i token di dimensione/spaziatura di HxCommonProps, `$visible` o `$disabled`; accettano solo `$model` e i gruppi `$attrs` / `$style` / `$events`. I gestori `$events` usano comunque la firma `(event, model, context)`. Il tag `fragment` renderizza `HxFragment` e richiede un modello (proprio o ereditato).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Costruttore: `icon(name, options?)`. `name` è uno dei 62 preset di icone integrati (`ICON_NAMES` esportato da `@hxbl/page`). Le icone sono contenuto, meglio usarle all'interno di bottoni, etichette e callout.

Le icone accettano solo `marginT`/`marginR`/`marginB`/`marginL`, `$style` e `$attrs` `data-hx-*` (un oggetto o un array di nomi `data-hx-*`). Non supportano altre prop comuni, tooltip o gestori di eventi. Vedi la pagina [Icone](/components/icons) per l'elenco completo dei preset.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
