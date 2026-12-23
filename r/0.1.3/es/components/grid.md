# Grid

## Uso básico

Contenedor de CSS Grid. Renderiza `<div>`. Los hijos establecen su ubicación en la cuadrícula con `gCols` (span), `gCol` (inicio), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; los atributos equivalentes `data-hx-grid-cell-*` también funcionan.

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Número de columnas de la cuadrícula |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Alineación en el eje inline de un elemento dentro de su propia celda |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribución en el eje inline de las pistas de la cuadrícula |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Alineación en el eje de bloque de un elemento dentro de su fila |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribución en el eje de bloque de las filas |
| `border` | `boolean` | `false` | Mostrar borde |
| `borderRadius` | `HxBorderRadius` | — | Radio de borde |
| `gapX` | `HxGap` | `'md'` | Separación horizontal |
| `gapY` | `HxGap` | — | Separación vertical |
| `paddingX` / `paddingY` | `HxPadding` | — | Relleno horizontal / vertical |
| `paddingT` | `HxPadding` | — | Relleno superior |
| `paddingB` | `HxPadding` | — | Relleno inferior |
| `$model` | `HxObject<T>` | — | Modelo reactivo (se propaga automáticamente a los hijos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |

## Eventos DOM nativos

Todos los eventos estándar de `<div>` se reenvían. Como contenedor de maquetación, en la práctica rara vez se necesitan escuchas de eventos DOM.

## Configuración global

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```


## Columnas centradas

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
