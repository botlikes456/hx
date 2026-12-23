# MCheckbox

## Basisgebruik

Meervoudig selecteerbare checkboxgroep. Rendert een lijst met checkboxes uit een optiebron.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld (bevat een array van geselecteerde waarden) |
| `options` | `HxSelectOptions<T>` | — | Optiebron — statische array, of een functie die een array / promise teruggeeft ([zie Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Opties opnieuw laden wanneer het/de opgegeven pad(en) verandert/veranderen |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Wat te doen met de huidige waarde wanneer opties veranderen |
| `toModel` | `(value, context) => any` | — | Zet de aangevinkte weergave-array om naar de modelwaarde |
| `fromModel` | `(value, context) => Array<any>` | — | Zet de modelwaarde om naar de aangevinkte weergave-array |
| `maxChecked` | `number` | — | Maximaal aantal gelijktijdige selecties. Bij de limiet worden niet-aangevinkte opties uitgeschakeld; aangevinkte opties blijven ingeschakeld |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layoutrichting |
| `lanes` | `number` | — | Aantal rasterkolommen, 1–10 (voor `dir-x`-layout, genegeerd wanneer de richting verticaal is) |
| `gapX` | size token | — | Horizontale ruimte tussen opties |
| `gapY` | size token | — | Verticale ruimte tussen opties |
| `enterToSwitchValue` | `boolean` | `false` | Enter-toets schakelt de waarde |
| `spaceToSwitchValue` | `boolean` | `true` | Spatiebalk schakelt de waarde |
| `$disabled` | `DisabledPropValue<T>` | — | Schakelt de hele groep uit |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Tekst voor de laadstatus |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Tekst wanneer er geen opties zijn |

`option.$disabled` schakelt een individuele optie uit. Een lege selectie wordt geschreven als `(void 0)`, en gelijkheid van selecties gebruikt losse `==`.

## Toetsenbordnavigatie

Er is geen navigatie met pijltjestoetsen op groepsniveau. Elke optie is een eigen tabstop; Enter/spatie schakelt de gefocuste optie.

## Rendering

Elke optie rendert een ARIA `<span role="checkbox">`, geen native input. Individuele eventlisteners zijn zelden nodig — selectie wordt afgehandeld door `$model`/`$field`-binding.

## Globale configuratie

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` worden per optie bepaald uit de checkbox-standaarden — configureer ze via `configHxCheckbox`, niet `configHxMCheckbox`. Er bestaat een vooraf ingepakte `HxWithCheckMCheckbox`-variant (zie [WithCheck](/components/with-check)).

## Zie ook

- [HxMRadio](/components/mradio) — radio-variant voor enkelvoudige selectie
- [HxSelectOptions](/components/common#select-options) — type-referentie voor opties

## Horizontale banen

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Vink elke optie uit.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
