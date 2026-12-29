# Box

## Penggunaan Dasar

Kontainer tata letak paling sederhana — sebuah `<div>` dengan border, padding, dan radius sudut yang dapat dikonfigurasi.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif (otomatis dipropagasikan ke anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `border` | `boolean` | `false` | Tampilkan border |
| `borderRadius` | `HxBorderRadius` | — | Token ukuran radius border |
| `paddingX` | `HxPadding` | — | Padding horizontal |
| `paddingY` | `HxPadding` | — | Padding vertikal |
| `paddingT` | `HxPadding` | — | Padding atas |
| `paddingB` | `HxPadding` | — | Padding bawah |

Box mendeklarasikan default padding atas/bawahnya sendiri, sehingga `paddingY` dibayangi olehnya — gunakan `paddingT` dan `paddingB` bersamaan.

Semua `HxCommonProps` juga diterima: batasan lebar/tinggi, margin, prop sel flex/grid, `color`, dan penerusan `data-hx-*`.

## Event DOM Native

Semua event `<div>` standar diteruskan: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

Dalam praktik, kontainer tata letak jarang membutuhkan listener event DOM.

## Konfigurasi Global

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Tata Letak Kartu

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
