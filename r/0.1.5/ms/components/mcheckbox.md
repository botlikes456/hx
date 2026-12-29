# MCheckbox

## Penggunaan Asas

Kumpulan checkbox pilihan berbilang. Memaparkan senarai checkbox daripada sumber pilihan.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model (memegang array nilai yang dipilih) |
| `options` | `HxSelectOptions<T>` | — | Sumber pilihan — array statik, atau fungsi yang mengembalikan array / promise ([lihat Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Muat semula pilihan apabila laluan yang diberikan berubah |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Apa yang perlu dilakukan dengan nilai semasa apabila pilihan berubah |
| `toModel` | `(value, context) => any` | — | Tukar array paparan yang ditanda kepada nilai model |
| `fromModel` | `(value, context) => Array<any>` | — | Tukar nilai model kepada array paparan yang ditanda |
| `maxChecked` | `number` | — | Maksimum pilihan serentak. Apabila had dicapai, pilihan yang tidak ditanda dilumpuhkan; yang ditanda kekal didayakan |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Arah susun atur |
| `lanes` | `number` | — | Bilangan lajur grid, 1–10 (untuk susun atur `dir-x`, diabaikan apabila arah menegak) |
| `gapX` | token saiz | — | Jurang mendatar antara pilihan |
| `gapY` | token saiz | — | Jurang menegak antara pilihan |
| `enterToSwitchValue` | `boolean` | `false` | Kekunci Enter menogol nilai |
| `spaceToSwitchValue` | `boolean` | `true` | Kekunci Space menogol nilai |
| `$disabled` | `DisabledPropValue<T>` | — | Melumpuhkan keseluruhan kumpulan |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Teks state memuatkan |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Teks pilihan kosong |

`option.$disabled` melumpuhkan satu pilihan individu. Pilihan kosong ditulis sebagai `(void 0)`, dan kesamaan pilihan menggunakan `==` longgar.

## Navigasi Papan Kekunci

Tiada navigasi anak panah pada peringkat kumpulan. Setiap pilihan ialah hentian tab tersendiri; Enter/Space menogol pilihan yang berfokus.

## Pemaparan

Setiap pilihan memaparkan `<span role="checkbox">` ARIA, bukan input natif. Pendengar peristiwa individu jarang diperlukan — pemilihan dikendalikan oleh pengikatan `$model`/`$field`.

## Konfigurasi Global

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` diselesaikan bagi setiap pilihan daripada lalai checkbox — konfigurasikannya melalui `configHxCheckbox`, bukan `configHxMCheckbox`. Varian `HxWithCheckMCheckbox` yang telah dibalut tersedia (lihat [WithCheck](/components/with-check)).

## Lihat Juga

- [HxMRadio](/components/mradio) — varian radio pilihan tunggal
- [HxSelectOptions](/components/common#select-options) — rujukan jenis pilihan

## Lajur Mendatar

## Dengan Pengesahan

Pengesahan dijalankan pada perubahan. Nyah tanda setiap pilihan.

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
