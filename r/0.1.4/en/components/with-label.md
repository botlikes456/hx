# WithLabel

## Basic Usage

Label HOC that places a label row above any reactive component. The label is rendered through `HxLabel`, so strings starting with `~` are translated as i18n keys. An optional tooltip attaches to an icon next to the label.

---

## HxWithLabel (HOC)

Wraps any reactive component with a label row: the first row holds `$label` and the tooltip icon, the second row holds the wrapped component. The wrapper is a vertical flex container; the wrapped component takes full width. The HOC resolves `$visible`, `$disabled` and `$readonly` and passes the resolved booleans to the wrapped component, and consumes the layout props (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) itself, writing them onto the wrapper `<div data-hx-with-label-box="">`.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Label content rendered through `HxLabel`. Prefix with `~` for i18n keys |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip shown on the label icon; omit to hide the icon |
| `$domLabelBox` | HTML attributes | — | Extra attributes on the wrapper `<div>` |

### `$labelTooltip`

Extends the shared tooltip options (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) with an `icon` field. The tooltip is attached to the icon only.

| `icon` | Rendered icon | Color |
|--------|---------------|-------|
| `'required'` (default) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| any `ReactNode` | rendered as-is | — |

`info` and `question` get extra inline-start margin so their circular silhouette does not sit too close to the label text.

### Data attributes

| Attribute | Usage |
|-----------|-------|
| `data-hx-with-label-box` | Wrapper `<div>`; receives the layout props and wrapper HTML props |
| `data-hx-with-label-row` | First-row `<div>` holding the label and icon |
| `data-hx-with-label-text` | The label `HxLabel` span |
| `data-hx-with-label-icon` | The icon `HxLabel` span |
| `data-hx-with-label-icon-kind` | Preset icon kind: `required` / `info` / `question`; absent for a custom icon |

---

## Creating a Labeled Component

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Keep one wrapped component per module (or per `const`) rather than calling `HxWithLabel` inside a render function, so React keeps the component identity stable.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
