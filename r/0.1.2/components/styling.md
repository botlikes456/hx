# Styling System

hx styles are plain CSS custom properties, organized as tokens, per-element slots and data-attribute driven states. There is no CSS-in-JS, no runtime style generation and no class-name API: a component's public styling surface is its **data attributes** plus the **custom properties they read**.

This page explains the machinery. For color values and theme files see [Theming](/components/theming).

---

## Cascade and Scope

Every stylesheet in the library is imported inside a cascade layer:

```css
@layer hx;
```

Inside the layer, `src/styles/` is split into four parts:

| Part | Role |
|------|------|
| `variables/` | Design tokens declared on `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Per-element slot rules shared by every component (color, background, border, padding, margin, gap, width, height, transition, visibility) |
| `components/<name>/` | Per-component modules (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Scoped reset for the two roots, plus an optional page reset enabled by `data-hx-reset-styles` |

Because the library lives in `@layer hx`, any **unlayered** application rule wins over any hx rule without specificity tricks or `!important`. If your app also uses layers, declare them after `hx` to get the same result.

Nothing outside `div[data-hx-root]` and `div[data-hx-portal-root]` is styled by the library, and portals are themed together with the root.

---

## Tokens

All design decisions are tokens. They are plain custom properties declared on the two roots, so they inherit everywhere and can be read or overridden from any ancestor.

| Group | Examples |
|-------|----------|
| Theme colors ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Surfaces | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Text | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Borders and radius | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Spacing | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Size | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Typography | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Motion | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Derived tokens follow their inputs automatically: `--hx-border-color-hover` is defined as `var(--hx-border-color-hover-primary)`, and the disabled/readonly border colors are mixed from `--hx-border-color` and `--hx-text-color-disabled` at runtime.

---

## Slots: `--hx-*-this` and `--hx-*-this-default`

Each element participating in a styling slot derives the slot from three levels, checked in this order:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — the **consumer override**. Set it on the element (inline or via a class) to override one element without touching the component CSS.
2. `--hx-color-this-default` — the **component default**. Set by the component's own rules; this is what makes a `primary` button blue.
3. The fallback — `revert` for color (inherit), `transparent` for background, `0` for spacing, and so on.

The same pattern exists for background (`--hx-bg-color-this`), border color (`--hx-border-color-this`), padding, margin, gap, width, height, border radius, border width, transition and display. Icon-ish internals use size slots.

Two consequences worth remembering:

- A component variant is just a rule that assigns a `-this-default`; overriding `-this` on the element wins regardless of variant.
- The disabled state uses its own pair, `--hx-color-disabled-this` / `-default`, so disabling an element never loses the enabled colors.

---

## States Come From Data Attributes

Props are compiled to `data-hx-*` attributes by a per-component `HxDataPropToAttrValueComputer`. CSS never reads class names; it keys on attributes:

| Attribute | Written by | Consumed as |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | `color` / `variant` props | Maps `--hx-color-polychrome-this` to the matching role tokens |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | spacing props | Assigns the slot values for that element |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Swaps in the disabled/readonly slot values |
| `data-hx-visible` | `$visible` | Hides without unmounting |
| `data-hx-focus` | focus management | Focus ring rules |
| `data-hx-theme` | theme context | Selects the theme file's token block |

The attribute contract is one-way: the library sets them, and application CSS may match them. Do not rename them in app code.

Interactive states are attribute- or pseudo-class-driven: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Per-component state modules live next to `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Overriding: Three Levels

Pick the narrowest level that does the job.

**1. Token level (global or subtree).** Custom properties inherit, so one wrapper re-tints everything inside it:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Slot level (one element).** Override the `-this` slot directly when only one element should change:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Rule level (structure).** For things tokens do not cover, write unlayered CSS matching the data attributes:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Prefer the first two: tokens and slots survive internal markup changes, rule-level selectors may not.

---

## Global Defaults via `configHx*`

Component defaults are also configurable without CSS. Each component exports a `configHx<Name>` function; layout/style defaults are applied to the attribute computer:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Use this for project-wide conventions, and tokens/slots for visual values.

---

## RTL and Logical Properties

All spacing and positioning rules use logical properties (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). The same stylesheet drives LTR and RTL; the writing direction comes from the document (`dir`) and the portal inherits it. The theme files and component rules never hardcode left/right.

---

## Theming Hook-in

A theme is a block of token overrides gated by `data-hx-theme`. Because slots read tokens lazily, switching the attribute re-tints every component without re-rendering React. See [Theming](/components/theming) for the built-in themes, the custom theme skeleton and `HxThemeContext`.

---

## Pitfalls

- Do not use `!important`; the cascade layer already gives your unlayered rules precedence.
- Do not rely on internal DOM structure (classes, nesting depth); target data attributes instead.
- `paddingY` / `marginY` shortcut props are shadowed where a component declares its own top/bottom defaults — for `HxBox` use `paddingT` plus `paddingB`.
- Theme token files override values only; if a component hardcodes a literal outside `variables/`, the theme cannot reach it. Report such leaks instead of patching them per theme.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
