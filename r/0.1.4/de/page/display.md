# Anzeige

Anzeigeknoten rendern schreibgeschützten Inhalt: Text, Status-Tags, Callout-Banner und Anzeigetext von Optionen. Sie unterstützen die gemeinsame `$model`/`$field`-Bindung, reaktiven Zustand und DOM-Gruppen, wo die zugrunde liegende Komponente es erlaubt.

## `label`

Konstruktor: `label(text?, options?)` oder `label(options)`. Der Text kann weggelassen werden, wenn das Label über `$model`/`$field` an das Modell gebunden ist.

`label` rendert `HxLabel`: statischen Text, einen Modellwert oder einen verschachtelten Seitenknoten/React-Knoten.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `text` | Seiteninhalt | — | Text, Seitenknoten oder React-Knoten; Strings, die mit `~` beginnen, sind i18n-Schlüssel. |
| `color` | `HxColor` | — | Textfarb-Token (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Einen deckenden Hintergrund mit `color` rendern. |
| `clickable` | `boolean` | — | Klickbares Styling aktivieren. |
| `hoverable` | `boolean` | — | Hover-Styling aktivieren. |
| `hovered` | `boolean` | — | Den Hover-Zustand unabhängig vom Zeiger erzwingen. |
| `active` | `boolean` | — | Das Label als aktiv markieren. |
| `indent` | `boolean` | — | Den Inhalt inline auf beiden Seiten einrücken. |
| `valueUseI18N` | `boolean` | `false` | i18n-Übersetzung auf den über `$model`/`$field` gebundenen Wert anwenden. |
| `format` | `HxFormats` | — | Den gebundenen Wert formatieren (`df`, `nf0`, `nf2`, ...); überschreibt die i18n-Übersetzung. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-Felder | — | Das Label über `HxWithLabel` rendern, wenn `$label` oder `$labelTooltip` gesetzt ist. |

Modellgebundene Labels akzeptieren `$model`/`$field`; `$disabled`, `$visible` und `$change` werden unterstützt. Szenario-Styling-Hooks wie `data-hx-label-single-line-ellipsis` sind optionale `data-hx-*`-Attribute, die über `$attrs` übergeben werden. Siehe [Label-Komponente](/components/label) für die Details der zugrunde liegenden Komponente.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Konstruktor: `badge(text?, options?)` oder `badge(options)`. Der Text kann weggelassen werden, wenn über `$model`/`$field` gebunden.

Ein Badge auf Basis von `HxLabel` für Status-Tags, Zahlen und Anmerkungen.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `text` | Seiteninhalt | — | Badge-Text, Seitenknoten oder React-Knoten. Wenn `$model` und `$field` gesetzt sind, kommt der Badge-Text stattdessen aus dem Modellwert. |
| `color` | `HxColor` | `'primary'` | Farbschema des Badges. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Visueller Stil. |
| `size` | `'sm' \| 'std'` | `'sm'` | Badge-Größe. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Eckenradius, einschließlich des Pillen-Radius. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Horizontales Padding, einschließlich `text-indent` zur Ausrichtung an Label-Einzügen. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Interaktive Styling-Flags. |
| `indent` | `boolean` | — | Den Inhalt inline auf beiden Seiten einrücken. |
| `valueUseI18N` | `boolean` | `false` | Den über `$model`/`$field` gebundenen Modellwert übersetzen. |
| `format` | `HxFormats` | — | Den gebundenen Wert formatieren; überschreibt die i18n-Übersetzung. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-Felder | — | Über `HxWithLabel` umhüllen. |

Badges unterstützen `$disabled`, `$visible` und `$change`. Siehe [Badge-Komponente](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Konstruktoren: `callout({kind, message, ...options})` und die Preset-Fabriken `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Ein Banner mit Icon und Nachricht. Die Basisform erfordert `kind`, das ein `HxCalloutKind`-Presetwert (`info`, `success`, `question`, `warn`, `error`) oder ein benutzerdefinierter Icon-Seitenknoten/React-Knoten sein kann. Die Preset-Fabriken setzen `kind` und erfordern nur `message`.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| Seiteninhalt | — | Erforderlich bei der Basisfabrik. Preset-Art oder ein benutzerdefinierter Icon-Knoten. |
| `message` | Seiteninhalt | — | Erforderlich. Inhalt, der neben dem Icon angezeigt wird. |
| `justifyContent`, `alignItems`, `alignContent` | Flex-Ausrichtungswerte | — | Flex-Ausrichtung des Callout-Containers. |
| `gapX`, `gapY` | `HxGap` | — | Abstände innerhalb des Callouts. |

Es akzeptiert außerdem die gemeinsamen Standard-`HxFlex`-Props (Größe, Padding, Margin, Rahmen, Zellplatzierung), `$model`, DOM-Gruppen und `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Siehe [Callout-Komponente](/components/callout).

## `optionsLabel`

Konstruktor: `optionsLabel({options, $field, ...options})`. `options` und `$field` sind erforderlich; `$model` kann geerbt werden.

Rendert den Anzeigetext der im Modell ausgewählten Option (oder eine Liste ausgewählter Optionen). Es akzeptiert die gemeinsame Optionsquelle, die in [Formularoptionen und Picker](/page/form-options) beschrieben ist:

- `options` — ein statisches Array von `{value, label, selectedLabel?, $visible?, $disabled?}` oder eine synchrone/asynchrone Funktion `(model, context) => options`.
- `optionsDependsOn` — Pfad(e), deren Änderung dynamische Optionen neu lädt.
- `onOptionsChange` — `'none'` oder `'clear'` oder eine Zuordnungsfunktion.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — Seiteninhalt für Lade-, Leer- und Nicht-gefunden-Zustände (Standardwerte sind die i18n-Schlüssel `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` und `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — with-label-Wrapper.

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

Siehe [Options Label-Komponente](/components/options-label).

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
