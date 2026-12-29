# Display

Display nodes render read-only content: text, status tags, callout banners and option display text. They support the shared `$model`/`$field` binding, reactive state and DOM groups where the underlying component allows them.

## `label`

Constructor: `label(text?, options?)` or `label(options)`. The text may be omitted when the label is bound to the model through `$model`/`$field`.

`label` renders `HxLabel`: static text, a model value, or a nested page node/React node.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Text, page node or React node; strings starting with `~` are i18n keys. |
| `color` | `HxColor` | — | Text color token (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Render an opaque background using `color`. |
| `clickable` | `boolean` | — | Enable clickable styling. |
| `hoverable` | `boolean` | — | Enable hover styling. |
| `hovered` | `boolean` | — | Force the hover state independent of the pointer. |
| `active` | `boolean` | — | Mark the label active. |
| `indent` | `boolean` | — | Indent the content inline on both sides. |
| `valueUseI18N` | `boolean` | `false` | Run i18n translation on the value bound through `$model`/`$field`. |
| `format` | `HxFormats` | — | Format the bound value (`df`, `nf0`, `nf2`, ...); overrides i18n translation. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Render the label through `HxWithLabel` when `$label` or `$labelTooltip` is set. |

Model-bound labels accept `$model`/`$field`; `$disabled`, `$visible` and `$change` are supported. Scenario style hooks such as `data-hx-label-single-line-ellipsis` are opt-in `data-hx-*` attributes passed through `$attrs`. See [Label component](/components/label) for the underlying component details.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Constructor: `badge(text?, options?)` or `badge(options)`. The text may be omitted when bound through `$model`/`$field`.

A badge built on `HxLabel` for status tags, counts and annotations.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Badge text, page node or React node. When `$model` and `$field` are set, the badge text comes from the model value instead. |
| `color` | `HxColor` | `'primary'` | Badge color theme. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Visual style. |
| `size` | `'sm' \| 'std'` | `'sm'` | Badge size. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Corner radius, including the pill radius. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Horizontal padding, including `text-indent` for aligning with label indents. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Interactive styling flags. |
| `indent` | `boolean` | — | Indent the content inline on both sides. |
| `valueUseI18N` | `boolean` | `false` | Translate the model value bound through `$model`/`$field`. |
| `format` | `HxFormats` | — | Format the bound value; overrides i18n translation. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Wrap through `HxWithLabel`. |

Badges support `$disabled`, `$visible` and `$change`. See [Badge component](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Constructors: `callout({kind, message, ...options})` and the preset factories `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

A banner with an icon and message. The base form requires `kind`, which may be an `HxCalloutKind` preset value (`info`, `success`, `question`, `warn`, `error`) or a custom icon page node/React node. The preset factories fill in the kind and only require `message`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| page content | — | Required on the base factory. Preset kind or a custom icon node. |
| `message` | page content | — | Required. Content shown next to the icon. |
| `justifyContent`, `alignItems`, `alignContent` | flex align values | — | Flex alignment of the callout container. |
| `gapX`, `gapY` | `HxGap` | — | Gaps inside the callout. |

It also accepts the standard `HxFlex` common props (size, padding, margin, border, cell placement), `$model`, DOM groups and `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

See [Callout component](/components/callout).

## `optionsLabel`

Constructor: `optionsLabel({options, $field, ...options})`. `options` and `$field` are required; `$model` may be inherited.

Renders the display text of the option selected in the model (or a list of selected options). It accepts the shared options source described in [Form Options and Pickers](/page/form-options):

- `options` — a static array of `{value, label, selectedLabel?, $visible?, $disabled?}`, or a sync/async function `(model, context) => options`.
- `optionsDependsOn` — path(s) whose change reloads dynamic options.
- `onOptionsChange` — `'none'` or `'clear'` or a mapping function.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — page content for loading, empty and not-found states (defaults are i18n keys `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` and `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — with-label wrapper.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

See [Options Label component](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
