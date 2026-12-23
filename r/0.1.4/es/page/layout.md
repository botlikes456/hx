# Maquetación

Los nodos de maquetación reflejan los componentes de maquetación de HX. Aceptan las props compartidas de tamaño, espaciado, borde y ubicación de celda descritas en [Concepts](/page/concepts), más las opciones específicas de contenedor de abajo. Los contenedores flex, grid, box, panel y basic propagan su modelo (resuelto primero a través de su propio `$field` cuando está establecido) a sus hijos.

## Raíces de página

Una raíz de página es un nodo `$hx-flex` o `$hx-grid` más externo. Constrúyela con el espacio de nombres `page` para que la raíz obtenga el marcador `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Constructores: `flex`, `flex.horizontal`, `flex.vertical`. Llama a `flex(options?, children?)` o `flex(children)`.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Establecido por `flex.horizontal` (`dir-x`) y `flex.vertical` (`dir-y`); nunca lo escribas a mano. |
| `wrap` | `boolean` | `true` | Permitir que los hijos salten a varias líneas. |
| `justifyContent` | valor justify de flex | `'normal'` | Distribución del eje principal (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | valor align de flex | `'normal'` | Alineación del eje transversal (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | valor align-content de flex | `'normal'` | Distribución del eje transversal de las líneas envueltas (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Tokens de separación horizontal/vertical (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

El constructor `flex` simple deja `direction` a `HxFlex`. Las opciones de maquetación también aparecen como atributos `data-hx-*` en el elemento renderizado. Los hijos pueden usar `flexGrow` y `flexAlignSelf` para la ubicación por celda.

## `grid`

Constructores: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Llama a `grid(options?, children?)` o `grid(children)`.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Escrito por `grid.c12`/`c15`/`c16`; el constructor simple lo deja a `HxGrid`. |
| `justifyItems` | valor justify-items de grid | `'normal'` | Alineación en el eje inline de los elementos (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | valor justify-content de grid | `'normal'` | Distribución de las columnas (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Alineación en el eje de bloque de los elementos. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Distribución de las filas. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Separación de columnas y filas. |

Los hijos se colocan con `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` y `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Constructor: `box(options?, children?)` o `box(children)`.

Un contenedor de agrupación `HxBox` con las props compartidas de tamaño, espaciado, borde y celda. Propaga su modelo resuelto a sus hijos directos, por lo que las entradas anidadas pueden omitir `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Constructor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Un panel plegable con una fila de encabezado y un cuerpo de cuadrícula. Los hijos se renderizan dentro del `HxGrid` del cuerpo y heredan el modelo del panel.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `title` | contenido de página | — | Título del panel; acepta un nodo de página anidado. |
| `collapsible` | `boolean` | `false` | Si el panel se puede contraer. |
| `defaultCollapsed` | `boolean` | `false` | Estado contraído inicial. |
| `restoreScroll` | `boolean` | `true` | Restaurar la posición de desplazamiento al alternar. |
| `headerJustifyContent` | valor justify de flex | `'space-between'` | Alineación del eje principal del encabezado. |
| `headerAlignItems`, `headerAlignContent` | valores align de flex | `'start'` | Alineación del eje transversal del encabezado. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Separaciones del encabezado. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Tokens de relleno del encabezado. |
| `$header` | objeto de grupos DOM | — | `$attrs`, `$style`, `$events` del div del encabezado. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Número de columnas de cuadrícula del cuerpo. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | valores de alineación de grid | `'normal'` | Alineación de la cuadrícula del cuerpo. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Separaciones del cuerpo. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Tokens de relleno del cuerpo. |
| `$body` | objeto de grupos DOM | — | `$attrs`, `$style`, `$events` de la cuadrícula del cuerpo. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Constructor: `separator(options?)`. Un nodo hoja sin hijos.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Divisor horizontal o vertical. |
| `color` | `HxColor` | — | Token de color del divisor. |
| `size` | `HxSize` | — | Longitud de la línea (horizontal) o altura vertical. |

El espaciado usa `marginX` / `marginY`.

## `basic`

Constructor: `basic(tag, options?, children?)`.

Renderiza un elemento básico semántico de HX. `tag` es uno de `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` o `fragment`.

Los elementos básicos no admiten los tokens de tamaño/espaciado de HxCommonProps, `$visible` ni `$disabled`; aceptan solo `$model` y los grupos `$attrs` / `$style` / `$events`. Los manejadores de `$events` siguen usando la firma `(event, model, context)`. La etiqueta `fragment` renderiza `HxFragment` y requiere un modelo (propio o heredado).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Constructor: `icon(name, options?)`. `name` es uno de los 62 preajustes de icono integrados (`ICON_NAMES` exportado por `@hxbl/page`). Los iconos son contenido, y se usan mejor dentro de botones, etiquetas y callouts.

Los iconos aceptan solo `marginT`/`marginR`/`marginB`/`marginL`, `$style` y `$attrs` de `data-hx-*` (un objeto o un array de nombres `data-hx-*`). No admiten otras props comunes, tooltips ni manejadores de eventos. Consulta la página [Icons](/components/icons) para la lista completa de preajustes.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
