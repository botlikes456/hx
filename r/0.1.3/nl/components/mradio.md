# MRadio

## Basisgebruik

Radioknopgroep voor enkelvoudige selectie. Rendert een lijst met radioknoppen uit een optiebron.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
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
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layoutrichting |
| `lanes` | `number` | — | Aantal rasterkolommen, 1–10 (voor `dir-x`-layout, genegeerd wanneer de richting verticaal is) |
| `gapX` | size token | — | Horizontale ruimte tussen opties |
| `gapY` | size token | — | Verticale ruimte tussen opties |
| `enterToSwitchValue` | `boolean` | `false` | Enter-toets schakelt |
| `spaceToSwitchValue` | `boolean` | `true` | Spatiebalk schakelt |
| `$disabled` | `DisabledPropValue<T>` | — | Schakelt de hele groep uit |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Tekst voor de laadstatus |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Tekst wanneer er geen opties zijn |

`option.$disabled` schakelt een individuele optie uit. Gelijkheid van selecties is strikt `===`. Er zijn geen `toModel` / `fromModel`, en er is geen groep-`allowUnchecked` — op de geselecteerde optie klikken wist deze nooit.

## Toetsenbordnavigatie

Er is geen navigatie met pijltjestoetsen op groepsniveau. Elke optie is een eigen tabstop; Enter/spatie selecteert de gefocuste optie.

## Rendering

Elke optie rendert een ARIA `<span role="radio">`, geen native input. Individuele eventlisteners zijn zelden nodig — selectie wordt afgehandeld door `$model`/`$field`-binding.

## Globale configuratie

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` worden per optie bepaald uit de radio-standaarden — configureer ze via `configHxRadio`, niet `configHxMRadio`. Er bestaat een vooraf ingepakte `HxWithCheckMRadio`-variant (zie [WithCheck](/components/with-check)).

## Zie ook

- [HxMCheckbox](/components/mcheckbox) — variant voor meervoudige selectie
- [HxRadio](/components/radio) — enkele radioknop

## Verticale indeling

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Kies Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
