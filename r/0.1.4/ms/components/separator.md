# Separator

## Penggunaan Asas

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientasi. `'dir-x'` = mendatar, `'dir-y'` = menegak |
| `color` | `HxColor` | — | Warna garisan |
| `size` | size token | — | Panjang garisan (mendatar) atau tinggi (menegak). Ketebalan ditetapkan pada 1px |
| `marginX` | size token | `none` | Margin mendatar |
| `marginY` | size token | `none` | Margin menegak |
| `$model` | `HxObject<T>` | — | Model reaktif |

## Peristiwa DOM Asli

Semua peristiwa `<div>` standard diteruskan. Sebagai pemisah visual, pendengar peristiwa DOM jarang diperlukan dalam praktiknya.

## Konfigurasi Global

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Pemisah Menegak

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
