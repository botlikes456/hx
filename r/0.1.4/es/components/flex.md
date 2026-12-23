# Flex

## Uso básico

Contenedor Flexbox con controles de dirección, alineación, separación y relleno. Renderiza `<div>`.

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Dirección flex (fila / columna) |
| `wrap` | `boolean` | `true` | Activa `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Alineación del eje principal |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Alineación del eje transversal |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Alineación del eje transversal en varias líneas |
| `border` | `boolean` | `false` | Mostrar borde |
| `borderRadius` | `HxBorderRadius` | — | Radio de borde |
| `gapX` | `HxGap` | — | Separación horizontal (`column-gap`) |
| `gapY` | `HxGap` | — | Separación vertical (`row-gap`) |
| `paddingX` | `HxPadding` | — | Relleno horizontal |
| `paddingY` | `HxPadding` | — | Relleno vertical |
| `paddingT` | `HxPadding` | — | Relleno superior |
| `paddingB` | `HxPadding` | — | Relleno inferior |

| `$model` | `HxObject<T>` | — | Modelo reactivo (se propaga automáticamente a los hijos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |

También se aceptan todas las `HxCommonProps`: restricciones de ancho/alto, márgenes, bordes, props de celda flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` y el paso directo de `data-hx-*`.

## Eventos DOM nativos

Todos los eventos estándar de `<div>` se reenvían. Como contenedor de maquetación, en la práctica rara vez se necesitan escuchas de eventos DOM.

## Configuración global

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```


## Pila vertical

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
