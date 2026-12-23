# @hxbl/page

`@hxbl/page` is een kleine, leesbare pagina-DSL voor het HX-designsysteem. Een pagina wordt geschreven als een gewone boom, zodat de code op het scherm dezelfde vorm heeft als de pagina op het scherm. Constructors geven gewone objecten terug en renderen zelf nooit iets; `renderRoot` valideert de boom en rendert deze via dezelfde HX React-componenten die zijn gedocumenteerd onder [`@hxbl/components`](/components/overview).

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

## Installeren

```bash
pnpm add @hxbl/page
```

`@hxbl/components` en `@hxbl/data` worden automatisch binnengehaald als runtime-afhankelijkheden. Importeer het componentstylesheet één keer in je app-entry, bijvoorbeeld `import '@hxbl/components/hx-components.css';`. De pagina-DSL rendert HX-componenten maar bundelt hun CSS niet.

## Snelstart

Het voorbeeld bouwt een flex-kolomroot met een actierij en rendert deze met `renderRoot`. `renderRoot` valideert de boom, rendert deze en wikkelt het resultaat in `HxRoot`, zodat het teruggegeven element direct kan worden gemount. Gebruik `renderPage` wanneer de applicatie al een `HxRoot` levert.

## De paginalayout kiezen

De paginaroot moet eerst zijn layoutmodus kiezen:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Elke constructor neemt eerst parent-opties en als laatste children. Elk deel mag worden weggelaten, dus `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` en `page.flex.vertical({gapY: 'md'}, [...])` zijn allemaal geldig.

`page.flex` en `page.grid` bouwen dezelfde `$hx-flex`- en `$hx-grid`-nodes als de geneste `flex`- en `grid`-constructors; het enige verschil is de `data-hx-page`-markering die ze aan de rootnode toevoegen. De paginaroot is gewoon de buitenste flex- of gridnode — er is geen apart paginanodetype.

## Opties, props en groepen

Het optieobject vlakt componentprops op het hoogste niveau af (`gapX`, `alignItems`, `$visible`, `$model`, ...). DOM-attributen, CSS, eventhandlers en de tooltip zijn aparte groepen:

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

- `$attrs` — doorgegeven DOM-attributen, inclusief reactieve `data-*`-waarden.
- `$style` — inline CSS.
- `$events` — `onXxx`-handlers met de signatuur `(event, model, context)`.
- `$tooltip` — tekst, een paginanode of `{content, position, showDelay, hideDelay}`.

Elke node accepteert de groepen die het gerenderde element ondersteunt; zie [Concepten](/page/concepts) voor de volledige regels en de gedeelde `$`-props.

## Nodecatalogus

| Node | Betekenis |
| --- | --- |
| `page.flex.vertical(children)` of `(options, children)` | Flex-pagina van boven naar beneden. |
| `page.flex.horizontal(children)` of `(options, children)` | Flex-pagina van links naar rechts. |
| `page.grid(children)` of `(options, children)` | Grid-pagina; `page.grid.c12/c15/c16` zet het aantal kolommen vast. |
| `flex` / `flex.horizontal` / `flex.vertical` | Geneste flexcontainer. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Geneste gridcontainer. |
| `box` | Gestijlde groeperingscontainer met modeldoorgifte. |
| `panel` | Samenvouwbaar paneel met kop en gridbody. |
| `separator` | Horizontale/verticale scheiding. |
| `basic(tag, options?, children?)` | Semantisch basiselement (`div`, `section`, `h1`-`h6`, lijsten, ...) of `fragment`. |
| `icon(name, options?)` | Vooraf ingesteld ingebouwd SVG-pictogram. |
| `label(text?, options?)` / `badge(text?, options?)` | Tekstlabel en badge (modelgebonden, i18n-/formaatgeschikt). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Calloutbanner met pictogram + bericht; `callout.info/success/question/warn/error` leveren vooraf ingestelde soorten. |
| `optionsLabel({options, $field, ...})` | Weergavetekst van de geselecteerde optie(s). |
| `button(text, options?)` | Knop; `text` is een string, React-node of paginanode. |
| `actions({tailing, ...})` | Dropdown-actiemenu met native popup-/toetsenbordondersteuning. |
| `buttonBar` / `buttonBar.compact` | Knopbalk met leading/tailing-groepen. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Tekst-/wachtwoordinvoer gebonden aan `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Opgemaakte getal-, integer- of datum-tijdingevoer; datum-tijdpatronen bezitten `valueFormat`, `defaultValue` en `charPlaceholderOnEmpty`. |
| `textarea(options)` | Meerregelige tekstinvoer. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Enkele checkbox-/radiobesturingselementen. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Optiegebaseerde multibesturingselementen en dropdowns met statische/sync-/async-opties. |
| `datetime({...})` / `date({...})` / `time({...})` | Datum-tijd-, datum- en tijdkiezers met kalender-/tijdpopup; weergavestandaarden zijn `@d/ymd :hns`, `@d/ymd` en `@d:hns`. |
| `upload({upload, download, ...})` | Knop-, sleepplaats- of galerij-upload. |
| `tabs({content, ...})` | Tabbladen met paginainhoudkoppen/bodies. |
| `table({headers, columns, ...})` | Gegevenstabel met sorteren, filteren, fuzzy zoeken, paginering en footeracties. |
| `pagination(options)` | Pagineringselement met modelbinding en callbacks. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Overlaysjablonen met een unieke id; benoemde handle-shorthands zetten de id op de methodenaam, en presets gebruiken geneste handles of een expliciete `id` bij directe aanroepen. |
| `hxc(component, options?, children?)` | Ontsnappingsmogelijkheid voor een HX React-component met gedeelde paginaprops. |
| `rc(type, props?, children?)` | Geavanceerde ontsnappingsmogelijkheid voor standaard React-componenten/tags. |

## Documentatiekaart

| Gebied | Pagina | Inhoud |
| --- | --- | --- |
| Gids | [Overzicht](/page/overview) | Installeren, snelstart, layoutroots, nodecatalogus. |
| Gids | [Concepten](/page/concepts) | Gewone databomen, gedeelde props, modelbinding, validatie en renderen. |
| Layout | [Indeling](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, layouttokens. |
| Weergave | [Weergave](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Formulier | [Formulierinvoer](/page/form-inputs) | `input`, format-invoer, `textarea`, `checkbox`, `radio`. |
| Formulier | [Formulieropties en keuzevelden](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Structuur | [Acties en structuur](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Overlays](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, benoemde handles, `context.overlay`. |
| Ontwikkeling | [Ontsnappingsmogelijkheden](/page/escape-hatch) | `hxc` en `rc`. |
| Ontwikkeling | [Runtime en validatie](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, foutresultaten. |
| Ontwikkeling | [AI-vocabulaire](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, schema, gids en patronen. |

## Gewone data en AI-auteurschap

Omdat de boom gewone data is, kan deze worden geïnspecteerd, getest, opgeslagen en gegenereerd door AI:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Het machinaal leesbare vocabulaire is een statische JSON-asset die wordt meegeleverd op `@hxbl/page/ai/vocabulary.json`; het is beschikbaar zonder de bibliotheek te draaien en zonder te vertrouwen op runtime-exports. Zie [AI-vocabulaire](/page/ai-vocabulary).

## Licentie

Niet-commercieel gebruik is gelicentieerd onder MIT-voorwaarden. Commercieel gebruik vereist gratis registratie en certificering. Elk commercieel project moet afzonderlijk worden geregistreerd. Zie [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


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
