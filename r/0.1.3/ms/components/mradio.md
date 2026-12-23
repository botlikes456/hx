# MRadio

## Penggunaan Asas

Kumpulan butang radio pilihan tunggal. Memaparkan senarai butang radio daripada sumber pilihan.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `options` | `HxSelectOptions<T>` | — | Sumber pilihan ([lihat Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Muat semula pilihan apabila laluan yang diberikan berubah |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Apa yang perlu dilakukan dengan nilai semasa apabila pilihan berubah |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Arah susun atur |
| `lanes` | `number` | — | Bilangan lajur grid, 1–10 (untuk susun atur `dir-x`, diabaikan apabila arah menegak) |
| `gapX` | token saiz | — | Jurang mendatar antara pilihan |
| `gapY` | token saiz | — | Jurang menegak antara pilihan |
| `enterToSwitchValue` | `boolean` | `false` | Kekunci Enter menogol |
| `spaceToSwitchValue` | `boolean` | `true` | Kekunci Space menogol |
| `$disabled` | `DisabledPropValue<T>` | — | Melumpuhkan keseluruhan kumpulan |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Teks state memuatkan |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Teks pilihan kosong |

`option.$disabled` melumpuhkan satu pilihan individu. Kesamaan pilihan adalah `===` ketat. Tiada `toModel` / `fromModel`, dan tiada `allowUnchecked` pada kumpulan — mengklik pilihan yang dipilih tidak pernah mengosongkannya.

## Navigasi Papan Kekunci

Tiada navigasi anak panah pada peringkat kumpulan. Setiap pilihan ialah hentian tab tersendiri; Enter/Space memilih pilihan yang berfokus.

## Pemaparan

Setiap pilihan memaparkan `<span role="radio">` ARIA, bukan input natif. Pendengar peristiwa individu jarang diperlukan — pemilihan dikendalikan oleh pengikatan `$model`/`$field`.

## Konfigurasi Global

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` diselesaikan bagi setiap pilihan daripada lalai radio — konfigurasikannya melalui `configHxRadio`, bukan `configHxMRadio`. Varian `HxWithCheckMRadio` yang telah dibalut tersedia (lihat [WithCheck](/components/with-check)).

## Lihat Juga

- [HxMCheckbox](/components/mcheckbox) — varian pilihan berbilang
- [HxRadio](/components/radio) — butang radio tunggal

## Susun Atur Menegak

## Dengan Pengesahan

Pengesahan dijalankan pada perubahan. Pilih Large.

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
