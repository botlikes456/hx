# Checkbox

## Penggunaan Asas

Checkbox tunggal yang terikat pada medan model. Nilai dipadankan dengan pasangan nilai yang boleh dikonfigurasi.

`HxWithCheckCheckbox` menambah pengesahan (lihat [WithCheck](/components/with-check)).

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Nilai ke-1 = ditanda, ke-2 = tidak ditanda. Elemen ke-3 pilihan `(modelValue) => boolean` hanya dipanggil apabila nilai model tidak sama dengan mana-mana dua nilai pertama |
| `text` | `ReactNode` | — | Teks label yang dipaparkan di sebelah checkbox |
| `enterToSwitchValue` | `boolean` | `false` | Kekunci Enter menogol nilai |
| `spaceToSwitchValue` | `boolean` | `true` | Kekunci Space menogol nilai |

## Pemaparan dan Peristiwa

Kawalan memaparkan `<span role="checkbox">` ARIA, bukan `<input>` natif; menogol memanggil `ERO.setValue` dan render semula. Oleh itu tiada peristiwa `change` natif dicetuskan — bertindak balas melalui `$model` / `$field` atau `onClick` pada akar.

`$disabled` menyekat klik dan papan kekunci serta mengalihkan kawalan daripada urutan tab. `$visible` tersedia melalui `HxEditSingleFieldProps`.

Semua peristiwa `<div>` standard diteruskan — biasa digunakan: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Konfigurasi Global

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Pasangan Nilai Tersuai

## Dengan Pengesahan

Pengesahan dijalankan pada perubahan. Nyah tanda kotak.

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
