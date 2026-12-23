# MSelect

## Basisgebruik

Meervoudige selectdropdown op basis van de enkele [Select](/components/select) — dezelfde popup, filter- en toetsenbordgedrag, met semantiek voor meervoudige selectie: de modelwaarde is een array van geselecteerde optiewaarden, selecties schakelen in de popup en geselecteerde opties worden weergegeven als verwijderbare badges in de invoer.

`HxWithCheckMSelect` voegt validatie toe (zie [WithCheck](/components/with-check)).

De modelwaarde kan elke vorm hebben via `toModel`/`fromModel`-converters; zonder deze bevat het veld de eenvoudige selectiearray. Een lege selectie schrijft `(void 0)` naar het model.

In compacte modus worden geselecteerde opties op één regel weergegeven; overlopende opties klappen samen in een `+N`-badge. In de standaardmodus (niet compact) wordt elke geselecteerde optie weergegeven als een badge met een verwijderknop.

Delete (of Backspace op Mac) op de **select-invoer** wist **alle** selecties via `clearValue()` — dit pad vereist `clearable`. Op een individuele **badge** verwijdert het die ene selectie — de verwijderknop per badge en Delete / Backspace op badgeniveau vereisen alleen dat de component niet `$disabled` is, ongeacht `clearable`. Geselecteerde opties worden in de popup gemarkeerd met een vinkpictogram en sorteren in compacte modus ook bovenaan (optiesortering, wanneer ingeschakeld, geldt nog steeds binnen elke groep).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

Zelfde als [Select-props](/components/select#props), plus:

`clearable` staat standaard op `true` voor `HxMSelect` (de enkele select heeft geen standaard); configureer het globaal met `configHxMSelect({ clearable: false })`.

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Zet de geselecteerde weergave-array om naar de modelwaarde |
| `fromModel` | `(value, context) => Array<any>` | — | Zet de modelwaarde om naar de geselecteerde weergave-array |
| `compact` | `boolean` | `false` | Weergave op één regel met overloop samengeklapt in een `+N`-badge; geselecteerde opties sorteren bovenaan in de popup |

Ook ondersteund (zelfde betekenis als bij `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (standaard `'clear'`), `enterToOpenPopup` (standaard `false`), `spaceToOpenPopup` (standaard `true`), `sameWidthAtMinimum` (standaard `true`).

Er is geen `maxChecked`-prop op `HxMSelect`; alleen `HxMCheckbox` beperkt het aantal selecties. De popup blijft open tijdens het schakelen van opties, en opties worden vergeleken met losse `==`.

## Popup-props (HxMSelectPopup)

Zelfde als [Select-popup-props](/components/select#popup-props-hxselectpopup), met dezelfde standaardwaarden voor i18n-sleutels als de enkele select.

## Toetsenbordnavigatie

Zelfde als [Select-toetsenbordnavigatie](/components/select#keyboard-navigation), met twee verschillen: Delete / Backspace op de invoer wist **alle** selecties (Delete / Backspace op badgeniveau verwijdert alleen die badge), en Tab op de trigger focust de filterinvoer alleen in compacte modus of wanneer niets is geselecteerd — bij gerenderde badges nemen de badges deel aan de standaard tabvolgorde.

## Intern eventsysteem

Spiegelt de `EventEmitter` van select onder `EvtHxMSelect_*`-namen:
- `EvtHxMSelect_OptionSelectedChange` — optie geklikt/geschakeld (invoer werkt het model bij)
- `EvtHxMSelect_OptionDeselect` — optie verwijderd via de verwijderknop van de badge (popup wist zijn actiefmarkering)
- `EvtHxMSelect_OptionDeselectAll` — alle selecties gewist (popup wist alle actiefmarkeringen)
- `EvtHxMSelect_HoverPreviousOption` — Arrow Up
- `EvtHxMSelect_HoverNextOption` — Arrow Down
- `EvtHxMSelect_SelectHoverOption` — Enter op gemarkeerd item
- `EvtHxMSelect_ClosePopup` — Escape of klik buiten
- `EvtHxMSelect_GetSelect` — trigger vraagt om de select-DOM-node
- `EvtHxMSelect_GetFilterInput` — trigger vraagt om de filterinvoer-DOM-node

## Globale configuratie

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Ook beschikbaar via de geketende instellings-API: `HxSettings.mSelect({...})`.

## Asynchrone opties

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Wis de selectie met de ×-knop.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
