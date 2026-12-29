# Runtime en validatie

Constructors bouwen alleen gewone data. De runtime valideert de boom en rendert deze naar HX React-elementen. De publieke ingangspunten worden geëxporteerd vanuit de package-root samen met de nodetypen en de klasse `HxPageRuntime`.

## Renderen

### `renderRoot(node, initializer?)`

Valideert de boom, rendert deze en wikkelt het resultaat in `HxRoot`, zodat het teruggegeven element direct kan worden gemount zonder extra providersetup. De rootnode moet een `$hx-flex`- of `$hx-grid`-node zijn (gebruik `page.flex` of `page.grid` om deze als paginaroot te markeren).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Valideert de boom en rendert deze zonder in `HxRoot` te wikkelen. Gebruik het wanneer de applicatie al een `HxRoot` levert (bijvoorbeeld in een app-shell of de docs-demo's). Zowel `renderRoot` als `renderPage` accepteren optionele [`PageInitOptions`](#page-initialization). Wanneer de boom ongeldig is, geven ze een `<pre>`-element terug in plaats van te gooien; de tekst van het element somt elk validatieprobleem op als genummerde regels `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Renderen loopt recursief door de boom: paginanodes dispatchen naar de geregistreerde renderer voor hun `$nodeType`, arrays en contentslots worden recursief gerenderd, en React-nodes worden ongewijzigd doorgegeven.

### Pagina-initialisatie

`renderRoot(node, initializer?)` en `renderPage(node, initializer?)` accepteren een `PageInitOptions`-object voor asynchrone setup op paginaniveau:

| Optie | Type | Gedrag |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Optioneel. Resolveert de huidige autorisatie, doorgegeven aan de modelfetch. |
| `params` | `() => PageParameters` | Optioneel. Leest paginaparameters synchroon, doorgegeven aan de modelfetch. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Optioneel. Haalt het paginamodel op; het resultaat wordt vóór het renderen als root-`$model` gekoppeld. |
| `ReadyPage` | `FC<ReadyPageProps>` | Optioneel. Rendert `{page}` terwijl initialisatie bezig is. |
| `ErrorPage` | `FC<ErrorPageProps>` | Optioneel. Rendert `{page, error, reload}` wanneer `authorize`, `params` of `model` gooit; `reload()` aanroepen reset en probeert initialisatie opnieuw. |
| `Page` | `FC<PageProps>` | Optionele geavanceerde wrapper die de standaard `PageWithHxRoot` (voor `renderRoot`) of `PageWithoutHxRoot` (voor `renderPage`) vervangt; ontvangt `{page, options}`. |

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

Initialisatie draait wanneer de pagina mount en reset/loopt opnieuw wanneer de prop `page` verandert. `authorize`, `params` en `model` draaien in die volgorde; een fout zet de foutstatus en rendert `ErrorPage` in plaats van de pagina. Validatie draait vóór initialisatie, dus een pagina waarvan afstammelingen `$field` binden moet een placeholder-root-`$model` dragen (zoals hierboven) of validatie uitschakelen.

## Validatie

### `validatePage(tree)`

Valideert elke boom die door constructors is geproduceerd of als gewone data is geschreven en verzamelt elk probleem in plaats van te gooien. De teruggegeven collector heeft `result()`:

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

Een node zonder `$nodeType` rapporteert het nodepad zelf:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

De resultaatvorm is:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Paden identificeren de falende node en het veld: het rootpad is de root-`$nodeType`; children worden geadresseerd als `parent[index] > $hx-child`; geneste velden gebruiken `parent.field` of `parent > $tooltip > $hx-child`.

Validatie controleert:

- Nodevorm en aanwezigheid en registratie van `$nodeType`; onbekende nodetypen rapporteren `Unknown node type "..."`.
- Verplichte velden, veldtypen, enumwaarden, letterlijke waarden en inhoudswaarden (niet-lege strings, paginanodes, React-nodes, arrays).
- Reactieve status, change-regels, validatieregels, tooltipsleutels/posities/vertragingen, DOM-groepen (`$attrs`/`$style`/`$events`) en with-label-/with-check-velden.
- Modelbinding: `$model` is vereist tenzij een vooroudercontainer het via modeldoorgifte levert; `$field` is vereist op enkelveldsformuliernodes.
- Ids van overlaysjablonen: ids moeten uniek zijn over de hele paginaboom (tenzij hetzelfde nodeobject twee keer wordt gerefereerd, wat nog steeds als duplicaat wordt afgewezen), waarbij modeldata en React-elementen tijdens de walk worden genegeerd.

### Configuratieschakelaars

Validatie en het AI-richtingconsolebericht van `[hx-page]` zijn standaard ingeschakeld buiten productie en uitgeschakeld in productie (`NODE_ENV=production` of `import.meta.env.PROD` / `MODE=production`). In productie geeft `validatePage(tree).result()` `{valid: true, errors: []}` terug zonder de boom te doorlopen, en renderen `renderPage` / `renderRoot` direct.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Het richtingbericht wordt gelogd bij elke validatie of render, ongeacht of validatie slaagt of faalt, onafhankelijk van de validatieschakelaar.

## Exports en typen

De package-root (`@hxbl/page`) exporteert:

- Constructors: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Constanten: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Typen: node- en optietypen zoals `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, en de componentspecifieke node-/optietypen.

`HxPageRuntime` is de klasse achter de geëxporteerde runtimehelpers. Deze bevat het noderegister (`register(type, render, validate)`), de methoden `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, node-fabriekshelpers (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) en gedeelde helpers (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Standaardpagina's hoeven deze niet direct aan te roepen; hij is openbaar voor geavanceerde integraties en aangepast nodewerk.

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
