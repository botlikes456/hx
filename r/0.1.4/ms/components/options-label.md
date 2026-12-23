# OptionsLabel

## Penggunaan Asas

Komponen paparan yang menyelesaikan nilai terikat (tunggal atau array) kepada label pilihan. Menggunakan saluran pilihan yang sama seperti `HxSelect` (array statik atau pilihan fungsi segerak/async). Memaparkan `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Pilihan yang sepadan memaparkan `option.selectedLabel ?? option.label`. Padanan nilai adalah longgar (`==`), jadi nilai model berangka sepadan dengan nilai pilihan berangka. Nilai yang sepadan juga dicerminkan pada atribut `data-hx-options-label-value`.

## State (`data-hx-options-label-state`)

| State | Keadaan | Kandungan |
|-------|-----------|---------|
| `loading` | pilihan belum diselesaikan | `optionsOnLoadKey` |
| `no-options` | pilihan diselesaikan kepada array kosong | `noOptionsKey` |
| `no-value` | nilai terikat ialah null/undefined | kosong |
| `option-found` | nilai tunggal sepadan, atau setiap nilai array sepadan | label yang sepadan, array digabungkan dengan `,` |
| `some-option-not-found` | array dengan padanan separa | label yang sepadan sahaja, nilai yang hilang dilangkau |
| `option-not-found` | nilai tunggal tidak sepadan, atau array tanpa padanan sama sekali | `optionNotFoundKey` (tunggal) / kosong (array) |

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif (wajib) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan kepada nilai untuk dipaparkan |
| `options` | `HxSelectOptions<T>` | — | Sumber pilihan: array statik, fungsi segerak atau async |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Laluan model yang mencetuskan muat semula pilihan |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Penyesuaian nilai apabila pilihan dimuat semula melalui `optionsDependsOn`; dengan `'clear'`, muat semula menetapkan nilai kepada `null` setiap kali ia bukan null (bukan hanya apabila ia hilang daripada pilihan baharu) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Teks state memuatkan |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Teks state pilihan kosong |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Teks state tidak dijumpai |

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
