# Formulieropties en keuzevelden

Deze pagina behandelt de optiegebaseerde besturingselementen, datum-/tijdkiezers en upload. Net als de formulierinvoer binden ze aan een reactief model via `$field` (met overerfbare `$model`), ondersteunen ze de hieronder genoemde with-check- en with-label-velden, en accepteren ze de DOM-groepen en `$tooltip` waar hun component dat toestaat.

## Gedeelde optiebronnen

`mCheckbox`, `mRadio`, `select`, `mSelect` en `optionsLabel` delen één optiemodel.

Een optie is `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` en `selectedLabel` accepteren paginainhoud (strings, paginanodes, React-nodes).

`options` is vereist en accepteert:

- een statische array van opties; of
- een sync-/async-providerfunctie `(model, context) => options | Promise<options>`.

De provider ontvangt het model en de HX-context, zodat deze het gebonden model kan lezen. Gebruik `optionsDependsOn` (een pad of array van paden) om dynamische opties opnieuw te laden wanneer modelpaden veranderen. `onOptionsChange` bepaalt wat er gebeurt wanneer de opties veranderen: `'none'`, `'clear'` (standaard) of een mappingfunctie `(options) => option | undefined`.

De laad-/leegte-tekstvelden accepteren paginainhoud en vallen standaard terug op HX-i18n-sleutels: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) en `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Constructor: `mCheckbox(options)`. `options` en `$field` zijn vereist.

Meeroptie-checkboxgroep. De gebonden modelwaarde is een array van geselecteerde waarden.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `options` | optiebron | vereist | Statische array of providerfunctie. |
| `$field` | string | vereist | Modelpad gebonden aan de geselecteerde array. |
| `optionsDependsOn` | string \| string[] | — | Paden die dynamische opties opnieuw laden. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Gedrag wanneer opties veranderen. |
| `toModel` / `fromModel` | functie | — | Transformeer tussen de controlewaardearray en de opgeslagen modelwaarde. |
| `maxChecked` | `number` | — | Maximaal aantal opties dat kan worden aangevinkt. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layoutrichting van de groep. |
| `lanes` | `number` | — | Aantal banen in de layout. |
| `gapX`, `gapY` | `HxGap` | — | Ruimtes tussen opties. |
| `enterToSwitchValue` | `boolean` | — | Of Enter een optie schakelt. |
| `spaceToSwitchValue` | `boolean` | — | Of Space een optie schakelt. |
| `optionsOnLoadKey`, `noOptionsKey` | paginainhoud | i18n-standaarden | Laad-/leegte-tekst. |
| `$check`-velden | with-check-velden | — | Validatiewrapper en bericht. |
| `$label`-velden | with-label-velden | — | Labelrij. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Zie [MCheckbox](/components/mcheckbox).

## `mRadio`

Constructor: `mRadio(options)`. `options` en `$field` zijn vereist.

Meeroptie-radiogroep. De gebonden modelwaarde is de geselecteerde optiewaarde.

Deze accepteert dezelfde optiebronvelden als `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` standaard `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, `$check`-velden en `$label`-velden). `mRadio` accepteert geen `toModel`/`fromModel` of `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Zie [MRadio](/components/mradio).

## `select`

Constructor: `select(options)`. `options` en `$field` zijn vereist.

Enkelvoudige selectdropdown met statische, sync- of async-opties, filteren, sorteren, popuppositionering, toetsenbordondersteuning en optionele validatie-/labelwrappers.

Gedeelde opties: `options`, `optionsDependsOn`, `onOptionsChange` (standaard `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (standaard `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (standaard `true`), `filterWhenOptionExceed` (standaard `8`), `minPopupWidth`, `maxPopupHeight` (standaard `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (standaard `true`), `enterToOpenPopup` (standaard `false`), `spaceToOpenPopup` (standaard `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), `$check`-velden en `$label`-velden.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Zie [Select](/components/select).

## `mSelect`

Constructor: `mSelect(options)`. `options` en `$field` zijn vereist.

Meervoudige selectdropdown. De modelwaarde is een array (of getransformeerd met `toModel`/`fromModel`). Deelt de `select`-opties en voegt toe:

- `compact` — compacte weergave van geselecteerde waarden.
- `toModel` / `fromModel` — transformeer tussen de waardearray en de opgeslagen modelwaarde.
- `selectedLabel` — aangepaste renderer voor het geselecteerde label.
- `clearable` staat standaard op `true` (waar `select` standaard op `false` staat).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Zie [MSelect](/components/mselect).

## Datum- en tijdkiezers

Constructors: `datetime(options)`, `date(options)`, `time(options)`. `$field` is vereist; `$model` mag worden geërfd.

Alle drie renderen `HxDateTimePicker` (of de with-check-/with-label-compositie) met een opgemaakte invoer en kalender-/tijdpopup. Hun weergaveformaten zijn standaard afhankelijk van de soort:

| Node | Standaard `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Als `displayFormat`/`availableParts` geen volledige datum of geldige tijdreeks dekken, degradeert de kiezer naar `HxFormatInput`. Het modelwaardeformaat volgt de geconfigureerde root-standaarden voor datum/tijd/datum-tijd, tenzij `valueFormat` is ingesteld.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `displayFormat` | formaatstring of functie | standaard van de soort | Hx-weergavepatroon (`@d...`), dayjs-formaatstring of een functie die een ReactNode teruggeeft. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Beschikbare datum-/tijdonderdelen wanneer `displayFormat` een formaatstring of functie is. |
| `defaultValue` | standaardonderdelen | — | Gebruikt wanneer de modelwaarde ontbreekt en om gedeeltelijke waarden aan te vullen. |
| `valueFormat` | `HxDateTimeRelatedFormat` | geconfigureerde standaard | Modelwaardeformaat. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Eerste dag van de week. |
| `weekendDays` | weekenddagenlijst | `'default'` | Dagen gemarkeerd als weekend. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Kalenderlocale; `'gregory'` forceert de Gregoriaanse kalender. |
| `enterToOpenPopup` | `boolean` | `false` | Of Enter de popup opent. |
| `spaceToOpenPopup` | `boolean` | `true` | Of Space de popup opent. |
| `popupPosition` | `'top' \| 'bottom'` | — | Popupplaatsing. |
| `popupAlignTo` | `'left' \| 'right'` | — | Popupuitlijning. |
| `clearable` | `boolean` | `false` | Of de waarde kan worden gewist. |
| `placeholder` | `boolean` | `true` | Placeholdertekst tonen wanneer leeg. |
| `placeholderKey` | paginainhoud | `~HxCommon.DtpPlaceholder` | Placeholderinhoud. |
| `calendarIcon` | paginainhoud | — | Aangepast kalenderpictogram. |
| `zIndex`, `gapToEdge` | `number` | — | Popuplagen en randruimte. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | paginainhoud | i18n-standaarden | Inhoud van popup-actieknoppen. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Of waardewijzigingen direct of bij bevestigen naar het model synchroniseren. |
| `$check`-velden | with-check-velden | — | Validatiewrapper en bericht. |
| `$label`-velden | with-label-velden | — | Labelrij. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Zie [DateTimePicker](/components/date-time-picker).

## `upload`

Constructor: `upload(options)`. `upload`, `download` en `$field` zijn vereist.

Het model slaat een array van `HxUploadFile`-waarden op. `read`/`write` transformeren de modelopslag; `upload`/`download`/`preview`/`thumbnail` implementeren IO.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `upload` | functie | vereist | Upload bestanden en geef upload-bestandsentries terug. |
| `download` | functie | vereist | Download een opgeslagen bestand. |
| `$field` | string | vereist | Modelpad gebonden aan de bestandsarray. |
| `color` | `HxUploadColor` | `'primary'` | Kleurenschema. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Knop-, sleep-en-neerzet- of galerijweergave. |
| `maxFileCount` | `number` | — | Maximaal aantal bestanden. |
| `maxFileSize` | `number` | — | Maximale bestandsgrootte. |
| `accept` | `string \| string[]` | — | Geaccepteerde MIME-typen/extensies. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Native capture-hint. |
| `read` / `write` | functie | — | Transformeer de modelopslag. |
| `preview` / `thumbnail` | functie | — | Providers voor bestandsvoorbeeld / thumbnail. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | paginainhoud | i18n-standaarden | Tekst van uploadknop/-gebied. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | with-check-velden | — | Validatie; upload ondersteunt `$check` en `$checkMsg` maar **niet** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-velden | — | Labelrij. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Zie [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
