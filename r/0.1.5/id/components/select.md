# Select

## Penggunaan Dasar

Dropdown select dengan penyaringan, pengurutan, dan penghapusan opsional. Menggunakan `HxPopup` secara internal untuk penempatan.

`HxWithCheckSelect` menambahkan validasi (lihat [WithCheck](/components/with-check)).

Label terpilih yang panjang dipotong dengan elipsis (satu baris).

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `options` | `HxSelectOptions<T>` | — | Sumber opsi ([lihat Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Muat ulang opsi saat path yang diberikan berubah |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Apa yang dilakukan dengan nilai saat ini saat opsi berubah |
| `clearable` | `boolean` | — | Tampilkan tombol hapus/X untuk mereset nilai; juga mengaktifkan Delete (dan Backspace di Mac) |
| `filter` | `boolean \| undefined` | — | Tampilkan input filter. Bila dihilangkan, input muncul setelah jumlah opsi mencapai `filterWhenOptionExceed`; `false` menonaktifkannya |
| `sort` | `boolean` | — | Urutkan opsi secara alfabetis berdasarkan label |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Render label kontrol tertutup dari opsi terpilih (field `selectedLabel` milik opsi tetap diutamakan) |
| `placeholder` | `boolean` | `true` | Apakah menampilkan teks placeholder saat tidak ada yang dipilih |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Teks placeholder atau kunci i18n |
| `downIcon` | `ReactNode` | — | Ikon dropdown kustom |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Scroll ke / sorot pilihan saat ini saat popup dibuka |
| `filterWhenOptionExceed` | `number` | `8` | Aktifkan filter otomatis saat jumlah opsi **>=** nilai ini (konfigurasi dijepit minimal 8) |
| `minPopupWidth` | `number` | — | Lebar minimum popup (px) |
| `maxPopupHeight` | `number` | `258` | Tinggi maksimum popup (px); konfigurasi dijepit minimal 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup minimal selebar pemicu |
| `enterToOpenPopup` | `boolean` | `false` | Enter membuka popup saat tertutup |
| `spaceToOpenPopup` | `boolean` | `true` | Spasi membuka popup saat tertutup |
| `popupPosition` | `'top' \| 'bottom'` | — | Paksa popup di bawah / di atas pemicu alih-alih mendeteksi otomatis |
| `popupAlignTo` | `'left' \| 'right'` | — | Paksa perataan horizontal dengan pemicu; logis, sehingga dicerminkan pada RTL |
| `zIndex` | `number` | — | z-index popup |
| `gapToEdge` | `number` | — | Jarak minimum antara popup dan tepi **viewport** (px) |

## Prop Popup (HxSelectPopup)

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Label saat opsi async dimuat |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Label saat tidak ada opsi yang cocok |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder input filter |

Penyaringan adalah pencocokan substring label tanpa memerhatikan huruf besar/kecil, dilakukan di sisi klien atas opsi yang dimuat; mengetik di filter tidak meminta ulang sumber opsi. Teks filter bertahan saat opsi berubah: saat opsi baru tiba, teksnya tetap ada dan diterapkan ulang padanya. Saat pemuatan opsi berikutnya menyusut di bawah `filterWhenOptionExceed`, input filter disembunyikan dan teksnya dihapus, memulihkan opsi yang tersembunyi.

## Navigasi Keyboard

- **Panah Atas / Bawah** — Dengan popup tertutup, buka popup; dengan popup terbuka, pindahkan sorotan (manipulasi atribut DOM menghindari render ulang pada daftar besar). Opsi nonaktif dilewati
- **Enter** — Pilih opsi yang disorot; dengan popup tertutup, membukanya hanya bila `enterToOpenPopup` diatur
- **Spasi** — Dengan popup tertutup, membukanya bila `spaceToOpenPopup` diatur; dengan popup terbuka, memilih
- **Escape** — Tutup popup
- **Delete** / **Backspace (Mac)** — Hapus nilai bila `clearable`
- **Tab** — Tidak ada perangkap fokus: pada pemicu, Tab memindahkan fokus ke input filter; di filter, Shift+Tab kembali ke pemicu dan Tab pindah ke node berikutnya yang dapat di-tab

## Sistem Event Internal

Select menggunakan `EventEmitter` untuk komunikasi pemicu-popup:
- `EvtHxSelect_OptionSelect` — opsi diklik/dipilih
- `EvtHxSelect_HoverPreviousOption` — Panah Atas
- `EvtHxSelect_HoverNextOption` — Panah Bawah
- `EvtHxSelect_SelectHoverOption` — Enter pada item yang disorot
- `EvtHxSelect_ClosePopup` — Escape atau klik di luar
- `EvtHxSelect_GetSelect` — pemicu meminta node DOM select
- `EvtHxSelect_GetFilterInput` — pemicu meminta node DOM input filter

## Event DOM Native

Input pemicu dan popup meneruskan semua event DOM standar, tetapi dalam praktik Anda jarang membutuhkannya — seleksi dikelola oleh pengikatan `$model`/`$field`, dan navigasi keyboard ditangani secara internal. Gunakan `onFocus`/`onBlur` bila Anda perlu melacak state fokus.

## Konfigurasi Global

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Opsi Async

## Dengan Validasi

Validasi berjalan saat nilai berubah. Pilih negara, lalu kosongkan dengan tombol ×.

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
