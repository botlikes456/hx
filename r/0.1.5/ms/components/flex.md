# Flex

## Penggunaan Asas

Bekas Flexbox dengan kawalan arah, penjajaran, jarak dan padding. Merender `<div>`.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Arah flex (baris / lajur) |
| `wrap` | `boolean` | `true` | Dayakan `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Penjajaran paksi utama |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Penjajaran paksi silang |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Penjajaran paksi silang berbilang baris |
| `border` | `boolean` | `false` | Tunjukkan sempadan |
| `borderRadius` | `HxBorderRadius` | — | Jejari sempadan |
| `gapX` | `HxGap` | — | Jarak mendatar (`column-gap`) |
| `gapY` | `HxGap` | — | Jarak menegak (`row-gap`) |
| `paddingX` | `HxPadding` | — | Padding mendatar |
| `paddingY` | `HxPadding` | — | Padding menegak |
| `paddingT` | `HxPadding` | — | Padding atas |
| `paddingB` | `HxPadding` | — | Padding bawah |

| `$model` | `HxObject<T>` | — | Model reaktif (disebar secara automatik kepada anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |

Semua `HxCommonProps` juga diterima: kekangan lebar/tinggi, margin, sempadan, prop sel flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color`, dan saluran-terus `data-hx-*`.

## Peristiwa DOM Asli

Semua peristiwa `<div>` standard diteruskan. Sebagai bekas susun atur, pendengar peristiwa DOM jarang diperlukan dalam praktiknya.

## Konfigurasi Global

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Susunan Menegak

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```
