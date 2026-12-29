# Label

## Basic Usage

Styled text label with hover/active states and optional model binding. Renders `<span>`.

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

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Label content. Prefix with `~` for i18n keys; write `\~` to display a literal leading `~`. Ignored when both `$model` and `$field` are specified |
| `color` | `HxColor` | — | Text color |
| `opaque` | `boolean` | — | Show opaque background behind text |
| `clickable` | `boolean` | — | `cursor: pointer` style |
| `hoverable` | `boolean` | — | Enable hover visual effect |
| `hovered` | `boolean` | — | Force hovered state (controlled) |
| `active` | `boolean` | — | Force active/pressed state (controlled) |
| `borderRadius` | `HxBorderRadius` | — | Border radius |
| `valueUseI18N` | `boolean` | `false` | Apply i18n to the value read from `$model` / `$field`. Static `text` is resolved from its `~` prefix instead |
| `format` | `HxFormats` | — | Format converter applied to any label text, including static `text`. A predefined code (`ng` / `nf0`-`nf6` (English grouping), `df` / `tf` / `dtf`) or a `(value) => ReactNode` function; every other code, including localized variants of the predefined ones, must be registered first via `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Horizontal padding (`HxPadding` or `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Vertical padding |
| `indent` | `boolean` | — | Keep the content inline-indented on both sides, same as `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | Not a prop; inputs set `data-hx-label-single-line-ellipsis` on text-only labels so they render single-line with an ellipsis when overflowing (element children keep the default flex layout) |
| `data-hx-label-input-embed` *(data attr)* | — | — | User-set marker for a label embedded inside an input box prefix/suffix; links height, padding and state colors to the surrounding input box (components also set it internally for their own embedded labels) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | User-set marker for text embedded labels on the leading/trailing side of an input; requires `data-hx-label-input-embed`, adds the standard horizontal padding (narrowed to 4px on the icon-facing side next to an icon label) and removes duplicated left padding between subsequent text labels on the same side. Do not use on icon labels |
| `data-hx-label-svg-icon` *(data attr)* | — | — | User-set marker for an icon-only embedded label; sizes the label as a square and centers the icon. Requires `data-hx-label-input-embed` and must not be combined with the prefix/suffix markers |
| `$model` | `HxObject<T>` | — | Reactive model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | When bound, displays the model field value instead of `text` |

## Native DOM Events

All `<span>` events forwarded. Useful when `clickable` or `hoverable` is enabled: `onClick`, `onMouseEnter`, `onMouseLeave`. Otherwise Label is typically display-only and doesn't need event listeners.

## Global Config

Sets the defaults for every `HxLabel`. Defaults are read at render time, so configuration applies globally and immediately; a prop passed to a label always wins.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Interactive States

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
