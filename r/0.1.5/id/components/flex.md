# Flex

## Penggunaan Dasar

Kontainer Flexbox dengan kontrol arah, perataan, jarak, dan padding. Merender `<div>`.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Arah flex (baris / kolom) |
| `wrap` | `boolean` | `true` | Aktifkan `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Perataan sumbu utama |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Perataan sumbu silang |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Perataan sumbu silang multibaris |
| `border` | `boolean` | `false` | Tampilkan border |
| `borderRadius` | `HxBorderRadius` | — | Radius border |
| `gapX` | `HxGap` | — | Jarak horizontal (`column-gap`) |
| `gapY` | `HxGap` | — | Jarak vertikal (`row-gap`) |
| `paddingX` | `HxPadding` | — | Padding horizontal |
| `paddingY` | `HxPadding` | — | Padding vertikal |
| `paddingT` | `HxPadding` | — | Padding atas |
| `paddingB` | `HxPadding` | — | Padding bawah |

| `$model` | `HxObject<T>` | — | Model reaktif (otomatis dipropagasikan ke anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |

Semua `HxCommonProps` juga diterima: batasan lebar/tinggi, margin, border, prop sel flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color`, dan penerusan `data-hx-*`.

## Event DOM Native

Semua event `<div>` standar diteruskan. Sebagai kontainer tata letak, listener event DOM jarang dibutuhkan dalam praktik.

## Konfigurasi Global

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Tumpukan Vertikal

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
