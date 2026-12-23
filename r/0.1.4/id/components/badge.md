# Badge

## Penggunaan Dasar

Tag/pil kecil untuk indikasi status. Merender `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Konten badge |
| `color` | `HxColor` | `'primary'` | Warna teks dan latar belakang |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Gaya visual |
| `size` | `'sm' \| 'std'` | `'sm'` | Varian ukuran |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Radius sudut. `'round'` = pil sepenuhnya membulat |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding horizontal |
| `valueUseI18N` | `boolean` | `false` | Terapkan i18n pada nilai yang dibaca dari `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model untuk teks reaktif |

Ditambah semua prop `HxLabel` kecuali `opaque`, `borderRadius`. `variant="solid"` (default) merender label yang mendasarinya secara opaque, sehingga warnanya mengisi badge; `outline` dan `dashed` tidak.

## Event DOM Native

Semua event `<span>` standar diteruskan: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. Dalam praktik, Badge biasanya elemen khusus tampilan.

## Konfigurasi Global

Menetapkan default untuk setiap `HxBadge`. Default dibaca saat render, sehingga konfigurasi berlaku global dan segera; prop yang diteruskan ke badge selalu menang.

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
