# Grid

## Utilizzo base

Contenitore CSS Grid. Renderizza `<div>`. I figli impostano il posizionamento nella cella con `gCols` (estensione), `gCol` (inizio), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; funzionano anche gli attributi equivalenti `data-hx-grid-cell-*`.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Numero di colonne della griglia |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Allineamento sull'asse inline di un elemento all'interno della propria cella |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribuzione sull'asse inline delle tracce della griglia |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Allineamento sull'asse block di un elemento all'interno della propria riga |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribuzione sull'asse block delle righe |
| `border` | `boolean` | `false` | Mostra il bordo |
| `borderRadius` | `HxBorderRadius` | — | Raggio del bordo |
| `gapX` | `HxGap` | `'md'` | Spazio orizzontale |
| `gapY` | `HxGap` | — | Spazio verticale |
| `paddingX` / `paddingY` | `HxPadding` | — | Padding orizzontale / verticale |
| `paddingT` | `HxPadding` | — | Padding superiore |
| `paddingB` | `HxPadding` | — | Padding inferiore |
| `$model` | `HxObject<T>` | — | Modello reattivo (auto-propagato ai figli) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |

## Eventi DOM nativi

Tutti gli eventi standard di `<div>` vengono inoltrati. Essendo un contenitore di layout, i listener di eventi DOM raramente sono necessari nella pratica.

## Configurazione globale

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Colonne centrate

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
