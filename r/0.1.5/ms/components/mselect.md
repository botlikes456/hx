# MSelect

## Penggunaan Asas

Select juntai berbilang berdasarkan [Select](/components/select) tunggal — popup, penapis dan tingkah laku papan kekunci yang sama, dengan semantik pilihan berbilang: nilai model ialah array nilai pilihan yang dipilih, pilihan ditogol dalam popup, dan pilihan yang dipilih dipaparkan sebagai badge boleh dibuang dalam input.

`HxWithCheckMSelect` menambah pengesahan (lihat [WithCheck](/components/with-check)).

Nilai model boleh berbentuk apa sahaja melalui penukar `toModel`/`fromModel`; tanpa penukar tersebut, medan memegang array pilihan biasa. Pilihan kosong menulis `(void 0)` ke model.

Dalam mod padat, pilihan yang dipilih dipaparkan pada satu baris; pilihan yang melimpah diringkaskan menjadi badge `+N`. Dalam mod lalai (bukan padat), setiap pilihan yang dipilih dipaparkan sebagai badge dengan butang buang.

Delete (atau Backspace pada Mac) pada **input select** mengosongkan **semua** pilihan melalui `clearValue()` — laluan ini memerlukan `clearable`. Pada **badge** individu, ia membuang pilihan tersebut — butang buang setiap badge dan Delete / Backspace pada peringkat badge hanya memerlukan komponen tidak `$disabled`, tanpa mengira `clearable`. Pilihan yang dipilih ditanda dengan ikon semak dalam popup, dan dalam mod padat ia juga disusun ke atas (pengisihan pilihan, apabila didayakan, masih terpakai dalam setiap kumpulan).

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

Sama seperti [prop Select](/components/select#props), tambah:

`clearable` lalai kepada `true` untuk `HxMSelect` (select tunggal tiada lalai); konfigurasikannya secara global dengan `configHxMSelect({ clearable: false })`.

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Tukar array paparan yang dipilih kepada nilai model |
| `fromModel` | `(value, context) => Array<any>` | — | Tukar nilai model kepada array paparan yang dipilih |
| `compact` | `boolean` | `false` | Pemaparan satu baris dengan limpahan diringkaskan menjadi badge `+N`; pilihan yang dipilih disusun ke atas dalam popup |

Juga disokong (makna sama seperti pada `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (lalai `'clear'`), `enterToOpenPopup` (lalai `false`), `spaceToOpenPopup` (lalai `true`), `sameWidthAtMinimum` (lalai `true`).

Tiada prop `maxChecked` pada `HxMSelect`; hanya `HxMCheckbox` mengehadkan bilangan pilihan. Popup kekal terbuka semasa menogol pilihan, dan pilihan dibandingkan dengan `==` longgar.

## Props Popup (HxMSelectPopup)

Sama seperti [prop popup Select](/components/select#popup-props-hxselectpopup), dengan lalai kunci i18n yang sama seperti select tunggal.

## Navigasi Papan Kekunci

Sama seperti [navigasi papan kekunci Select](/components/select#keyboard-navigation), dengan dua perbezaan: Delete / Backspace pada input mengosongkan **semua** pilihan (Delete / Backspace pada peringkat badge hanya membuang badge itu), dan Tab pada pencetus memfokuskan input penapis hanya dalam mod padat atau apabila tiada apa-apa dipilih — dengan badge yang dipaparkan, badge menyertai urutan Tab lalai.

## Sistem Peristiwa Dalaman

Mencerminkan `EventEmitter` select di bawah nama `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — pilihan diklik/ditogol (input mengemas kini model)
- `EvtHxMSelect_OptionDeselect` — pilihan dibuang melalui butang buang badge (popup mengosongkan tanda aktifnya)
- `EvtHxMSelect_OptionDeselectAll` — semua pilihan dikosongkan (popup mengosongkan semua tanda aktif)
- `EvtHxMSelect_HoverPreviousOption` — Anak panah Atas
- `EvtHxMSelect_HoverNextOption` — Anak panah Bawah
- `EvtHxMSelect_SelectHoverOption` — Enter pada yang diserlahkan
- `EvtHxMSelect_ClosePopup` — Escape atau klik di luar
- `EvtHxMSelect_GetSelect` — pencetus meminta nod DOM select
- `EvtHxMSelect_GetFilterInput` — pencetus meminta nod DOM input penapis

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

Juga tersedia melalui API tetapan berantai: `HxSettings.mSelect({...})`.

## Pilihan Async

## Dengan Pengesahan

Pengesahan dijalankan pada perubahan. Kosongkan pilihan dengan butang ×.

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
