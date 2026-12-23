# Radio

## Penggunaan Asas

Butang radio tunggal yang terikat pada medan model.

`HxWithCheckRadio` menambah pengesahan (lihat [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Nilai ke-1 = ditanda, ke-2 = tidak ditanda. Elemen ke-3 pilihan `(modelValue) => boolean` hanya dipanggil apabila nilai model tidak sama dengan mana-mana dua nilai pertama |
| `allowUnchecked` | `boolean` | `false` | Benarkan menyahpilih radio yang sudah ditanda; terpakai pada klik dan papan kekunci |
| `text` | `ReactNode` | — | Teks label di sebelah butang radio |
| `enterToSwitchValue` | `boolean` | `false` | Kekunci Enter menogol |
| `spaceToSwitchValue` | `boolean` | `true` | Kekunci Space menogol |
| `$visible` | `VisiblePropValue<T>` | `true` | Sama seperti tiga bentuk `$disabled`, melalui `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Menyekat klik dan papan kekunci serta mengalihkan kawalan daripada urutan tab |
| `$change` | `ChangePropValue<T>` | — | Pendengar yang dipanggil dengan `(event, model, context)` apabila laluan yang dipantau berubah |

## Pemaparan dan Peristiwa

Kawalan memaparkan `<span role="radio">` ARIA, bukan `<input>` natif. Menogol hanya memanggil `ERO.setValue` dan render semula, jadi tiada peristiwa `change` natif dicetuskan — bertindak balas melalui `$model` / `$field` atau `onClick` pada akar.

## Konfigurasi Global

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Benarkan Nyahpilih

## Dengan Pengesahan

Pengesahan dijalankan pada perubahan. Klik radio yang ditanda sekali lagi untuk menyahpilihnya.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
