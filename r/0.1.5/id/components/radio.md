# Radio

## Penggunaan Dasar

Tombol radio tunggal yang terikat ke field model.

`HxWithCheckRadio` menambahkan validasi (lihat [WithCheck](/components/with-check)).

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Nilai ke-1 = checked, ke-2 = unchecked. Elemen ke-3 opsional `(modelValue) => boolean` hanya dipanggil saat nilai model tidak sama dengan kedua nilai pertama |
| `allowUnchecked` | `boolean` | `false` | Izinkan membatalkan pilihan radio yang sudah dicentang; berlaku untuk klik dan keyboard |
| `text` | `ReactNode` | — | Teks label di samping tombol radio |
| `enterToSwitchValue` | `boolean` | `false` | Tombol Enter mengubah nilai |
| `spaceToSwitchValue` | `boolean` | `true` | Tombol Spasi mengubah nilai |
| `$visible` | `VisiblePropValue<T>` | `true` | Tiga bentuk yang sama dengan `$disabled`, melalui `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Memblokir klik dan keyboard serta menghapus kontrol dari urutan tab |
| `$change` | `ChangePropValue<T>` | — | Listener yang dipanggil dengan `(event, model, context)` saat path yang dipantau berubah |

## Rendering dan Event

Kontrol merender `<span role="radio">` ARIA, bukan `<input>` native. Mengubah status hanya memanggil `ERO.setValue` dan me-render ulang, sehingga tidak ada event `change` native yang dipancarkan — bereaksilah melalui `$model` / `$field` atau `onClick` pada root.

## Konfigurasi Global

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Izinkan Tidak Terpilih

## Dengan Validasi

Validasi berjalan saat nilai berubah. Klik radio yang sudah tercentang lagi untuk membatalkan pilihannya.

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
