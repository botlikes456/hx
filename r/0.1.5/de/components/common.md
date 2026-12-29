# Allgemeine Konzepte

Gemeinsame Muster, die für alle Hx-Komponenten gelten: globale Konfiguration, Kontexte, Styling-Konvention, Durchreichung nativer Events und gemeinsame Optionstypen.

---

## Globale Konfiguration

Jede Komponentengruppe stellt eine `configHx*()`-Funktion bereit. Standardwerte werden zur Renderzeit gelesen (nicht in Closures eingefangen), sodass die Konfiguration global und sofort gilt.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

Für einen einzelnen Einstiegspunkt akzeptiert `HxSettings.setup(settings)` ein Objekt mit Gruppennamen als Schlüssel (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) und ruft die passenden `configHx*`-Funktionen auf.

### Modellformate

`configHxRoot()` setzt außerdem globale Formatmuster für die Anzeige von Modellwerten:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Kontexte und Theme

| Export | Zweck |
|--------|--------|
| `HxRoot` / `useHxContext` | App-Wurzel; stellt `$model`-Interposition, Theme, Sprache, Overlay, Tooltip, Hierarchie, die Check-Registry `checks` und die globalen Reset-Flags bereit; rendert `data-hx-root` mit einem eindeutigen `data-hx-root-handle` |
| `HxThemeProvider` / `useHxTheme` | Theme-Steuerung: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Das Umschalten schreibt `data-hx-theme` auf die Wurzel-/Portal-Knoten und rendert Kinder nicht neu |
| `HxLanguageProvider` / `useHxLanguage` | Sprachsteuerung (siehe [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` für Overlay-Vorlagen (siehe [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Registrierung pro Vorlageninstanz und Abschluss des Ausblendens |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` und `hide` pro Instanz; aus jedem Kontext über `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Hüllt einen Komponentenkontext in die Vorfahrenkette (spiegelt den React-Baum); mit `useHxHierarchy` / `useHxHierarchyBound` und den DOM-Findern (siehe [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Tooltip-Portal und -Lebenszyklus (siehe [Tooltip](/components/tooltip)) |

`HxRoot` verschachtelt bereits die Theme-, Sprach-, Overlay- und Tooltip-Provider; rendere die einzelnen Provider nur, wenn du außerhalb von ihm baust.

## Tooltip (Zubehör)

Tooltips sind Zubehör, keine eigenständige Komponente. Jede Komponente, die gemeinsame Props akzeptiert, kann über die gemeinsame `tooltip`-Prop einen anhängen; `usePropsToDomExpose` verdrahtet `onMouseEnter` / `onMouseLeave` (nur Hover, nicht Fokus). Für volle Kontrolle verwenden Komponenten den Tooltip-Kontext (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Siehe [Tooltip](/components/tooltip) für die 12 Positionen, die Kontext-API und die `configHxTooltip`-Standardwerte.

---

## Styling-Konvention

Komponenten verwenden `data-*`-Attribute für das Styling — kein CSS-in-JS. Alle Design-Tokens leben in `src/styles/variables/`, pro Kategorie aufgeteilt und über `variables/index.css` zusammengeführt. Komponenten-Stile sind als gemeinsame Regeln in `src/styles/common/` plus Module pro Komponente in `src/styles/components/<name>/` organisiert; jedes Modul setzt die Slot-Styling-Variablen (`--hx-*-this` / `--hx-*-this-default`), die die gemeinsamen Regeln konsumieren, sodass ein Parent oder Konsument einen einzelnen Aspekt einer Komponente überschreibt, indem er einen Slot setzt, statt ihre Interna umzugestalten.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Werte wie `HxColor`, `HxSize`, `HxDirection` usw. sind String-Literal-Vereinigungen, die direkt auf CSS-Custom-Properties abbilden.

### Cascade-Layer

Jedes Stylesheet wird in die Cascade-Layer `hx` importiert: `src/styles/index.css` importiert jede Datei mit `layer(hx)`, und das gebaute `hx-components.css` wird als einzelner `@layer hx { ... }`-Block ausgeliefert. Ungeschichtete Anwendungsstile schlagen daher hx-Stile immer, unabhängig von der Selektor-Spezifität — zum Überschreiben einer Komponentenregel braucht man weder `!important` noch einen stärkeren Selektor.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Design-Tokens folgen derselben Regel: Ein Token in ungeschichtetem CSS zu deklarieren überschreibt den hx-Standard. Komponenten-Schrift-Tokens (`--hx-button-font-family`, `--hx-input-font-family`, ...) verwenden standardmäßig `--hx-font-family`, und jede `font-family`-Deklaration konsumiert ihr Token als kompletten Font-Stack. Füge daher eine generische Familie (wie `system-ui`) in den Token-Wert ein, wenn du es überschreibst.

### Globaler Reset

Die Bibliothek setzt nur das zurück, was sie besitzt. `box-sizing: border-box` und `div { position: relative }` sind auf die Bäume `[data-hx-root]` und `[data-hx-portal-root]` beschränkt, sodass die Host-Seite ihr eigenes Box-Modell behält.

Der Reset von `html` und `body` wird über das Attribut `data-hx-reset-styles` gesteuert:

| Element | Attribut | Umgeschaltet von |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot`-Prop `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot`-Prop `resetBodyStyles` |

Beide sind standardmäßig `true`. Pro Provider oder global abmelden:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Durchreichung nativer DOM-Events

Alle Komponenten reichen native DOM-Events an das zugrunde liegende HTML-Element durch. Events, die nicht intern konsumiert werden, werden durchgereicht. Unterstützte Event-Kategorien pro Elementtyp:

| Element | Events |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Alle oben genannten + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Wie `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Alle Standard-SVG-Zeiger-/Fokus-Events |

---

## Vorübergehende Lähmung

Ein absichtlich seltsam benanntes Attribut, das ein Steuerelement für eine kurze Operation sperrt:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Derzeit berücksichtigt nur `HxSelect` es. Solange das Attribut vorhanden ist, ignoriert das Select-Eingabefeld Zeigeraktivierung, Tastaturaktivierung und die Schaltfläche zum Leeren, sodass das Dropdown nicht geöffnet werden kann. Es ist kein visueller `disabled`-Zustand — das Steuerelement behält sein Aussehen und seinen Fokus — und es bewacht nur die Einstiegspunkte: Ein bereits geöffnetes Popup liegt außerhalb seiner Reichweite.

`HxPagination` setzt das Attribut auf beide Selects, solange eine Seiten- oder Seitenmodus-Anfrage läuft, damit ein Select keine zweite Anfrage starten kann. Verwende es nur, wenn ein Steuerelement gesperrt werden muss, ohne seinen `$disabled`-Zustand zu ändern; normales Deaktivieren sollte weiterhin `$disabled` verwenden.

---

## Select-Optionen

Das Optionssystem (`HxSelectOptions`) wird von `HxSelect`, `HxMSelect`, `HxMCheckbox` und `HxMRadio` geteilt.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

Es gibt kein `disabled`-Feld und keine offene Indexsignatur.

### HxSelectOptions (Union-Typ)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

Die Funktionsform erhält das Modell und den Kontext, **nicht** einen Suchstring. Sobald Optionen geladen sind, wird die Filterung clientseitig über die Labels durchgeführt; das Ändern des Filters fragt nicht erneut ab.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Verwandte Props, die diese Konsumenten teilen: `optionsDependsOn` (aktualisieren, wenn sich der/die angegebenen Pfad(e) ändern) und `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, Standard `'clear'`).
