# Select

## Penggunaan Asas

Select juntai dengan penapisan, pengisihan dan pengosongan pilihan. Menggunakan `HxPopup` secara dalaman untuk kedudukan.

`HxWithCheckSelect` menambah pengesahan (lihat [WithCheck](/components/with-check)).

Label terpilih yang panjang dipendekkan dengan elipsis (satu baris).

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `options` | `HxSelectOptions<T>` | — | Sumber pilihan ([lihat Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Muat semula pilihan apabila laluan yang diberi berubah |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Apa yang perlu dibuat dengan nilai semasa apabila pilihan berubah |
| `clearable` | `boolean` | — | Tunjukkan butang clear/X untuk menetapkan semula nilai; juga mendayakan Delete (dan Backspace pada Mac) |
| `filter` | `boolean \| undefined` | — | Tunjukkan input penapis. Apabila ditinggalkan, ia muncul sebaik sahaja bilangan pilihan mencapai `filterWhenOptionExceed`; `false` melumpuhkannya |
| `sort` | `boolean` | — | Isih pilihan mengikut abjad berdasarkan label |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Render label kawalan tertutup daripada pilihan terpilih (medan `selectedLabel` pilihan itu sendiri masih diutamakan) |
| `placeholder` | `boolean` | `true` | Sama ada untuk menunjukkan teks placeholder apabila tiada apa dipilih |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Teks placeholder atau kunci i18n |
| `downIcon` | `ReactNode` | — | Ikon juntai tersuai |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Tatal ke / serlahkan pilihan semasa semasa dibuka |
| `filterWhenOptionExceed` | `number` | `8` | Dayakan penapis secara automatik apabila bilangan pilihan **>=** nilai ini (konfigurasi mengunci kepada sekurang-kurangnya 8) |
| `minPopupWidth` | `number` | — | Lebar minimum popup (px) |
| `maxPopupHeight` | `number` | `258` | Tinggi maksimum popup (px); konfigurasi mengunci kepada sekurang-kurangnya 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup sekurang-kurangnya selebar pencetus |
| `enterToOpenPopup` | `boolean` | `false` | Enter membuka popup apabila tertutup |
| `spaceToOpenPopup` | `boolean` | `true` | Space membuka popup apabila tertutup |
| `popupPosition` | `'top' \| 'bottom'` | — | Paksa popup di bawah / di atas pencetus dan bukan mengesan secara automatik |
| `popupAlignTo` | `'left' \| 'right'` | — | Paksa penjajaran mendatar dengan pencetus; logik, jadi ia dicerminkan dalam RTL |
| `zIndex` | `number` | — | z-index popup |
| `gapToEdge` | `number` | — | Jurang minimum antara popup dan tepi **viewport** (px) |

## Props Popup (HxSelectPopup)

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Label semasa pilihan async dimuatkan |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Label apabila tiada pilihan sepadan |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder input penapis |

Penapisan ialah padanan subrentetan label tidak sensitif huruf besar/kecil, dilakukan di sisi klien ke atas pilihan yang dimuatkan; menaip dalam penapis tidak mengulang kueri sumber pilihan. Teks penapis kekal merentas perubahan pilihan: apabila pilihan baharu tiba, teks kekal dan digunakan semula padanya. Apabila muatan pilihan kemudian mengecil di bawah `filterWhenOptionExceed`, input penapis disembunyikan dan teksnya dikosongkan, memulihkan sebarang pilihan yang tersembunyi.

## Navigasi Papan Kekunci

- **Anak panah Atas / Bawah** — Dengan popup tertutup, bukanya; dengan popup terbuka, gerakkan serlahan (manipulasi atribut DOM mengelakkan render semula pada senarai besar). Pilihan dilumpuhkan dilangkau
- **Enter** — Pilih pilihan terserlah; dengan popup tertutup, membukanya hanya apabila `enterToOpenPopup` ditetapkan
- **Space** — Dengan popup tertutup, membukanya apabila `spaceToOpenPopup` ditetapkan; dengan popup terbuka, memilih
- **Escape** — Tutup popup
- **Delete** / **Backspace (Mac)** — Kosongkan nilai apabila `clearable`
- **Tab** — Tiada perangkap fokus: pada pencetus, Tab memindahkan fokus ke input penapis; dalam penapis, Shift+Tab kembali ke pencetus dan Tab bergerak ke nod boleh-tab seterusnya

## Sistem Peristiwa Dalaman

Select menggunakan `EventEmitter` untuk komunikasi pencetus-popup:
- `EvtHxSelect_OptionSelect` — pilihan diklik/dipilih
- `EvtHxSelect_HoverPreviousOption` — Anak panah Atas
- `EvtHxSelect_HoverNextOption` — Anak panah Bawah
- `EvtHxSelect_SelectHoverOption` — Enter pada pilihan terserlah
- `EvtHxSelect_ClosePopup` — Escape atau klik di luar
- `EvtHxSelect_GetSelect` — pencetus meminta nod DOM select
- `EvtHxSelect_GetFilterInput` — pencetus meminta nod DOM input penapis

## Peristiwa DOM Asli

Input pencetus dan popup meneruskan semua peristiwa DOM standard, tetapi dalam praktiknya anda jarang memerlukannya — pemilihan dikendalikan oleh pengikatan `$model`/`$field`, dan navigasi papan kekunci dikendalikan secara dalaman. Gunakan `onFocus`/`onBlur` jika anda perlu menjejak state fokus.

## Konfigurasi Global

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Pilihan Async

## Dengan Pengesahan

Pengesahan berjalan pada perubahan. Pilih negara, kemudian kosongkannya dengan butang ×.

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
