# Konzepte

Die Seiten-DSL ist die deklarative Form der HX-React-Komponenten: Jeder Knoten rendert genau eine HX-Komponente, sodass ein Seitenbaum logisch identisch damit ist, dieselben Komponenten in React/JSX zu schreiben. Diese Seite erklärt die Konventionen, die für alle Knoten gelten.

## Eine Seite ist ein reiner Datenbaum

Konstruktoren liefern einfache Objekte mit einem `$nodeType`-Diskriminator. Container-Children leben in `$children`, immer zuletzt. Kein Konstruktor rendert etwas; gerendert wird nur in `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Der Diskriminator hat das Präfix `$`, damit er niemals mit einer Komponenten-Prop oder einem DOM-Attribut kollidieren kann. Komponenten-Props wie `color`, `variant` und `$disabled` stehen auf der obersten Ebene des Knotens.

Container-Knoten sind `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` und `drawer`. Andere containerähnliche Knoten (`tabs`, Tabellenzellen) tragen verschachtelten Seiteninhalt stattdessen in ihren Feldern. Inhalts-Slots akzeptieren Strings, Zahlen, React-Elemente, Arrays und verschachtelte Seitenknoten, wo der Feldtyp `PageContentOrReactNode` ist.

## Aufrufkonventionen der Konstruktoren

Jeder Konstruktor nimmt zuerst die Parent-Optionen und zuletzt die Children; jeder Teil kann weggelassen werden, wo die Komponente ohne ihn Sinn ergibt:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Fabriken mit einem Content-first-Argument folgen derselben Idee für ihr Label oder ihre Nachricht:

| Aufruf | Erstes Argument | Hinweise |
| --- | --- | --- |
| `button(text, options?)` | Label-Text oder Inhalt | `text` ist erforderlich. |
| `label(text?, options?)` | Label-Text oder Inhalt | Lass `text` weg, wenn über `$model`/`$field` gebunden; `label(options)` ist ebenfalls gültig. |
| `badge(text?, options?)` | Badge-Text oder Inhalt | Lass `text` weg, wenn über `$model`/`$field` gebunden; `badge(options)` ist ebenfalls gültig. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Label-Text oder Inhalt des Steuerelements | Lass den Text weg, wenn das Steuerelement unbeschriftet ist; `checkbox(options)` ist ebenfalls gültig. |
| `basic(tag, options?, children?)` | Semantisches Tag | `tag` ist einer der `HxBasicTag`-Werte oder `fragment`. |
| `icon(name, options?)` | Preset-Icon-Name | Verwendet einen der 62 integrierten Icon-Namen. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | nur Optionen | Format-Varianten nehmen das Muster zuerst: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | nur Optionen | `callout.<kind>({message, ...})` liefert die Preset-Art. |
| `page.flex.*` / `page.grid.*` | Optionen und/oder Children | Markiert den gebauten Knoten als Seitenwurzel. |

## Props und die vier Gruppen

Komponenten-Props werden auf die oberste Ebene eines Knotens abgeflacht. Vier Gruppen bleiben getrennt, weil sie DOM-Anliegen oder seitenebene Komposition und keine Komponenten-Props sind:

- `$attrs` — durchgereichte DOM-Attribute des gerenderten Elements.
- `$style` — Inline-CSS (`CSSProperties`).
- `$events` — DOM-Event-Handler mit der Signatur `(event, model, context)`.
- `$tooltip` — Text, Seiteninhalt oder `{content, position, zIndex, showDelay, hideDelay}`.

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

`$attrs` akzeptiert ein Objekt oder ein Array von Attributnamen:

- Die Objektform ordnet HTML-Attributen einfache Werte zu. `data-*`-Attribute akzeptieren zusätzlich eine Funktion `(model, context) => value`, die bei jeder Änderung aus dem Modell neu berechnet wird. Bei `data-*`-Werten rendert `true` als leerer Attributwert, `false`/`null`/`undefined` lassen das Attribut weg, und andere Werte werden in Strings umgewandelt.
- Die Array-Form ist Kurzschreibweise, wenn jedes Attribut ein Flag mit leerem String ist, zum Beispiel `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Innerhalb der Objektform listet `emptyValued` Attribute auf, die als leerer String geschrieben werden, sodass Flags und wertbehaftete Attribute in einem Objekt gemischt werden können:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Ausdrückliche Eigenschaften haben Vorrang vor demselben Namen in `emptyValued`. Die verfügbaren Attributnamen hängen vom gerenderten Element ab; der Abschnitt `bases` im Vokabular listet sie pro Elementtyp auf.

