# Badge

## Penggunaan Asas

Tag/pil kecil untuk petunjuk status. Render `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Kandungan lencana |
| `color` | `HxColor` | `'primary'` | Warna teks dan latar belakang |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Gaya visual |
| `size` | `'sm' \| 'std'` | `'sm'` | Varian saiz |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Jejari sudut. `'round'` = pil bulat sepenuhnya |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding mendatar |
| `valueUseI18N` | `boolean` | `false` | Gunakan i18n pada nilai yang dibaca daripada `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model untuk teks reaktif |

Tambah semua prop `HxLabel` kecuali `opaque`, `borderRadius`. `variant="solid"` (lalai) merender label asas sebagai legap, jadi warna memenuhi lencana; `outline` dan `dashed` tidak.

## Peristiwa DOM Asli

Semua peristiwa `<span>` standard diteruskan: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. Dalam praktiknya, Badge biasanya elemen paparan sahaja.

## Konfigurasi Global

Menetapkan lalai bagi setiap `HxBadge`. Lalai dibaca pada masa render, jadi konfigurasi terpakai secara global dan serta-merta; prop yang dihantar kepada lencana sentiasa menang.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Varian Status

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
