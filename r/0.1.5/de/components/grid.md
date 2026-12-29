# Grid

## Grundlegende Verwendung

CSS-Grid-Container. Rendert `<div>`. Kinder setzen ihre Zellplatzierung mit `gCols` (Spanne), `gCol` (Start), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; die entsprechenden `data-hx-grid-cell-*`-Attribute funktionieren ebenfalls.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Grid-Spaltenanzahl |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Inline-Achsenausrichtung eines Elements in seiner eigenen Zelle |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Inline-Achsenverteilung der Grid-Spuren |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Block-Achsenausrichtung eines Elements in seiner Zeile |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Block-Achsenverteilung der Zeilen |
| `border` | `boolean` | `false` | Rahmen anzeigen |
| `borderRadius` | `HxBorderRadius` | — | Eckenradius des Rahmens |
| `gapX` | `HxGap` | `'md'` | Horizontaler Abstand |
| `gapY` | `HxGap` | — | Vertikaler Abstand |
| `paddingX` / `paddingY` | `HxPadding` | — | Horizontales / vertikales Padding |
| `paddingT` | `HxPadding` | — | Padding oben |
| `paddingB` | `HxPadding` | — | Padding unten |
| `$model` | `HxObject<T>` | — | Reaktives Modell (automatisch an Kinder weitergegeben) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad |

## Native DOM-Events

Alle Standard-`<div>`-Events werden durchgereicht. Als Layout-Container brauchen sie in der Praxis selten DOM-Event-Listener.

## Globale Konfiguration

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Zentrierte Spalten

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
