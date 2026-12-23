# Select

## Basisgebruik

Dropdown-select met optionele filtering, sortering en wissen. Gebruikt intern `HxPopup` voor positionering.

`HxWithCheckSelect` voegt validatie toe (zie [WithCheck](/components/with-check)).

Lange geselecteerde labels worden op één regel afgekapt met een beletselteken.

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `options` | `HxSelectOptions<T>` | — | Optiebron ([zie Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Opties opnieuw laden wanneer het/de opgegeven pad(en) verandert/veranderen |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Wat te doen met de huidige waarde wanneer opties veranderen |
| `clearable` | `boolean` | — | Een wis-/X-knop tonen om de waarde te resetten; schakelt ook Delete (en Backspace op Mac) in |
| `filter` | `boolean \| undefined` | — | Het filterinvoerveld tonen. Wanneer weggelaten, verschijnt het zodra het aantal opties `filterWhenOptionExceed` bereikt; `false` schakelt het uit |
| `sort` | `boolean` | — | Opties alfabetisch op label sorteren |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Het label van het gesloten besturingselement renderen op basis van de geselecteerde optie (het `selectedLabel`-veld van de optie zelf heeft nog steeds voorrang) |
| `placeholder` | `boolean` | `true` | Of de placeholdertekst wordt getoond wanneer niets is geselecteerd |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Placeholdertekst of i18n-sleutel |
| `downIcon` | `ReactNode` | — | Aangepast dropdownpictogram |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Bij openen naar de huidige selectie scrollen / deze markeren |
| `filterWhenOptionExceed` | `number` | `8` | Schakel het filter automatisch in wanneer het aantal opties **>=** deze waarde is (config kapt af op minstens 8) |
| `minPopupWidth` | `number` | — | Minimale popupbreedte (px) |
| `maxPopupHeight` | `number` | `258` | Maximale popuphoogte (px); config kapt af op minstens 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup minstens zo breed als de trigger |
| `enterToOpenPopup` | `boolean` | `false` | Enter opent de popup wanneer gesloten |
| `spaceToOpenPopup` | `boolean` | `true` | Spatie opent de popup wanneer gesloten |
| `popupPosition` | `'top' \| 'bottom'` | — | Forceer de popup onder / boven de trigger in plaats van automatisch detecteren |
| `popupAlignTo` | `'left' \| 'right'` | — | Forceer horizontale uitlijning met de trigger; logisch, dus gespiegeld in RTL |
| `zIndex` | `number` | — | z-index van de popup |
| `gapToEdge` | `number` | — | Minimale ruimte tussen de popup en de **viewport**-rand (px) |

## Popup-props (HxSelectPopup)

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Label terwijl asynchrone opties laden |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Label wanneer geen opties overeenkomen |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder van het filterinvoerveld |

Filteren is een hoofdletterongevoelige substring-match op labels, client-side uitgevoerd op de geladen opties; typen in het filter vraagt de optiebron niet opnieuw op. De filtertekst blijft behouden na een optiewijziging: wanneer nieuwe opties aankomen, blijft de tekst staan en wordt deze opnieuw toegepast. Wanneer een latere optielading krimpt tot onder `filterWhenOptionExceed`, wordt het filterinvoerveld verborgen en de tekst gewist, waardoor verborgen opties weer worden hersteld.

## Toetsenbordnavigatie

- **Arrow Up / Down** — Met de popup gesloten: open deze; met de popup open: verplaats de markering (DOM-attribuutmanipulatie voorkomt opnieuw renderen bij grote lijsten). Uitgeschakelde opties worden overgeslagen
- **Enter** — De gemarkeerde optie selecteren; met de popup gesloten opent deze alleen wanneer `enterToOpenPopup` is ingesteld
- **Space** — Met de popup gesloten opent deze wanneer `spaceToOpenPopup` is ingesteld; met de popup open selecteert
- **Escape** — Popup sluiten
- **Delete** / **Backspace (Mac)** — De waarde wissen wanneer `clearable`
- **Tab** — Er is geen focusopsluiting: op de trigger verplaatst Tab de focus naar het filterinvoerveld; in het filter keert Shift+Tab terug naar de trigger en verplaatst Tab naar het volgende tabbare element

## Intern eventsysteem

De select gebruikt `EventEmitter` voor communicatie tussen trigger en popup:
- `EvtHxSelect_OptionSelect` — optie geklikt/geselecteerd
- `EvtHxSelect_HoverPreviousOption` — Arrow Up
- `EvtHxSelect_HoverNextOption` — Arrow Down
- `EvtHxSelect_SelectHoverOption` — Enter op gemarkeerd item
- `EvtHxSelect_ClosePopup` — Escape of klik buiten
- `EvtHxSelect_GetSelect` — trigger vraagt om de select-DOM-node
- `EvtHxSelect_GetFilterInput` — trigger vraagt om de filterinvoer-DOM-node

## Native DOM-events

De triggerinvoer en popup geven alle standaard DOM-events door, maar in de praktijk heb je ze zelden nodig — selectie wordt beheerd door `$model`/`$field`-binding en toetsenbordnavigatie wordt intern afgehandeld. Gebruik `onFocus`/`onBlur` als je de focusstatus wilt volgen.

## Globale configuratie

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Asynchrone opties

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Kies een land en wis het vervolgens met de ×-knop.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
