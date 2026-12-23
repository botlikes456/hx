# @hxbl/page

`@hxbl/page` ist eine kleine, lesbare Seiten-DSL für das HX-Designsystem. Eine Seite wird als einfacher Baum geschrieben, sodass der Code auf dem Bildschirm dieselbe Gestalt hat wie die Seite auf dem Bildschirm. Konstruktoren liefern einfache Objekte und rendern selbst nie etwas; `renderRoot` validiert den Baum und rendert ihn über dieselben HX-React-Komponenten, die unter [`@hxbl/components`](/components/overview) dokumentiert sind.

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

## Installation

```bash
pnpm add @hxbl/page
```

`@hxbl/components` und `@hxbl/data` werden automatisch als Laufzeitabhängigkeiten hereingezogen. Importiere das Komponenten-Stylesheet einmal im App-Einstiegspunkt, zum Beispiel `import '@hxbl/components/hx-components.css';`. Die Seiten-DSL rendert HX-Komponenten, bündelt aber nicht deren CSS.

## Schnellstart

Das Beispiel baut eine Flex-Spaltenwurzel mit einer Aktionszeile und rendert sie mit `renderRoot`. `renderRoot` validiert den Baum, rendert ihn und hüllt das Ergebnis in `HxRoot`, sodass das zurückgegebene Element direkt gemountet werden kann. Verwende `renderPage`, wenn die Anwendung bereits ein `HxRoot` bereitstellt.

## Das Seitenlayout wählen

Die Seitenwurzel muss zuerst ihren Layout-Modus wählen:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Jeder Konstruktor nimmt zuerst die Parent-Optionen und zuletzt die Children. Jeder Teil kann weggelassen werden, sodass `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` und `page.flex.vertical({gapY: 'md'}, [...])` alle gültig sind.

`page.flex` und `page.grid` bauen dieselben `$hx-flex`- und `$hx-grid`-Knoten wie die verschachtelten `flex`- und `grid`-Konstruktoren; der einzige Unterschied ist der Marker `data-hx-page`, den sie dem Wurzelknoten hinzufügen. Die Seitenwurzel ist einfach der äußerste Flex- oder Grid-Knoten — es gibt keinen eigenen Seitennodentyp.

## Optionen, Props und Gruppen

Das Optionsobjekt flacht Komponenten-Props auf die oberste Ebene ab (`gapX`, `alignItems`, `$visible`, `$model`, ...). DOM-Attribute, CSS, Event-Handler und der Tooltip sind separate Gruppen:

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

- `$attrs` — durchgereichte DOM-Attribute, einschließlich reaktiver `data-*`-Werte.
- `$style` — Inline-CSS.
- `$events` — `onXxx`-Handler mit der Signatur `(event, model, context)`.
- `$tooltip` — Text, ein Seitenknoten oder `{content, position, showDelay, hideDelay}`.

Jeder Knoten akzeptiert die Gruppen, die sein gerendertes Element unterstützt; siehe [Konzepte](/page/concepts) für die vollständigen Regeln und die gemeinsamen `$`-präfixierten Props.

## Knotenkatalog

