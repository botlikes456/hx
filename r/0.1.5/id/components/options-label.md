# OptionsLabel

## Penggunaan Dasar

Komponen tampilan yang me-resolve nilai terikat (tunggal atau array) menjadi label opsi. Menggunakan pipeline opsi yang sama dengan `HxSelect` (array statis atau opsi fungsi sync/async). Merender `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Opsi yang cocok merender `option.selectedLabel ?? option.label`. Pencocokan nilai bersifat longgar (`==`), sehingga nilai model numerik cocok dengan nilai opsi numerik. Nilai yang cocok juga dicerminkan pada atribut `data-hx-options-label-value`.

## State (`data-hx-options-label-state`)

| State | Kondisi | Konten |
|-------|-----------|---------|
| `loading` | opsi belum di-resolve | `optionsOnLoadKey` |
| `no-options` | opsi di-resolve menjadi array kosong | `noOptionsKey` |
| `no-value` | nilai terikat null/undefined | kosong |
| `option-found` | nilai tunggal cocok, atau setiap nilai array cocok | label yang cocok, array digabung dengan `,` |
| `some-option-not-found` | array dengan sebagian cocok | hanya label yang cocok, nilai yang hilang dilewati |
| `option-not-found` | nilai tunggal tidak cocok, atau array tanpa kecocokan sama sekali | `optionNotFoundKey` (tunggal) / kosong (array) |

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif (wajib) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path ke nilai yang ditampilkan |
| `options` | `HxSelectOptions<T>` | — | Sumber opsi: array statis, fungsi sync, atau async |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Path model yang memicu pemuatan ulang opsi |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Penyesuaian nilai saat opsi dimuat ulang melalui `optionsDependsOn`; dengan `'clear'`, pemuatan ulang menetapkan nilai ke `null` setiap kali nilai non-null (bukan hanya saat nilai hilang dari opsi baru) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Teks state loading |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Teks state opsi kosong |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Teks state tidak ditemukan |

## Konfigurasi Global

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Nilai Array

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
