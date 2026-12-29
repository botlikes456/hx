# MRadio

## Penggunaan Dasar

Grup tombol radio pilihan tunggal. Merender daftar tombol radio dari sumber opsi.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `options` | `HxSelectOptions<T>` | — | Sumber opsi ([lihat Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Muat ulang opsi saat path yang diberikan berubah |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Apa yang dilakukan dengan nilai saat ini saat opsi berubah |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Arah tata letak |
| `lanes` | `number` | — | Jumlah kolom grid, 1–10 (untuk tata letak `dir-x`, diabaikan saat arahnya vertikal) |
| `gapX` | token ukuran | — | Jarak horizontal antar opsi |
| `gapY` | token ukuran | — | Jarak vertikal antar opsi |
| `enterToSwitchValue` | `boolean` | `false` | Tombol Enter mengubah nilai |
| `spaceToSwitchValue` | `boolean` | `true` | Tombol Spasi mengubah nilai |
| `$disabled` | `DisabledPropValue<T>` | — | Menonaktifkan seluruh grup |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Teks state loading |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Teks opsi kosong |

`option.$disabled` menonaktifkan opsi individual. Kesetaraan seleksi bersifat ketat `===`. Tidak ada `toModel` / `fromModel`, dan tidak ada `allowUnchecked` grup — mengklik opsi yang sudah dipilih tidak pernah membatalkannya.

## Navigasi Keyboard

Tidak ada navigasi panah di tingkat grup. Setiap opsi adalah tab stop sendiri; Enter/Spasi memilih opsi yang sedang fokus.

## Rendering

Setiap opsi merender `<span role="radio">` ARIA, bukan input native. Listener event individual jarang dibutuhkan — seleksi ditangani oleh pengikatan `$model`/`$field`.

## Konfigurasi Global

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` di-resolve per opsi dari default radio — konfigurasikan keduanya melalui `configHxRadio`, bukan `configHxMRadio`. Varian `HxWithCheckMRadio` yang sudah dibungkus tersedia (lihat [WithCheck](/components/with-check)).

## Lihat Juga

- [HxMCheckbox](/components/mcheckbox) — varian multi-pilih
- [HxRadio](/components/radio) — tombol radio tunggal

## Tata Letak Vertikal

## Dengan Validasi

Validasi berjalan saat nilai berubah. Pilih Large.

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
