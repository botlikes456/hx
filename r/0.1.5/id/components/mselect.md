# MSelect

## Penggunaan Dasar

Dropdown select multi berbasis [Select](/components/select) tunggal — popup, penyaringan, dan perilaku keyboard yang sama, dengan semantik multi-pilihan: nilai model adalah array nilai opsi terpilih, pilihan di-toggle di popup, dan opsi terpilih dirender sebagai badge yang dapat dihapus di input.

`HxWithCheckMSelect` menambahkan validasi (lihat [WithCheck](/components/with-check)).

Nilai model dapat memiliki bentuk apa pun melalui konverter `toModel`/`fromModel`; tanpanya field menyimpan array seleksi biasa. Seleksi kosong menulis `(void 0)` ke model.

Dalam mode compact, opsi terpilih dirender dalam satu baris; opsi yang meluap diciutkan menjadi badge `+N`. Dalam mode default (non-compact), setiap opsi terpilih dirender sebagai badge dengan tombol hapus.

Delete (atau Backspace di Mac) pada **input select** menghapus **semua** seleksi melalui `clearValue()` — jalur ini memerlukan `clearable`. Pada **badge** individual, Delete menghapus seleksi tersebut saja — tombol hapus per badge dan Delete / Backspace tingkat badge hanya memerlukan komponen tidak `$disabled`, terlepas dari `clearable`. Opsi terpilih ditandai dengan ikon centang di popup, dan dalam mode compact juga diurutkan ke atas (pengurutan opsi, bila aktif, tetap berlaku di dalam setiap grup).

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

Sama dengan [prop Select](/components/select#props), ditambah:

`clearable` default-nya `true` untuk `HxMSelect` (select tunggal tidak memiliki default); konfigurasikan secara global dengan `configHxMSelect({ clearable: false })`.

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Konversi array tampilan terpilih ke nilai model |
| `fromModel` | `(value, context) => Array<any>` | — | Konversi nilai model ke array tampilan terpilih |
| `compact` | `boolean` | `false` | Rendering satu baris dengan luapan diciutkan menjadi badge `+N`; opsi terpilih diurutkan ke atas di popup |

Juga didukung (makna sama seperti pada `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (default `'clear'`), `enterToOpenPopup` (default `false`), `spaceToOpenPopup` (default `true`), `sameWidthAtMinimum` (default `true`).

Tidak ada prop `maxChecked` pada `HxMSelect`; hanya `HxMCheckbox` yang membatasi jumlah seleksi. Popup tetap terbuka saat mengubah opsi, dan opsi dibandingkan dengan `==` longgar.

## Prop Popup (HxMSelectPopup)

Sama dengan [prop popup Select](/components/select#popup-props-hxselectpopup), dengan default kunci i18n yang sama seperti select tunggal.

## Navigasi Keyboard

Sama dengan [navigasi keyboard Select](/components/select#keyboard-navigation), dengan dua perbedaan: Delete / Backspace pada input menghapus **semua** seleksi (Delete / Backspace tingkat badge hanya menghapus badge tersebut), dan Tab pada pemicu memfokuskan input filter hanya dalam mode compact atau saat tidak ada yang terpilih — saat badge dirender, badge ikut dalam urutan Tab default.

## Sistem Event Internal

Mencerminkan `EventEmitter` select di bawah nama `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — opsi diklik/di-toggle (input memperbarui model)
- `EvtHxMSelect_OptionDeselect` — opsi dihapus melalui tombol hapus badge (popup menghapus tanda aktifnya)
- `EvtHxMSelect_OptionDeselectAll` — semua seleksi dihapus (popup menghapus semua tanda aktif)
- `EvtHxMSelect_HoverPreviousOption` — Panah Atas
- `EvtHxMSelect_HoverNextOption` — Panah Bawah
- `EvtHxMSelect_SelectHoverOption` — Enter pada item yang disorot
- `EvtHxMSelect_ClosePopup` — Escape atau klik di luar
- `EvtHxMSelect_GetSelect` — pemicu meminta node DOM select
- `EvtHxMSelect_GetFilterInput` — pemicu meminta node DOM input filter

## Konfigurasi Global

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Juga tersedia melalui API pengaturan berantai: `HxSettings.mSelect({...})`.

## Opsi Async

## Dengan Validasi

Validasi berjalan saat nilai berubah. Kosongkan pilihan dengan tombol ×.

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
