# Grid

## Basisgebruik

CSS Grid-container. Rendert `<div>`. Kinderen bepalen hun celplaatsing met `gCols` (span), `gCol` (start), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; de equivalente `data-hx-grid-cell-*`-attributen werken ook.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Aantal rasterkolommen |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Uitlijning op de inline-as van een item binnen zijn eigen cel |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Verdeling op de inline-as van de rastertracks |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Uitlijning op de blok-as van een item binnen zijn rij |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Verdeling op de blok-as van de rijen |
| `border` | `boolean` | `false` | Rand tonen |
| `borderRadius` | `HxBorderRadius` | — | Hoekradius |
| `gapX` | `HxGap` | `'md'` | Horizontale ruimte |
| `gapY` | `HxGap` | — | Verticale ruimte |
| `paddingX` / `paddingY` | `HxPadding` | — | Horizontale / verticale padding |
| `paddingT` | `HxPadding` | — | Bovenste padding |
| `paddingB` | `HxPadding` | — | Onderste padding |
| `$model` | `HxObject<T>` | — | Reactief model (automatisch doorgegeven aan kinderen) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |

## Native DOM-events

Alle standaard `<div>`-events worden doorgegeven. Als layoutcontainer zijn DOM-eventlisteners in de praktijk zelden nodig.

## Globale configuratie

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Gecentreerde kolommen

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
