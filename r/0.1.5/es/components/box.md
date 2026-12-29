# Box

## Uso básico

El contenedor de maquetación más simple: un `<div>` con borde, relleno y radio de borde configurables.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo (se propaga automáticamente a los hijos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `border` | `boolean` | `false` | Mostrar un borde |
| `borderRadius` | `HxBorderRadius` | — | Token de tamaño del radio de borde |
| `paddingX` | `HxPadding` | — | Relleno horizontal |
| `paddingY` | `HxPadding` | — | Relleno vertical |
| `paddingT` | `HxPadding` | — | Relleno superior |
| `paddingB` | `HxPadding` | — | Relleno inferior |

Box declara sus propios valores predeterminados de relleno superior/inferior, por lo que `paddingY` queda eclipsado por ellos; en su lugar, usa `paddingT` y `paddingB` juntos.

También se aceptan todas las `HxCommonProps`: restricciones de ancho/alto, márgenes, props de celda flex/grid, `color` y el paso directo de `data-hx-*`.

## Eventos DOM nativos

Todos los eventos estándar de `<div>` se reenvían: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

En la práctica, los contenedores de maquetación rara vez necesitan escuchas de eventos DOM.

## Configuración global

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```


## Maquetación de tarjeta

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
