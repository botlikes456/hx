# Indeling

Layoutnodes spiegelen de HX-layoutcomponenten. Ze accepteren de gedeelde grootte-, ruimte-, rand- en celplaatsingsprops die in [Concepten](/page/concepts) worden beschreven, plus de containerspecifieke opties hieronder. Flex-, grid-, box-, panel- en basic-containers geven hun model (eerst opgelost via hun eigen `$field` wanneer ingesteld) door aan hun children.

## Paginaroots

Een paginaroot is een buitenste `$hx-flex`- of `$hx-grid`-node. Bouw deze met de `page`-namespace zodat de root de `data-hx-page`-markering krijgt:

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

Constructors: `flex`, `flex.horizontal`, `flex.vertical`. Roep `flex(options?, children?)` of `flex(children)` aan.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Ingesteld door `flex.horizontal` (`dir-x`) en `flex.vertical` (`dir-y`); schrijf het nooit met de hand. |
| `wrap` | `boolean` | `true` | Sta toe dat children over meerdere regels wrappen. |
| `justifyContent` | flex justify-waarde | `'normal'` | Verdeling op de hoofd-as (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | flex align-waarde | `'normal'` | Uitlijning op de kruis-as (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | flex align-content-waarde | `'normal'` | Verdeling op de kruis-as van gewrapte regels (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Horizontale/verticale ruimtetokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

De kale `flex`-constructor laat `direction` aan `HxFlex` over. Layoutopties verschijnen ook als `data-hx-*`-attributen op het gerenderde element. Children kunnen `flexGrow` en `flexAlignSelf` gebruiken voor plaatsing per cel.

## `grid`

Constructors: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Roep `grid(options?, children?)` of `grid(children)` aan.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Geschreven door `grid.c12`/`c15`/`c16`; de kale constructor laat het aan `HxGrid` over. |
| `justifyItems` | grid justify-items-waarde | `'normal'` | Uitlijning op de inline-as van items (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | grid justify-content-waarde | `'normal'` | Verdeling van kolommen (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Uitlijning op de blok-as van items. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Verdeling van rijen. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Kolom- en rijruimtes. |

Children plaatsen zichzelf met `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` en `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Constructor: `box(options?, children?)` of `box(children)`.

Een `HxBox`-groeperingscontainer met de gedeelde grootte-, ruimte-, rand- en celprops. Geeft zijn opgeloste model door aan directe children, zodat geneste invoer `$model` mag weglaten.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Constructor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Een samenvouwbaar paneel met een koprij en een gridbody. Children renderen in de body-`HxGrid` en erven het paneelmodel.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `title` | paginainhoud | — | Paneeltitel; accepteert een geneste paginanode. |
| `collapsible` | `boolean` | `false` | Of het paneel kan samenvouwen. |
| `defaultCollapsed` | `boolean` | `false` | Initiële samengevouwen status. |
| `restoreScroll` | `boolean` | `true` | Scrollpositie herstellen bij wisselen. |
| `headerJustifyContent` | flex justify-waarde | `'space-between'` | Hoofd-as-uitlijning van de kop. |
| `headerAlignItems`, `headerAlignContent` | flex align-waarden | `'start'` | Kruis-as-uitlijning van de kop. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Kopruimtes. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Kop-paddingtokens. |
| `$header` | DOM-groepenobject | — | `$attrs`, `$style`, `$events` van de kop-div. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Aantal rasterkolommen van de body. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | rasteruitlijningswaarden | `'normal'` | Rasteruitlijning van de body. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Bodyruimtes. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Body-paddingtokens. |
| `$body` | DOM-groepenobject | — | `$attrs`, `$style`, `$events` van de body-grid. |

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

Constructor: `separator(options?)`. Een bladnode zonder children.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Horizontale of verticale scheidingslijn. |
| `color` | `HxColor` | — | Kleurtoken voor scheidingslijn. |
| `size` | `HxSize` | — | Lijnlengte (horizontaal) of verticale hoogte. |

Ruimte gebruikt `marginX` / `marginY`.

## `basic`

Constructor: `basic(tag, options?, children?)`.

Rendert een semantisch HX-basiselement. `tag` is een van `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt`, of `fragment`.

Basiselementen ondersteunen de HxCommonProps-grootte-/ruimtetokens, `$visible` of `$disabled` niet; ze accepteren alleen `$model` en de groepen `$attrs` / `$style` / `$events`. `$events`-handlers gebruiken nog steeds de signatuur `(event, model, context)`. De tag `fragment` rendert `HxFragment` en vereist een model (eigen of geërfd).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Constructor: `icon(name, options?)`. `name` is een van de 62 ingebouwde pictogrampresets (`ICON_NAMES` geëxporteerd door `@hxbl/page`). Pictogrammen zijn inhoud, het best gebruikt in knoppen, labels en callouts.

Pictogrammen accepteren alleen `marginT`/`marginR`/`marginB`/`marginL`, `$style` en `data-hx-*`-`$attrs` (een object of een array van `data-hx-*`-namen). Ze ondersteunen geen andere gedeelde props, tooltips of eventhandlers. Zie de pagina [Iconen](/components/icons) voor de volledige presetlijst.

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
