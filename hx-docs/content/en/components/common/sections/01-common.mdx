# Common Concepts

Shared patterns that apply to all Hx components: global configuration, contexts, styling convention, native event forwarding, and shared option types.

---

## Global Configuration

Each component group exposes a `configHx*()` function. Defaults are read at render time (not captured in closures), so configuration applies globally and immediately.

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

For a single entry point, `HxSettings.setup(settings)` accepts an object keyed by group name (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) and calls the matching `configHx*` functions.

### Model Formats

`configHxRoot()` also sets global format patterns for model value display:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Contexts and Theme

| Export | Purpose |
|--------|---------|
| `HxRoot` / `useHxContext` | App root; provides `$model` interposition support, theme, language, overlay, tooltip, hierarchy, the check registry `checks`, and the global reset flags; renders `data-hx-root` with a unique `data-hx-root-handle` |
| `HxThemeProvider` / `useHxTheme` | Theme control: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Switching writes `data-hx-theme` on the root/portal nodes and does not re-render children |
| `HxLanguageProvider` / `useHxLanguage` | Language control (see [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` for overlay templates (see [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Per-template instance registration and hide completion |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | Per-instance `getHandle()` and `hide`; from any context via `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Wraps a component context into the ancestor chain (mirrors the React tree); with `useHxHierarchy` / `useHxHierarchyBound` and the DOM finders (see [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Tooltip portal and lifecycle (see [Tooltip](/components/tooltip)) |

`HxRoot` already nests the theme, language, overlay, and tooltip providers; render the individual providers only when building outside it.

## Tooltip (Accessory)

Tooltips are an accessory, not a standalone component. Any component that accepts common props can attach one through the shared `tooltip` prop; `usePropsToDomExpose` wires `onMouseEnter` / `onMouseLeave` (hover only, not focus). For full control, components use the tooltip context (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

See [Tooltip](/components/tooltip) for the 12 positions, context API and `configHxTooltip` defaults.

---

## Styling Convention

Components use `data-*` attributes for styling — no CSS-in-JS. All design tokens live in `src/styles/variables/`, split per category and aggregated by `variables/index.css`. Component styles are organized as shared rules in `src/styles/common/` plus per-component modules in `src/styles/components/<name>/`; each module sets the styling slot variables (`--hx-*-this` / `--hx-*-this-default`) that the shared rules consume, so a parent or consumer overrides a single aspect of a component by setting one slot rather than restyling its internals.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Values like `HxColor`, `HxSize`, `HxDirection` etc. are string literal unions that map directly to CSS custom properties.

### Cascade Layer

Every stylesheet is imported into the `hx` cascade layer: `src/styles/index.css` imports each file with `layer(hx)`, and the built `hx-components.css` ships as a single `@layer hx { ... }` block. Unlayered application styles therefore always beat hx styles, regardless of selector specificity — overriding a component rule needs neither `!important` nor a stronger selector.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Design tokens follow the same rule: declaring a token in unlayered CSS overrides the hx default. Component font tokens (`--hx-button-font-family`, `--hx-input-font-family`, ...) default to `--hx-font-family`, and each `font-family` declaration consumes its token as the whole font stack, so include a generic family (such as `system-ui`) in the token value when overriding it.

### Global Reset

The library only resets what it owns. `box-sizing: border-box` and `div { position: relative }` are scoped to the `[data-hx-root]` and `[data-hx-portal-root]` trees, so the host page keeps its own box model.

Resetting `html` and `body` is driven by the `data-hx-reset-styles` attribute:

| Element | Attribute | Toggled by |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot` prop `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot` prop `resetBodyStyles` |

Both default to `true`. Opt out per provider or globally:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Native DOM Event Forwarding

All components forward native DOM events to the underlying HTML element. Events not consumed internally are passed through. Supported event categories per element type:

| Element | Events |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | All of the above + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Same as `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | All standard SVG pointer/focus events |

---

## Temporary Paralysis

A deliberately odd attribute name that locks a control for a short operation:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Only `HxSelect` currently honours it. While the attribute is present, the
select input ignores pointer activation, keyboard activation and the clear
button, so the dropdown cannot be opened. It is not a visual `disabled` state —
the control keeps its appearance and focus — and it only guards the entry
points: an already-open popup is outside its reach.

`HxPagination` sets the attribute on both of its selects while a page or
page-size request is in flight, so a select cannot start a second request. Use
it only when a control has to be locked without changing its `$disabled` state;
regular disabling should still use `$disabled`.

---

## Select Options

The options system (`HxSelectOptions`) is shared by `HxSelect`, `HxMSelect`, `HxMCheckbox`, and `HxMRadio`.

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

There is no `disabled` field and no open index signature.

### HxSelectOptions (union type)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

The function form receives the model and context, **not** a search string. Once options are loaded, filtering is client-side over the labels; changing the filter does not re-query.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Related props shared by these consumers: `optionsDependsOn` (refresh when the given path(s) change) and `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, default `'clear'`).
