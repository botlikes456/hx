# Layout

Layout-Knoten spiegeln die HX-Layout-Komponenten. Sie akzeptieren die gemeinsamen Größen-, Abstands-, Rahmen- und Zellplatzierungs-Props, die in [Konzepte](/page/concepts) beschrieben sind, sowie die container-spezifischen Optionen unten. Flex-, Grid-, Box-, Panel- und Basic-Container geben ihr Modell (zuerst durch ihr eigenes `$field` aufgelöst, wenn gesetzt) an ihre Kinder weiter.

## Seitenwurzeln

Eine Seitenwurzel ist ein äußerster `$hx-flex`- oder `$hx-grid`-Knoten. Baue sie mit dem `page`-Namespace, damit die Wurzel den Marker `data-hx-page` erhält:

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

Konstruktoren: `flex`, `flex.horizontal`, `flex.vertical`. Aufruf: `flex(options?, children?)` oder `flex(children)`.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Gesetzt von `flex.horizontal` (`dir-x`) und `flex.vertical` (`dir-y`); niemals von Hand schreiben. |
| `wrap` | `boolean` | `true` | Erlauben, dass Kinder auf mehrere Zeilen umbrechen. |
| `justifyContent` | Flex-justify-Wert | `'normal'` | Verteilung auf der Hauptachse (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | Flex-align-Wert | `'normal'` | Ausrichtung auf der Querachse (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | Flex-align-content-Wert | `'normal'` | Verteilung umgebrochener Zeilen auf der Querachse (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Horizontale/vertikale Abstands-Tokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Der nackte `flex`-Konstruktor überlässt `direction` an `HxFlex`. Layout-Optionen erscheinen außerdem als `data-hx-*`-Attribute am gerenderten Element. Kinder können `flexGrow` und `flexAlignSelf` für die Platzierung pro Zelle verwenden.

## `grid`

Konstruktoren: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Aufruf: `grid(options?, children?)` oder `grid(children)`.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Gesetzt von `grid.c12`/`c15`/`c16`; der nackte Konstruktor überlässt es an `HxGrid`. |
| `justifyItems` | Grid-justify-items-Wert | `'normal'` | Inline-Achsenausrichtung der Elemente (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | Grid-justify-content-Wert | `'normal'` | Verteilung der Spalten (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Block-Achsenausrichtung der Elemente. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Verteilung der Zeilen. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Spalten- und Zeilenabstände. |

Kinder platzieren sich mit `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` und `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Konstruktor: `box(options?, children?)` oder `box(children)`.

Ein `HxBox`-Gruppierungscontainer mit den gemeinsamen Größen-, Abstands-, Rahmen- und Zell-Props. Er gibt sein aufgelöstes Modell an seine direkten Kinder weiter, sodass verschachtelte Eingabefelder `$model` weglassen können.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Konstruktor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Ein einklappbares Panel mit Kopfzeile und Grid-Body. Kinder rendern im Body-`HxGrid` und erben das Panel-Modell.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `title` | Seiteninhalt | — | Panel-Titel; akzeptiert einen verschachtelten Seitenknoten. |
| `collapsible` | `boolean` | `false` | Ob das Panel einklappen kann. |
| `defaultCollapsed` | `boolean` | `false` | Anfänglicher Einklappzustand. |
| `restoreScroll` | `boolean` | `true` | Scroll-Position beim Umschalten wiederherstellen. |
| `headerJustifyContent` | Flex-justify-Wert | `'space-between'` | Hauptachsenausrichtung der Kopfzeile. |
| `headerAlignItems`, `headerAlignContent` | Flex-align-Werte | `'start'` | Querachsenausrichtung der Kopfzeile. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Abstände der Kopfzeile. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Padding-Tokens der Kopfzeile. |
| `$header` | DOM-Gruppen-Objekt | — | `$attrs`, `$style`, `$events` des Kopfzeilen-Divs. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Grid-Spaltenanzahl des Bodys. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | Grid-Ausrichtungswerte | `'normal'` | Grid-Ausrichtung des Bodys. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Abstände des Bodys. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Padding-Tokens des Bodys. |
| `$body` | DOM-Gruppen-Objekt | — | `$attrs`, `$style`, `$events` des Body-Grids. |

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

Konstruktor: `separator(options?)`. Ein Blattknoten ohne Kinder.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Horizontale oder vertikale Trennlinie. |
| `color` | `HxColor` | — | Farbschema der Trennlinie. |
| `size` | `HxSize` | — | Linienlänge (horizontal) oder vertikale Höhe. |

Der Abstand verwendet `marginX` / `marginY`.

## `basic`

Konstruktor: `basic(tag, options?, children?)`.

Rendert ein semantisches HX-Basis-Element. `tag` ist eines von `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` oder `fragment`.

Basis-Elemente unterstützen die Größen-/Abstands-Tokens von HxCommonProps, `$visible` und `$disabled` nicht; sie akzeptieren nur `$model` und die Gruppen `$attrs` / `$style` / `$events`. `$events`-Handler verwenden weiterhin die Signatur `(event, model, context)`. Das Tag `fragment` rendert `HxFragment` und erfordert ein Modell (eigenes oder geerbtes).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Konstruktor: `icon(name, options?)`. `name` ist eines der 62 integrierten Icon-Presets (`ICON_NAMES`, exportiert von `@hxbl/page`). Icons sind Inhalt und werden am besten in Buttons, Labels und Callouts verwendet.

Icons akzeptieren nur `marginT`/`marginR`/`marginB`/`marginL`, `$style` und `data-hx-*`-`$attrs` (ein Objekt oder ein Array von `data-hx-*`-Namen). Sie unterstützen keine anderen gemeinsamen Props, Tooltips oder Event-Handler. Siehe die Seite [Icons](/components/icons) für die vollständige Preset-Liste.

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
