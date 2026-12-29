# Label

## Grundlegende Verwendung

Gestaltetes Text-Label mit Hover-/Aktiv-Zuständen und optionaler Modellbindung. Rendert `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Label-Inhalt. Präfix `~` für i18n-Schlüssel; schreibe `\~`, um eine wörtliche führende `~` anzuzeigen. Wird ignoriert, wenn sowohl `$model` als auch `$field` angegeben sind |
| `color` | `HxColor` | — | Textfarbe |
| `opaque` | `boolean` | — | Deckenden Hintergrund hinter dem Text anzeigen |
| `clickable` | `boolean` | — | `cursor: pointer`-Stil |
| `hoverable` | `boolean` | — | Hover-Visualeffekt aktivieren |
| `hovered` | `boolean` | — | Hover-Zustand erzwingen (gesteuert) |
| `active` | `boolean` | — | Aktiv-/Gedrückt-Zustand erzwingen (gesteuert) |
| `borderRadius` | `HxBorderRadius` | — | Eckenradius des Rahmens |
| `valueUseI18N` | `boolean` | `false` | i18n auf den aus `$model` / `$field` gelesenen Wert anwenden. Statisches `text` wird stattdessen über sein `~`-Präfix aufgelöst |
| `format` | `HxFormats` | — | Formatkonverter, angewendet auf jeden Label-Text, einschließlich statischem `text`. Ein vordefinierter Code (`ng` / `nf0`-`nf6` (englische Gruppierung), `df` / `tf` / `dtf`) oder eine `(value) => ReactNode`-Funktion; jeder andere Code, einschließlich lokalisierter Varianten der vordefinierten, muss zuerst über `HxFmt.install(code, func, languageCode?)` registriert werden |
| `paddingX` | `HxLabelPaddingX` | — | Horizontales Padding (`HxPadding` oder `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Vertikales Padding |
| `indent` | `boolean` | — | Den Inhalt auf beiden Seiten inline-eingerückt halten, wie `paddingX="text-indent"` |
| `singleLineEllipsis` *(Datenattribut)* | — | — | Keine Prop; Eingabefelder setzen `data-hx-label-single-line-ellipsis` auf reine Text-Labels, sodass sie einzeilig mit Auslassungspunkten bei Überlauf rendern (Element-Kinder behalten das Standard-Flex-Layout) |
| `data-hx-label-input-embed` *(Datenattribut)* | — | — | Vom Benutzer gesetzter Marker für ein Label, das in ein Präfix/Suffix des Eingabefelds eingebettet ist; verknüpft Höhe, Padding und Zustandsfarben mit dem umgebenden Eingabefeld (Komponenten setzen es auch intern für ihre eigenen eingebetteten Labels) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(Datenattribut)* | — | — | Vom Benutzer gesetzter Marker für eingebettete Text-Labels auf der führenden/nachgestellten Seite eines Eingabefelds; erfordert `data-hx-label-input-embed`, fügt das standardmäßige horizontale Padding hinzu (auf 4px auf der iconzugewandten Seite neben einem Icon-Label verengt) und entfernt doppeltes linkes Padding zwischen folgenden Text-Labels auf derselben Seite. Nicht auf Icon-Labels verwenden |
| `data-hx-label-svg-icon` *(Datenattribut)* | — | — | Vom Benutzer gesetzter Marker für ein rein eingebettetes Icon-Label; dimensioniert das Label als Quadrat und zentriert das Icon. Erfordert `data-hx-label-input-embed` und darf nicht mit den Präfix-/Suffix-Markern kombiniert werden |
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Wenn gebunden, wird der Modellfeldwert statt `text` angezeigt |

## Native DOM-Events

Alle `<span>`-Events werden durchgereicht. Nützlich, wenn `clickable` oder `hoverable` aktiviert ist: `onClick`, `onMouseEnter`, `onMouseLeave`. Ansonsten ist Label typischerweise ein reines Anzeigeelement und braucht keine Event-Listener.

## Globale Konfiguration

Setzt die Standardwerte für jedes `HxLabel`. Standards werden zur Renderzeit gelesen, sodass die Konfiguration global und sofort gilt; eine an ein Label übergebene Prop gewinnt immer.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Interaktive Zustände

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
