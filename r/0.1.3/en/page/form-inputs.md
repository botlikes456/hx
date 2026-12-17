# Form Inputs

Form control nodes bind directly to a reactive model: `$field` is required and names the path to read/write, while `$model` may be omitted when inherited from an ancestor container (`flex`, `grid`, `box`, `panel`, `tabs` or `basic`). All of them support `$visible`, `$disabled`, `$change`, the with-label fields and the with-check fields described in [Concepts](/page/concepts), unless noted otherwise.

## `input`

Constructors: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` leaves `type` to `HxInput`; `input.text` writes `text`; `input.pwd` writes `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` and `input.datetime(pattern, options)` are format-input factories described below; they are also available on the same `input` namespace object.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Reactive model; may be inherited. |
| `$field` | string | required | Field path to bind. |
| `placeholder` | page content | — | Placeholder shown while empty; strings keep `~key` i18n semantics. |
| `prefix`, `suffix` | page content arrays | — | Content shown before/after the input inside the HxInputBox wrapper. |
| `selectAll` | `boolean` | `true` | Select all text on focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Update the model only on blur or Enter; otherwise apply `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Debounce delay in milliseconds before committing; negative values clamp to `0`. |
| `toModel` | `(value, context) => any` | — | Convert the display value to the stored model value. |
| `fromModel` | `(value, context) => string` | — | Convert the model value to the display value. |
| `$box` | DOM groups object | — | `$attrs` / `$style` / `$events` of the HxInputBox wrapper div. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check fields | — | With-check wrapper and validation message. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Label row above the input. |

Rendering chooses the correct HX component automatically: plain `HxInput`, `HxWithCheckInput`, or the corresponding `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` composition.

### Embedded prefix and suffix labels

For embedded adornments, wrap content in `label(...)` and pass the opt-in style hooks through `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — every embedded `HxLabel` inside a prefix/suffix.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — only text labels of that side (never icon labels). Adjacent text labels on the same side drop duplicated padding automatically.
- `data-hx-label-svg-icon` — icon-only embedded labels; combine with `data-hx-label-input-embed` only.
- If any attribute needs a value, use the object form with `emptyValued` for the flags.

The same attributes work on `input` and format-input nodes because all render through `HxInputBox`. See [Input component](/components/input) and [Format Input](/components/format-input).

## Format Inputs

Constructors:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

The pattern is the first argument; `$field` is required in `options`. They accept the same common input options as `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, `$check` fields, `$label` fields) and add:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `pattern` | pattern string or parsed pattern | required | `@n...`, `@i...` or `@d...` pattern. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Datetime pattern model value format; only valid for datetime patterns. |
| `defaultValue` | temporal default | — | Datetime pattern default parts; only valid for datetime patterns. |
| `charPlaceholderOnEmpty` | `boolean` | — | Show underscore placeholders while a datetime pattern input is empty; only valid for datetime patterns. |

Validation also checks pattern-specific options: `valueFormat`, `defaultValue` and `charPlaceholderOnEmpty` are rejected on number and integer patterns. The node renders `HxFormatInput`, or the with-check / with-label compositions as needed.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

For the pattern syntax, see the [Format Input](/components/format-input) documentation.

## `textarea`

Constructor: `textarea(options)`. `$field` is required; `$model` may be inherited.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Initial visible rows. |
| `autoRows` | `boolean \| number` | — | Auto-grow behavior; a number sets a row cap. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS resize behavior. |
| `charLimit` | `number` | — | Maximum character count. |
| `placeholder` | page content | — | Placeholder text. |
| `selectAll` | `boolean` | `true` | Select all text on focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Commit on blur/Enter only. |
| `emitChangeDelay` | `number` | `150` | Debounce delay in milliseconds. |
| `$box` | DOM groups object | — | DOM groups of the wrapper div; with validation, `$checkBox` is merged into it. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check fields | — | Validation wrapper and message. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Label row. |

Renders `HxTextarea`, `HxWithCheckTextarea`, or the with-label composition. See [Textarea](/components/textarea).

## `checkbox`

Constructor: `checkbox(text?, options?)` or `checkbox(options)`. `$field` is required; `$model` may be inherited.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Label text, page node or React node; optional first constructor argument. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Checked/unchecked value pair. A third element is a predicate that decides whether a model value is checked. |
| `enterToSwitchValue` | `boolean` | `false` | Whether Enter toggles the value. |
| `spaceToSwitchValue` | `boolean` | `true` | Whether Space toggles the value. |
| `$check` fields | with-check fields | — | Validation wrapper and message. |
| `$label` fields | with-label fields | — | Label row. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Renders `HxCheckbox` or `HxWithCheckCheckbox` with optional with-label wrapping. See [Checkbox](/components/checkbox).

## `radio`

Constructor: `radio(text?, options?)` or `radio(options)`. `$field` is required; `$model` may be inherited.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Label text, page node or React node; optional first constructor argument. |
| `values` | `HxRadioValuePair` | `[true, false]` | Checked/unchecked value pair, optionally with a predicate. |
| `allowUnchecked` | `boolean` | `false` | Allow clearing an already selected radio. |
| `enterToSwitchValue` | `boolean` | `false` | Whether Enter selects the radio. |
| `spaceToSwitchValue` | `boolean` | `true` | Whether Space selects the radio. |
| `$check` fields | with-check fields | — | Validation wrapper and message. |
| `$label` fields | with-label fields | — | Label row. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Renders `HxRadio` or `HxWithCheckRadio` with optional with-label wrapping. See [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