Für benutzerdefiniertes Styling oder das Auffinden von Komponenten bevorzuge `data-*`-Attribute gegenüber `className`. Komponenten schreiben ihre eigenen `data-hx-*`-Attribute außerdem automatisch (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, Wrapper-Marker, Zustandsmarker, ...). Übergib diese generierten Attribute nicht über `$attrs`.

### `$events`

Handler erhalten `(event, model, context)`:

- `event` ist das synthetische React-Event.
- `model` ist das aufgelöste reaktive Modell (ausdrücklich oder geerbt; `undefined`, wenn keins vorhanden).
- `context` ist der HX-Kontext (`overlay`, `checks`, Tooltip, Hierarchie, Theme und Sprache).

Die verfügbaren `onXxx`-Namen hängen vom gerenderten Element ab. `onClick`-Handler von Button und Label sind durch den Schutz vor wiederholten Events der Komponente (AEMT) gesichert: Solange ein Handler noch läuft, wird ein zweiter Klick ignoriert; ein Handler, der ein Promise zurückgibt, hält den Schutz, bis es erfüllt ist.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

Die Objektform akzeptiert genau `content`, `position`, `zIndex`, `showDelay` und `hideDelay`. `content` kann Text, ein Seitenknoten oder ein React-Knoten sein. Icons und Basis-Elemente akzeptieren nur die DOM-Gruppen, die ihre Komponente unterstützt; siehe deren Abschnitte für Details.

## Gemeinsame Hx-Props

Jeder Knoten listet nur die gemeinsamen Props auf, die seine Komponente tatsächlich akzeptiert. Sie sind nicht an jedem Knoten verfügbar.

