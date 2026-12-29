# Weergave

Weergavenodes renderen alleen-lezen inhoud: tekst, statustags, calloutbanners en optieweergavetekst. Ze ondersteunen de gedeelde `$model`/`$field`-binding, reactieve status en DOM-groepen waar de onderliggende component dat toestaat.

## `label`

Constructor: `label(text?, options?)` of `label(options)`. De tekst mag worden weggelaten wanneer het label via `$model`/`$field` aan het model is gebonden.

`label` rendert `HxLabel`: statische tekst, een modelwaarde of een geneste paginanode/React-node.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `text` | paginainhoud | — | Tekst, paginanode of React-node; strings die met `~` beginnen zijn i18n-sleutels. |
| `color` | `HxColor` | — | Kleurtoken voor tekst (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Render een opaque achtergrond met `color`. |
| `clickable` | `boolean` | — | Klikbare styling inschakelen. |
| `hoverable` | `boolean` | — | Hover-styling inschakelen. |
| `hovered` | `boolean` | — | Forceer de hoverstatus onafhankelijk van de aanwijzer. |
| `active` | `boolean` | — | Markeer het label als actief. |
| `indent` | `boolean` | — | Spring de inhoud inline aan beide zijden in. |
| `valueUseI18N` | `boolean` | `false` | Voer i18n-vertaling uit op de waarde gebonden via `$model`/`$field`. |
| `format` | `HxFormats` | — | Formatteer de gebonden waarde (`df`, `nf0`, `nf2`, ...); overschrijft i18n-vertaling. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-velden | — | Render het label via `HxWithLabel` wanneer `$label` of `$labelTooltip` is ingesteld. |

Modelgebonden labels accepteren `$model`/`$field`; `$disabled`, `$visible` en `$change` worden ondersteund. Scenario-stylinghaken zoals `data-hx-label-single-line-ellipsis` zijn opt-in `data-hx-*`-attributen die via `$attrs` worden doorgegeven. Zie [Label-component](/components/label) voor details over de onderliggende component.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Constructor: `badge(text?, options?)` of `badge(options)`. De tekst mag worden weggelaten wanneer gebonden via `$model`/`$field`.

Een badge gebouwd op `HxLabel` voor statustags, aantallen en annotaties.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `text` | paginainhoud | — | Badgetekst, paginanode of React-node. Wanneer `$model` en `$field` zijn ingesteld, komt de badgetekst in plaats daarvan uit de modelwaarde. |
| `color` | `HxColor` | `'primary'` | Kleurthema van de badge. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Visuele stijl. |
| `size` | `'sm' \| 'std'` | `'sm'` | Badgegrootte. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Hoekradius, inclusief de pillradius. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Horizontale padding, inclusief `text-indent` voor uitlijnen met labelinspringingen. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Interactieve stylingvlaggen. |
| `indent` | `boolean` | — | Spring de inhoud inline aan beide zijden in. |
| `valueUseI18N` | `boolean` | `false` | Vertaal de modelwaarde gebonden via `$model`/`$field`. |
| `format` | `HxFormats` | — | Formatteer de gebonden waarde; overschrijft i18n-vertaling. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-velden | — | Wikkel via `HxWithLabel`. |

Badges ondersteunen `$disabled`, `$visible` en `$change`. Zie [Badge-component](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Constructors: `callout({kind, message, ...options})` en de presetfabrieken `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Een banner met een pictogram en bericht. De basisvorm vereist `kind`, dat een `HxCalloutKind`-presetwaarde (`info`, `success`, `question`, `warn`, `error`) of een aangepaste pictogram-paginanode/React-node mag zijn. De presetfabrieken vullen de soort in en vereisen alleen `message`.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| paginainhoud | — | Vereist op de basisfabriek. Presetsoort of een aangepaste pictogramnode. |
| `message` | paginainhoud | — | Vereist. Inhoud die naast het pictogram wordt getoond. |
| `justifyContent`, `alignItems`, `alignContent` | flex align-waarden | — | Flex-uitlijning van de calloutcontainer. |
| `gapX`, `gapY` | `HxGap` | — | Ruimtes in de callout. |

Deze accepteert ook de standaard gedeelde `HxFlex`-props (grootte, padding, marge, rand, celplaatsing), `$model`, DOM-groepen en `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Zie [Callout-component](/components/callout).

## `optionsLabel`

Constructor: `optionsLabel({options, $field, ...options})`. `options` en `$field` zijn vereist; `$model` mag worden geërfd.

Rendert de weergavetekst van de optie die in het model is geselecteerd (of een lijst van geselecteerde opties). Het accepteert de gedeelde optiebron die wordt beschreven in [Formulieropties en keuzevelden](/page/form-options):

- `options` — een statische array van `{value, label, selectedLabel?, $visible?, $disabled?}`, of een sync-/async-functie `(model, context) => options`.
- `optionsDependsOn` — pad(en) waarvan wijziging dynamische opties opnieuw laadt.
- `onOptionsChange` — `'none'` of `'clear'` of een mappingfunctie.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — paginainhoud voor laad-, lege en niet-gevonden-statussen (standaarden zijn i18n-sleutels `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` en `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — with-label-wrapper.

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

Zie [OptionsLabel-component](/components/options-label).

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
