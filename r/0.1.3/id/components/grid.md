# Grid

## Penggunaan Dasar

Kontainer CSS Grid. Merender `<div>`. Anak menetapkan penempatan selnya dengan `gCols` (span), `gCol` (start), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; atribut `data-hx-grid-cell-*` yang setara juga berfungsi.

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Jumlah kolom grid |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Perataan sumbu inline item di dalam selnya sendiri |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribusi sumbu inline dari track grid |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Perataan sumbu blok item di dalam barisnya |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribusi sumbu blok dari baris |
| `border` | `boolean` | `false` | Tampilkan border |
| `borderRadius` | `HxBorderRadius` | — | Radius border |
| `gapX` | `HxGap` | `'md'` | Jarak horizontal |
| `gapY` | `HxGap` | — | Jarak vertikal |
| `paddingX` / `paddingY` | `HxPadding` | — | Padding horizontal / vertikal |
| `paddingT` | `HxPadding` | — | Padding atas |
| `paddingB` | `HxPadding` | — | Padding bawah |
| `$model` | `HxObject<T>` | — | Model reaktif (otomatis dipropagasikan ke anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |

## Event DOM Native

Semua event `<div>` standar diteruskan. Sebagai kontainer tata letak, listener event DOM jarang dibutuhkan dalam praktik.

## Konfigurasi Global

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Kolom Terpusat

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```