| Knoten | Bedeutung |
| --- | --- |
| `page.flex.vertical(children)` oder `(options, children)` | Flex-Seite, von oben nach unten angeordnet. |
| `page.flex.horizontal(children)` oder `(options, children)` | Flex-Seite, von links nach rechts angeordnet. |
| `page.grid(children)` oder `(options, children)` | Grid-Seite; `page.grid.c12/c15/c16` legt die Spaltenanzahl fest. |
| `flex` / `flex.horizontal` / `flex.vertical` | Verschachtelter Flex-Container. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Verschachtelter Grid-Container. |
| `box` | Gestalteter Gruppierungscontainer mit Modellweitergabe. |
| `panel` | Einklappbares Panel mit Kopfzeile und Grid-Body. |
| `separator` | Horizontale/vertikale Trennlinie. |
| `basic(tag, options?, children?)` | Semantisches Basis-Element (`div`, `section`, `h1`-`h6`, Listen, ...) oder `fragment`. |
| `icon(name, options?)` | Integriertes SVG-Icon-Preset. |
| `label(text?, options?)` / `badge(text?, options?)` | Text-Label und Badge (modellgebunden, i18n-/formatfähig). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Callout-Banner mit Icon + Nachricht; `callout.info/success/question/warn/error` liefern Preset-Arten. |
| `optionsLabel({options, $field, ...})` | Anzeigetext der ausgewählten Option(en). |
| `button(text, options?)` | Button; `text` ist ein String, React-Knoten oder Seitenknoten. |
| `actions({tailing, ...})` | Dropdown-Aktionsmenü mit nativer Popup-/Tastaturunterstützung. |
| `buttonBar` / `buttonBar.compact` | Button-Leiste mit führenden/nachgestellten Gruppen. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Text-/Passwort-Eingabefeld, gebunden an `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Formatiertes Zahlen-, Ganzzahl- oder Datetime-Eingabefeld; Datetime-Muster besitzen `valueFormat`, `defaultValue` und `charPlaceholderOnEmpty`. |
| `textarea(options)` | Mehrzeiliges Texteingabefeld. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Einzelne Checkbox-/Radio-Steuerelemente. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Optionsbasierte Mehrfachsteuerelemente und Dropdowns mit statischen/synchronen/asynchronen Optionen. |
| `datetime({...})` / `date({...})` / `time({...})` | Datetime-, Datums- und Uhrzeit-Picker mit Kalender-/Uhrzeit-Popup; Anzeigestandards sind `@d/ymd :hns`, `@d/ymd` und `@d:hns`. |
| `upload({upload, download, ...})` | Button-, Drag-and-Drop- oder Galerie-Upload. |
| `tabs({content, ...})` | Tabs mit Seiteninhalt-Kopfzeilen/-Bodys. |
| `table({headers, columns, ...})` | Datentabelle mit Sortierung, Filterung, Fuzzy-Suche, Pagination und Fußzeilen-Aktionen. |
| `pagination(options)` | Pagination-Steuerelement mit Modellbindung und Callbacks. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Overlay-Vorlagen mit eindeutiger ID; benannte Handle-Kurzformen legen die ID auf den Methodennamen fest, und Presets verwenden verschachtelte Handles oder eine ausdrückliche `id` bei direkten Aufrufen. |
| `hxc(component, options?, children?)` | Escape Hatch für eine HX-React-Komponente mit gemeinsamen Props der Seite. |
| `rc(type, props?, children?)` | Fortgeschrittener Escape Hatch für Standard-React-Komponenten/-Tags. |

## Dokumentationsübersicht

| Bereich | Seite | Inhalt |
| --- | --- | --- |
| Leitfaden | [Übersicht](/page/overview) | Installation, Schnellstart, Layout-Wurzeln, Knotenkatalog. |
| Leitfaden | [Konzepte](/page/concepts) | Reine Datenbäume, gemeinsame Props, Modellbindung, Validierung und Rendering. |
| Layout | [Layout](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, Layout-Tokens. |
| Anzeige | [Anzeige](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Formular | [Formulareingaben](/page/form-inputs) | `input`, formatierte Eingaben, `textarea`, `checkbox`, `radio`. |
| Formular | [Formularoptionen und Picker](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Struktur | [Aktionen und Struktur](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Overlays](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, benannte Handles, `context.overlay`. |
| Entwicklung | [Escape Hatches](/page/escape-hatch) | `hxc` und `rc`. |
| Entwicklung | [Runtime und Validierung](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, Fehlerergebnisse. |
| Entwicklung | [KI-Vokabular](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, Schema, Guide und Muster. |

## Reine Daten und KI-Autorenschaft

Weil der Baum reine Daten sind, kann er von KI inspiziert, getestet, gespeichert und generiert werden:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Das maschinenlesbare Vokabular ist ein statisches JSON-Asset, das unter `@hxbl/page/ai/vocabulary.json` mitgeliefert wird; es ist verfügbar, ohne die Bibliothek auszuführen und ohne auf Laufzeit-Exporte angewiesen zu sein. Siehe [KI-Vokabular](/page/ai-vocabulary).

## Lizenz

Nichtkommerzielle Nutzung ist unter MIT-Bedingungen lizenziert. Kommerzielle Nutzung erfordert eine kostenlose Registrierung und Zertifizierung. Jedes kommerzielle Projekt muss separat registriert werden. Siehe [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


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
