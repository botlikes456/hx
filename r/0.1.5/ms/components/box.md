# Box

## Penggunaan Asas

Bekas susun atur paling ringkas — `<div>` dengan sempadan, padding dan jejari sempadan yang boleh dikonfigurasi.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif (disebar secara automatik kepada anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `border` | `boolean` | `false` | Tunjukkan sempadan |
| `borderRadius` | `HxBorderRadius` | — | Token saiz jejari sempadan |
| `paddingX` | `HxPadding` | — | Padding mendatar |
| `paddingY` | `HxPadding` | — | Padding menegak |
| `paddingT` | `HxPadding` | — | Padding atas |
| `paddingB` | `HxPadding` | — | Padding bawah |

Box mengisytiharkan nilai lalai padding atas/bawahnya sendiri, jadi `paddingY` dilindungi olehnya — gunakan `paddingT` dan `paddingB` bersama-sama sebaliknya.

Semua `HxCommonProps` juga diterima: kekangan lebar/tinggi, margin, prop sel flex/grid, `color`, dan saluran-terus `data-hx-*`.

## Peristiwa DOM Asli

Semua peristiwa `<div>` standard diteruskan: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

Dalam praktiknya, bekas susun atur jarang memerlukan pendengar peristiwa DOM.

## Konfigurasi Global

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Susun Atur Kad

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
