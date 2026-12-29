# Separator

## Penggunaan Dasar

Garis pemisah visual. Merender `<div>`.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientasi. `'dir-x'` = horizontal, `'dir-y'` = vertikal |
| `color` | `HxColor` | — | Warna garis |
| `size` | token ukuran | — | Panjang garis (horizontal) atau tinggi (vertikal). Ketebalan tetap 1px |
| `marginX` | token ukuran | `none` | Margin horizontal |
| `marginY` | token ukuran | `none` | Margin vertikal |
| `$model` | `HxObject<T>` | — | Model reaktif |

## Event DOM Native

Semua event `<div>` standar diteruskan. Sebagai pemisah visual, listener event DOM jarang dibutuhkan dalam praktik.

## Konfigurasi Global

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Pemisah Vertikal

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
