# Checkbox

## Penggunaan Dasar

Checkbox tunggal yang terikat ke field model. Nilainya dicocokkan dengan pasangan nilai yang dapat dikonfigurasi.

`HxWithCheckCheckbox` menambahkan validasi (lihat [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Nilai ke-1 = checked, ke-2 = unchecked. Elemen ke-3 opsional `(modelValue) => boolean` hanya dipanggil saat nilai model tidak sama dengan kedua nilai pertama |
| `text` | `ReactNode` | — | Teks label yang ditampilkan di samping checkbox |
| `enterToSwitchValue` | `boolean` | `false` | Tombol Enter mengubah nilai |
| `spaceToSwitchValue` | `boolean` | `true` | Tombol Spasi mengubah nilai |

## Rendering dan Event

Kontrol merender `<span role="checkbox">` ARIA, bukan `<input>` native; mengubah status memanggil `ERO.setValue` dan me-render ulang. Akibatnya tidak ada event `change` native yang dipancarkan — bereaksilah melalui `$model` / `$field` atau `onClick` pada root.

`$disabled` memblokir klik dan keyboard serta menghapus kontrol dari urutan tab. `$visible` tersedia melalui `HxEditSingleFieldProps`.

Semua event `<div>` standar diteruskan — yang umum digunakan: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Konfigurasi Global

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Pasangan Nilai Kustom

## Dengan Validasi

Validasi berjalan saat nilai berubah. Hapus centang pada kotak.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