| Prop | Formen | Bedeutung |
| --- | --- | --- |
| `$model` | `HxObject` | Reaktives Modell, das der Knoten liest und schreibt. Container geben es (oder das aus ihrem eigenen `$field` aufgelöste Untermodell) an direkte Kinder weiter. |
| `$field` | Pfad-String | Feldpfad relativ zum `$model` des Knotens; unterstützt `a.b`, `a.b.[0]`, `./`, `../` und `/abs`. Der aufgelöste Pfad wird automatisch als `data-hx-model-path` verfügbar gemacht. |
| `$visible` | Boolean \| `(model) => boolean` \| Monitor | Ob das Element sichtbar ist (Standard `true`). Versteckte Elemente erhalten `data-hx-visible="no"`. |
| `$disabled` | Boolean \| `(model) => boolean` \| Monitor | Ob das Element deaktiviert ist (Standard `false`). |
| `$readonly` | Boolean \| `(model) => boolean` \| Monitor | Schreibgeschützter Zustand bei input, format-input, textarea und Datetime-Pickern. |
| `$change` | `{on, handle}` \| Array von Regeln | Modelländerungs-Listener; gib `'repaint'` (oder ein Array, das es enthält) zurück, um ein Neuzeichnen anzufordern. |
| Größen | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Größen-Tokens (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Padding-Tokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Margin-Tokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Rahmen | `border`, `borderRadius` | Rahmen-Flag und Radius-Token. |
| Zellplatzierung | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Zellplatzierung innerhalb eines Flex- oder Grid-Parents. Sie bilden intern auf die Style-Props `fGrow` / `gCol` der Komponente ab. |

Anwendungshinweise:

- `HxStdProps`-Komponenten ergänzen `$visible` + `$change`; `HxEditProps` ergänzt `$disabled`; schreibgeschützte Felder ergänzen `$readonly`; Einzelfeld-Formularkomponenten ergänzen `$model`/`$field`, wobei `$field` erforderlich ist.
- `HxCommonProps` ergänzt die Größen-, Abstands-, Rahmen- und Zellplatzierungs-Props; Knoten können außerdem die DOM-Gruppen und `$tooltip` akzeptieren, wie in ihrer Feldmenge aufgeführt.
- `$disabled` fehlt bei `flex`, `grid`, `panel`, `tabs`, `table` und `pagination`. Overlay-Knoten nehmen keine Größen-/Abstands-Tokens an; sie stellen stattdessen overlay-spezifische Felder bereit.
- `basic`-Elemente akzeptieren nur `$model` und die DOM-Gruppen; `icon` akzeptiert nur Margins, `$style` und `data-hx-*`-`$attrs`.
- Die `$model`-Weitergabe läuft durch `flex`, `grid`, `box`, `panel`, `tabs` und `basic`. Ein ausdrückliches `$model` am Kind überschreibt das geerbte. Overlay-Vorlagen erhalten das Modell, das an `context.overlay.show(id, model)` übergeben wurde.

### Formen des reaktiven Zustands

Die Boolean-, Funktions- und Monitor-Formen funktionieren für `$visible`, `$disabled` und `$readonly` auf dieselbe Weise:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

Die Funktionsform wird beim Mounten und beim Ändern der Funktionsidentität ausgewertet, aber bei Modelländerungen nicht neu ausgewertet. Verwende die Monitor-Form für modellgesteuerten Zustand. In einem Monitor ist `on` ein Pfad oder ein Array von Pfaden relativ zu `$model`; `handle` liefert den neuen Boolean; `default` liefert den Anfangswert, ohne `handle` aufzurufen. Eine `undefined`-Rückgabe wird bei `$visible` als `true` und bei `$disabled`/`$readonly` als `false` behandelt.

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

`$change` akzeptiert eine Regel oder ein Array von Regeln. Es erfordert `$model`, um die Pfade aufzulösen und zu abonnieren. Gib `null`, `undefined`, nichts oder einen anderen Wert zurück, um kein Neuzeichnen anzufordern.

## Modellbindung und Vererbung

Erstelle ein Modell mit `ERO.reactive` aus [`@hxbl/data`](/data/overview), binde den Wurzelcontainer mit `$model` und lass Nachfahren `$field` verwenden:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Ein Container mit `$field` löst diesen Pfad als Untermodell auf, bevor er es an Kinder weitergibt; verschachtelte Container setzen die Weitergabe fort. Nachfolgende Knoten können daher `$model` weglassen und `$field` relativ zum geerbten Modell verwenden. Die Pfadsyntax unterstützt Punktpfade, Array-Indizes (`items.[0].name`), punktrelative (`./name`), parent-relative (`../name`) und absolute (`/customer.name`) Formen.

Wenn ein Modell gebunden ist, erhält das gerenderte Element `data-hx-model-path` mit dem aufgelösten Pfad, zum Beispiel `data-hx-model-path="customer.name"`. Es wird weggelassen, wenn kein reaktives Modell gebunden ist.

## With-Label- und With-Check-Wrapper

Formularknoten, die Beschriftung und Validierung unterstützen, akzeptieren die Wrapper-Felder direkt, statt zusätzliche Layout-Knoten zu erfordern.

### With-label-Felder

`$label`, `$labelTooltip` und `$labelBox` existieren bei Label und Badge und bei den unterstützten Formularfeldern. Mit `$label` oder `$labelTooltip` rendert der Knoten über `HxWithLabel` und fügt eine Label-Zeile über der Komponente hinzu. Ohne eines von beiden rendert die einfache Komponente, und `$labelBox` wird ignoriert.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` ist Seiteninhalt. `icon` wählt `'required'` (Standard), `'info'`, `'question'` oder einen beliebigen benutzerdefinierten Seiteninhalt/React-Knoten.

### With-check-Felder

`$check`, `alwaysKeepMessageDOM`, `$checkBox` und `$checkMsg` existieren bei Formularknoten mit einem with-check-Wrapper; upload unterstützt `$check` und `$checkMsg`, aber nicht `$checkBox`.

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

`$check` ist eine einzelne Regel:

- `on` — zu überwachende Pfad(e); standardmäßig das `$field` des Knotens. Liste jedes Feld auf, das `handle` liest.
- `handle(event, model, context)` — gib `undefined` zurück, um zu bestehen, einen String für eine Fehlermeldung oder `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — begrenzt, welche manuellen `context.checks.check(...)`-Dispatch-Aufrufe die Regel ausführen; Wertänderungen ignorieren es.
- `alwaysKeepMessageDOM` — das Nachrichtenelement immer rendern, um Layoutverschiebungen zu vermeiden.

Führe mehrere Prüfungen eines Feldes in einem `handle` aus und gib den ersten Fehler zurück.

## Internationalisierung

Strings, die an Komponenten übergeben werden, sind i18n-Schlüssel, wenn ihnen `~` vorangestellt ist, zum Beispiel `label('~Common.Save')`. Das `~`-Präfix wird über das installierte HX-Sprachpaket aufgelöst; maskiere eine wörtliche Tilde mit `\~`. Modellgebundene Werte können mit `valueUseI18N` bei label, badge und button in die Übersetzung einwilligen.

## Validierung und Rendering

`validatePage(tree)` sammelt jedes gefundene Problem, statt einen Fehler zu werfen. `renderRoot` und `renderPage` validieren zuerst und liefern ein `<pre>`-Fehlerelement, das jedes Problem auflistet, wenn der Baum ungültig ist. Siehe [Runtime und Validierung](/page/runtime).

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
