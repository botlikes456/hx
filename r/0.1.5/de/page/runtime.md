# Runtime und Validierung

Konstruktoren bauen nur reine Daten. Die Runtime validiert den Baum und rendert ihn in HX-React-Elemente. Die öffentlichen Einstiegspunkte werden aus der Paketwurzel exportiert, zusammen mit den Knotentypen und der Klasse `HxPageRuntime`.

## Rendering

### `renderRoot(node, initializer?)`

Validiert den Baum, rendert ihn und hüllt das Ergebnis in `HxRoot`, sodass das zurückgegebene Element direkt ohne zusätzliche Provider-Einrichtung gemountet werden kann. Der Wurzelknoten muss ein `$hx-flex`- oder `$hx-grid`-Knoten sein (verwende `page.flex` oder `page.grid`, um ihn als Seitenwurzel zu markieren).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Validiert den Baum und rendert ihn ohne Umhüllung in `HxRoot`. Verwende es, wenn die Anwendung bereits ein `HxRoot` bereitstellt (zum Beispiel in einer App-Hülle oder in den Demo-Seiten der Dokumentation). Sowohl `renderRoot` als auch `renderPage` akzeptieren optional [`PageInitOptions`](#page-initialization). Wenn der Baum ungültig ist, liefern sie ein `<pre>`-Element, statt zu werfen; der Text des Elements listet jedes Validierungsproblem als nummerierte Zeilen `Path=..., Message=...` auf:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Das Rendering durchläuft den Baum rekursiv: Seitenknoten delegieren an den registrierten Renderer für ihren `$nodeType`, Arrays und Inhalts-Slots werden rekursiv gerendert, und React-Knoten werden unverändert durchgereicht.

### Seiteninitialisierung

`renderRoot(node, initializer?)` und `renderPage(node, initializer?)` akzeptieren ein `PageInitOptions`-Objekt für asynchrones Setup auf Seitenebene:

| Option | Typ | Verhalten |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Optional. Löst die aktuelle Autorisierung auf, die an den Modellabruf übergeben wird. |
| `params` | `() => PageParameters` | Optional. Liest Seitenparameter synchron, die an den Modellabruf übergeben werden. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Optional. Ruft das Seitenmodell ab; das Ergebnis wird vor dem Rendern als Wurzel-`$model` angehängt. |
| `ReadyPage` | `FC<ReadyPageProps>` | Optional. Rendert `{page}`, während die Initialisierung läuft. |
| `ErrorPage` | `FC<ErrorPageProps>` | Optional. Rendert `{page, error, reload}`, wenn `authorize`, `params` oder `model` wirft; der Aufruf von `reload()` setzt die Initialisierung zurück und versucht sie erneut. |
| `Page` | `FC<PageProps>` | Optionaler fortgeschrittener Wrapper, der den Standard `PageWithHxRoot` (für `renderRoot`) oder `PageWithoutHxRoot` (für `renderPage`) ersetzt; erhält `{page, options}`. |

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

Die Initialisierung läuft beim Mounten der Seite und wird zurückgesetzt/erneut ausgeführt, wann immer sich die `page`-Prop ändert. `authorize`, `params` und `model` laufen in dieser Reihenfolge; ein Fehler setzt den Fehlerzustand und rendert `ErrorPage` statt der Seite. Die Validierung läuft vor der Initialisierung, sodass eine Seite, deren Nachfahren `$field` binden, ein Platzhalter-Wurzel-`$model` tragen (wie oben) oder die Validierung deaktivieren sollte.

## Validierung

### `validatePage(tree)`

Validiert jeden von Konstruktoren erzeugten oder als reine Daten geschriebenen Baum und sammelt jedes Problem, statt zu werfen. Der zurückgegebene Collector besitzt `result()`:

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

Ein Knoten ohne `$nodeType` meldet den Knotenpfad selbst:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

Die Ergebnisform ist:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Pfade identifizieren den fehlerhaften Knoten und das Feld: Der Wurzelpfad ist der Wurzel-`$nodeType`; Kinder werden als `parent[index] > $hx-child` adressiert; verschachtelte Felder verwenden `parent.field` oder `parent > $tooltip > $hx-child`.

Die Validierung prüft:

- Knotenform sowie Vorhandensein und Registrierung von `$nodeType`; unbekannte Knotentypen melden `Unknown node type "..."`.
- Erforderliche Felder, Feldtypen, Enum-Werte, Literalwerte und Inhaltswerte (nicht leere Strings, Seitenknoten, React-Knoten, Arrays).
- Reaktiven Zustand, Änderungsregeln, Validierungsregeln, Tooltip-Schlüssel/-Positionen/-Verzögerungen, DOM-Gruppen (`$attrs`/`$style`/`$events`) und with-label-/with-check-Felder.
- Modellbindung: `$model` ist erforderlich, sofern ein Vorfahren-Container es über die Modellweitergabe bereitstellt; `$field` ist bei Einzelfeld-Formularknoten erforderlich.
- Overlay-Vorlagen-IDs: IDs müssen im gesamten Seitenbaum eindeutig sein (es sei denn, dasselbe Knotenobjekt wird zweimal referenziert, was trotzdem als Duplikat abgelehnt wird); Modell-Daten und React-Elemente werden beim Durchlauf ignoriert.

### Konfigurationsschalter

Die Validierung und die KI-Hinweiskonsolenmeldung `[hx-page]` sind außerhalb der Produktion standardmäßig aktiviert und in der Produktion deaktiviert (`NODE_ENV=production` oder `import.meta.env.PROD` / `MODE=production`). In der Produktion liefert `validatePage(tree).result()` `{valid: true, errors: []}`, ohne den Baum zu durchlaufen, und `renderPage` / `renderRoot` rendern direkt.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Die Hinweismeldung wird bei jeder Validierung oder jedem Rendern protokolliert, unabhängig davon, ob die Validierung erfolgreich ist oder fehlschlägt, und unabhängig vom Validierungsschalter.

## Exporte und Typen

Die Paketwurzel (`@hxbl/page`) exportiert:

- Konstruktoren: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Konstanten: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Typen: Knoten- und Optionstypen wie `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode` und die komponentenspezifischen Knoten-/Optionstypen.

`HxPageRuntime` ist die Klasse hinter den exportierten Runtime-Hilfsfunktionen. Sie enthält die Knotenregistry (`register(type, render, validate)`), die Methoden `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, Knotenfabrik-Hilfsfunktionen (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) und gemeinsame Hilfsfunktionen (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Standardseiten müssen sie nicht direkt aufrufen; sie ist für fortgeschrittene Integrationen und benutzerdefinierte Knoten öffentlich.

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
