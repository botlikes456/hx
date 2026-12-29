# Formulierinvoer

Formulierbesturingselementnodes binden direct aan een reactief model: `$field` is vereist en noemt het pad om te lezen/schrijven, terwijl `$model` mag worden weggelaten wanneer geërfd van een vooroudercontainer (`flex`, `grid`, `box`, `panel`, `tabs` of `basic`). Ze ondersteunen allemaal `$visible`, `$disabled`, `$change`, de with-label-velden en de with-check-velden die in [Concepten](/page/concepts) worden beschreven, tenzij anders vermeld.

## `input`

Constructors: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` laat `type` aan `HxInput` over; `input.text` schrijft `text`; `input.pwd` schrijft `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` en `input.datetime(pattern, options)` zijn formaat-invoerfabrieken die hieronder worden beschreven; ze zijn ook beschikbaar op hetzelfde `input`-namespaceobject.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Reactief model; mag worden geërfd. |
| `$field` | string | vereist | Veldpad om te binden. |
| `placeholder` | paginainhoud | — | Placeholder getoond wanneer leeg; strings behouden `~key`-i18n-semantiek. |
| `prefix`, `suffix` | arrays met paginainhoud | — | Inhoud vóór/na de invoer in de HxInputBox-wrapper. |
| `selectAll` | `boolean` | `true` | Alle tekst selecteren bij focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Model alleen bijwerken bij blur of Enter; anders `emitChangeDelay` toepassen. |
| `emitChangeDelay` | `number` | `150` | Debouncevertraging in milliseconden vóór bevestigen; negatieve waarden worden afgekapt op `0`. |
| `toModel` | `(value, context) => any` | — | Zet de weergavewaarde om naar de opgeslagen modelwaarde. |
| `fromModel` | `(value, context) => string` | — | Zet de modelwaarde om naar de weergavewaarde. |
| `$box` | DOM-groepenobject | — | `$attrs` / `$style` / `$events` van de HxInputBox-wrapperdiv. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check-velden | — | With-check-wrapper en validatiebericht. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-velden | — | Labelrij boven de invoer. |

Renderen kiest automatisch de juiste HX-component: gewone `HxInput`, `HxWithCheckInput`, of de bijbehorende `HxWithLabel` / `HxWithLabel(HxWithCheckInput)`-compositie.

### Ingebedde prefix- en suffixlabels

Voor ingebedde decoraties wikkel je inhoud in `label(...)` en geef je de opt-in stylinghaken door via `$attrs`:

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

- `data-hx-label-input-embed` — elk ingebed `HxLabel` in een prefix/suffix.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — alleen tekstlabels van die zijde (nooit pictogramlabels). Aangrenzende tekstlabels aan dezelfde zijde verwijderen automatisch dubbele padding.
- `data-hx-label-svg-icon` — ingebedde labels met alleen een pictogram; combineer alleen met `data-hx-label-input-embed`.
- Als een attribuut een waarde nodig heeft, gebruik de objectvorm met `emptyValued` voor de vlaggen.

Dezelfde attributen werken op `input`- en formaat-invoernodes omdat ze allemaal via `HxInputBox` renderen. Zie [Input-component](/components/input) en [FormatInput](/components/format-input).

## Formaatinvoer

Constructors:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Het patroon is het eerste argument; `$field` is vereist in `options`. Ze accepteren dezelfde gedeelde invoeropties als `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, `$check`-velden, `$label`-velden) en voegen toe:

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `pattern` | patroonstring of geparseerd patroon | vereist | `@n...`, `@i...` of `@d...`-patroon. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Modelwaardeformaat voor datum-tijdpatroon; alleen geldig voor datum-tijdpatronen. |
| `defaultValue` | tijdelijke standaard | — | Standaardonderdelen voor datum-tijdpatroon; alleen geldig voor datum-tijdpatronen. |
| `charPlaceholderOnEmpty` | `boolean` | — | Toon underscore-placeholders terwijl een datum-tijdingevoer leeg is; alleen geldig voor datum-tijdpatronen. |

Validatie controleert ook patroonspecifieke opties: `valueFormat`, `defaultValue` en `charPlaceholderOnEmpty` worden afgewezen op getal- en integerpatronen. De node rendert `HxFormatInput`, of de with-check-/with-label-composities zoals nodig.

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

Voor de patroonsyntaxis zie de documentatie van [FormatInput](/components/format-input).

## `textarea`

Constructor: `textarea(options)`. `$field` is vereist; `$model` mag worden geërfd.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Initieel zichtbare rijen. |
| `autoRows` | `boolean \| number` | — | Automatisch groeigedrag; een getal stelt een rijlimiet in. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS-resizegedrag. |
| `charLimit` | `number` | — | Maximaal aantal tekens. |
| `placeholder` | paginainhoud | — | Placeholdertekst. |
| `selectAll` | `boolean` | `true` | Alle tekst selecteren bij focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Alleen bij blur/Enter bevestigen. |
| `emitChangeDelay` | `number` | `150` | Debouncevertraging in milliseconden. |
| `$box` | DOM-groepenobject | — | DOM-groepen van de wrapperdiv; bij validatie wordt `$checkBox` erin samengevoegd. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check-velden | — | Validatiewrapper en bericht. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-velden | — | Labelrij. |

Rendert `HxTextarea`, `HxWithCheckTextarea`, of de with-label-compositie. Zie [Textarea](/components/textarea).

## `checkbox`

Constructor: `checkbox(text?, options?)` of `checkbox(options)`. `$field` is vereist; `$model` mag worden geërfd.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `text` | paginainhoud | — | Labeltekst, paginanode of React-node; optioneel eerste constructorargument. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Aangevinkt/niet-aangevinkt-waardepaar. Een derde element is een predicaat dat beslist of een modelwaarde aangevinkt is. |
| `enterToSwitchValue` | `boolean` | `false` | Of Enter de waarde schakelt. |
| `spaceToSwitchValue` | `boolean` | `true` | Of Space de waarde schakelt. |
| `$check`-velden | with-check-velden | — | Validatiewrapper en bericht. |
| `$label`-velden | with-label-velden | — | Labelrij. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Rendert `HxCheckbox` of `HxWithCheckCheckbox` met optionele with-label-wrapping. Zie [Checkbox](/components/checkbox).

## `radio`

Constructor: `radio(text?, options?)` of `radio(options)`. `$field` is vereist; `$model` mag worden geërfd.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `text` | paginainhoud | — | Labeltekst, paginanode of React-node; optioneel eerste constructorargument. |
| `values` | `HxRadioValuePair` | `[true, false]` | Aangevinkt/niet-aangevinkt-waardepaar, optioneel met een predicaat. |
| `allowUnchecked` | `boolean` | `false` | Sta toe dat een al geselecteerde radio wordt gewist. |
| `enterToSwitchValue` | `boolean` | `false` | Of Enter de radio selecteert. |
| `spaceToSwitchValue` | `boolean` | `true` | Of Space de radio selecteert. |
| `$check`-velden | with-check-velden | — | Validatiewrapper en bericht. |
| `$label`-velden | with-label-velden | — | Labelrij. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Rendert `HxRadio` of `HxWithCheckRadio` met optionele with-label-wrapping. Zie [Radio](/components/radio).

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
