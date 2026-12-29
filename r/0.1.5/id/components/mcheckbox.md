# MCheckbox

## Penggunaan Dasar

Grup checkbox multi-pilih. Merender daftar checkbox dari sumber opsi.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model (menyimpan array nilai terpilih) |
| `options` | `HxSelectOptions<T>` | — | Sumber opsi — array statis, atau fungsi yang mengembalikan array / promise ([lihat Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Muat ulang opsi saat path yang diberikan berubah |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Apa yang dilakukan dengan nilai saat ini saat opsi berubah |
| `toModel` | `(value, context) => any` | — | Konversi array tampilan tercentang ke nilai model |
| `fromModel` | `(value, context) => Array<any>` | — | Konversi nilai model ke array tampilan tercentang |
| `maxChecked` | `number` | — | Pilihan bersamaan maksimum. Pada batasnya, opsi yang belum dicentang menjadi nonaktif; yang sudah dicentang tetap aktif |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Arah tata letak |
| `lanes` | `number` | — | Jumlah kolom grid, 1–10 (untuk tata letak `dir-x`, diabaikan saat arahnya vertikal) |
| `gapX` | token ukuran | — | Jarak horizontal antar opsi |
| `gapY` | token ukuran | — | Jarak vertikal antar opsi |
| `enterToSwitchValue` | `boolean` | `false` | Tombol Enter mengubah nilai |
| `spaceToSwitchValue` | `boolean` | `true` | Tombol Spasi mengubah nilai |
| `$disabled` | `DisabledPropValue<T>` | — | Menonaktifkan seluruh grup |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Teks state loading |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Teks opsi kosong |

`option.$disabled` menonaktifkan opsi individual. Pilihan kosong ditulis sebagai `(void 0)`, dan kesetaraan seleksi menggunakan `==` longgar.

## Navigasi Keyboard

Tidak ada navigasi panah di tingkat grup. Setiap opsi adalah tab stop sendiri; Enter/Spasi mengubah opsi yang sedang fokus.

## Rendering

Setiap opsi merender `<span role="checkbox">` ARIA, bukan input native. Listener event individual jarang dibutuhkan — seleksi ditangani oleh pengikatan `$model`/`$field`.

## Konfigurasi Global

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` di-resolve per opsi dari default checkbox — konfigurasikan keduanya melalui `configHxCheckbox`, bukan `configHxMCheckbox`. Varian `HxWithCheckMCheckbox` yang sudah dibungkus tersedia (lihat [WithCheck](/components/with-check)).

## Lihat Juga

- [HxMRadio](/components/mradio) — varian radio pilihan tunggal
- [HxSelectOptions](/components/common#select-options) — referensi tipe opsi

## Lajur Horizontal

## Dengan Validasi

Validasi berjalan saat nilai berubah. Hapus centang semua opsi.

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
