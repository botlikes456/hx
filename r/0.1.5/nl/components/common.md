# Algemene concepten

Gedeelde patronen die gelden voor alle Hx-componenten: globale configuratie, contexten, stylingconventie, doorsturen van native events en gedeelde optietypen.

---

## Globale configuratie

Elke componentgroep biedt een `configHx*()`-functie. Standaarden worden tijdens het renderen gelezen (niet vastgelegd in closures), dus configuratie geldt globaal en onmiddellijk.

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

Voor één ingangspunt accepteert `HxSettings.setup(settings)` een object met groepsnamen als sleutels (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) en roept de bijbehorende `configHx*`-functies aan.

### Modelformaten

`configHxRoot()` stelt ook globale formaatpatronen in voor de weergave van modelwaarden:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Contexten en thema

| Export | Doel |
|--------|---------|
| `HxRoot` / `useHxContext` | App-root; biedt ondersteuning voor `$model`-interpositie, thema, taal, overlay, tooltip, hiërarchie, het checkregister `checks` en de globale resetvlaggen; rendert `data-hx-root` met een unieke `data-hx-root-handle` |
| `HxThemeProvider` / `useHxTheme` | Themabeheer: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Wisselen schrijft `data-hx-theme` op de root/portaalknopen en rendert kinderen niet opnieuw |
| `HxLanguageProvider` / `useHxLanguage` | Taalbeheer (zie [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` voor overlaysjablonen (zie [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Registratie van instanties per sjabloon en voltooiing van verbergen |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` en `hide` per instantie; vanuit elke context via `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Wikkelt een componentcontext in de voorouderketen (spiegelt de React-boom); met `useHxHierarchy` / `useHxHierarchyBound` en de DOM-zoekers (zie [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Tooltipportaal en lifecycle (zie [Tooltip](/components/tooltip)) |

HxRoot nest al de thema-, taal-, overlay- en tooltipproviders; render de afzonderlijke providers alleen bij het bouwen buiten `HxRoot`.

## Tooltip (accessoire)

Tooltips zijn een accessoire, geen zelfstandige component. Elke component die algemene props accepteert, kan er een koppelen via de gedeelde prop `tooltip`; `usePropsToDomExpose` koppelt `onMouseEnter` / `onMouseLeave` (alleen hover, niet focus). Voor volledige controle gebruiken componenten de tooltipcontext (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Zie [Tooltip](/components/tooltip) voor de 12 posities, context-API en standaarden van `configHxTooltip`.

---

## Stylingconventie

Componenten gebruiken `data-*`-attributen voor styling — geen CSS-in-JS. Alle design-tokens leven in `src/styles/variables/`, gesplitst per categorie en samengevoegd door `variables/index.css`. Componentstyles zijn georganiseerd als gedeelde regels in `src/styles/common/` plus modules per component in `src/styles/components/<name>/`; elke module stelt de styling-slotvariabelen (`--hx-*-this` / `--hx-*-this-default`) in die de gedeelde regels verbruiken, zodat een parent of consumer één aspect van een component overschrijft door één slot in te stellen in plaats van de internals te restylen.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Waarden zoals `HxColor`, `HxSize`, `HxDirection` enz. zijn string-literal-unions die direct op CSS-custom-properties afbeelden.

### Cascadelayer

Elk stylesheet wordt geïmporteerd in de cascadelayer `hx`: `src/styles/index.css` importeert elk bestand met `layer(hx)`, en de gebouwde `hx-components.css` wordt geleverd als één `@layer hx { ... }`-blok. Niet-gelaagde applicatiestyles verslaan daardoor altijd hx-styles, ongeacht selectorspecificiteit — een componentregel overschrijven vereist noch `!important` noch een sterkere selector.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Design-tokens volgen dezelfde regel: een token declareren in niet-gelaagde CSS overschrijft de hx-standaard. Component-fonttokens (`--hx-button-font-family`, `--hx-input-font-family`, ...) vallen standaard terug op `--hx-font-family`, en elke `font-family`-declaratie verbruikt zijn token als de volledige fontstack, dus neem een generieke familie (zoals `system-ui`) op in de tokenwaarde wanneer je deze overschrijft.

### Globale reset

De bibliotheek reset alleen wat ze bezit. `box-sizing: border-box` en `div { position: relative }` zijn beperkt tot de bomen `[data-hx-root]` en `[data-hx-portal-root]`, zodat de hostpagina haar eigen boxmodel behoudt.

Het resetten van `html` en `body` wordt aangestuurd door het attribuut `data-hx-reset-styles`:

| Element | Attribuut | Geschakeld door |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot`-prop `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot`-prop `resetBodyStyles` |

Beide staan standaard op `true`. Schakel ze per provider of globaal uit:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Doorsturen van native DOM-events

Alle componenten sturen native DOM-events door naar het onderliggende HTML-element. Events die niet intern worden verbruikt, worden doorgegeven. Ondersteunde eventcategorieën per elementtype:

| Element | Events |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Alles hierboven + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Zelfde als `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Alle standaard SVG-pointer-/focus-events |

---

## Tijdelijke verlamming

Een bewust vreemde attribuutnaam die een besturingselement vergrendelt voor een korte bewerking:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Alleen `HxSelect` respecteert het momenteel. Zolang het attribuut aanwezig is, negeert de select-invoer pointeractivering, toetsenbordactivering en de wis-knop, zodat de dropdown niet kan worden geopend. Het is geen visuele `disabled`-status — het besturingselement behoudt zijn uiterlijk en focus — en het bewaakt alleen de ingangspunten: een al geopende popup valt buiten het bereik.

`HxPagination` zet het attribuut op beide selects terwijl een pagina- of paginagrootteverzoek bezig is, zodat een select geen tweede verzoek kan starten. Gebruik het alleen wanneer een besturingselement moet worden vergrendeld zonder de `$disabled`-status te wijzigen; gewoon uitschakelen moet nog steeds `$disabled` gebruiken.

---

## Select-opties

Het optiesysteem (`HxSelectOptions`) wordt gedeeld door `HxSelect`, `HxMSelect`, `HxMCheckbox` en `HxMRadio`.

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

Er is geen `disabled`-veld en geen open indexsignatuur.

### HxSelectOptions (uniontype)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

De functievorm ontvangt het model en de context, **niet** een zoekstring. Zodra opties zijn geladen, filtert het client-side op de labels; het filter wijzigen vraagt niet opnieuw op.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Gerelateerde props gedeeld door deze consumers: `optionsDependsOn` (vernieuwen wanneer het/de opgegeven pad(en) verandert/veranderen) en `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, standaard `'clear'`).
