# Acciones y estructura

Esta página documenta los controles de acción y los nodos estructurales que organizan los datos: botones, menús desplegables, barras de botones, pestañas, tablas y paginación.

## `button`

Constructor: `button(text, options?)`. `text` es obligatorio y puede ser una cadena, un nodo de página o un nodo React.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Esquema de color. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Estilo visual. |
| `uppercase` | `boolean` | `true` | Transformación de texto a mayúsculas. Se ignora cuando se especifica `$field` a menos que se establezca `valueUseI18N`. |
| `valueUseI18N` | `boolean` | `false` | Traducir el texto enlazado al modelo cuando se establece `$field`. |
| `$model`, `$field` | enlace de modelo | — | Cuando se establece `$field`, el texto del botón se lee del campo del modelo y se ignora `text`. |

Los botones admiten `$visible`, `$disabled`, `$change`, las props comunes de tamaño/espaciado/borde/celda, los grupos DOM y `$tooltip`. Los clics van en `$events.onClick`; el manejador recibe `(event, model, context)` y está protegido por la protección de eventos repetidos (AEMT) del componente.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Consulta [Button](/components/button).

## `actions`

Constructor: `actions({tailing, leading?, ...options})`. `tailing` es obligatorio.

Un menú de acciones desplegable con un activador configurable y botones de acción agrupados en un popup.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `tailing` | contenido de página / grupos de acciones | obligatorio | Acciones del popup: botón(es), un grupo o grupos anidados; los arrays anidados forman grupos separados por divisores. |
| `leading` | contenido de página / grupos de acciones | activador de menú solo de icono | Contenido del activador: cadena, nodo de página/nodo React (`HxLabel`/`HxButton`) o grupo(s) de acciones. |
| `color` | `HxColor` | `'primary'` | Esquema de color del activador. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Variante del activador; `link` no se admite. |
| `popupPosition` | `'top' \| 'bottom'` | — | Colocación del popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Alineación del popup en relación con el activador. |
| `zIndex`, `gapToEdge` | `number` | — | Capa del popup y separación al borde del viewport. |
| `justifyContent`, `alignItems`, `alignContent` | valores de alineación de flex | — | Alineación del contenedor flex de acciones. |
| `gapX`, `gapY` | `HxGap` | — | Separaciones del contenedor flex de acciones. |

`actions` admite `$visible`, `$change`, `$disabled`, propagación de `$model`, las props comunes de tamaño/espaciado/borde/celda, grupos DOM y `$tooltip`. No tiene `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

Consulta [Actions](/components/actions).

## `buttonBar`

Constructores: `buttonBar(options?)` y `buttonBar.compact(options?)`.

Una barra de botones flexible con grupos iniciales y finales y alineación automática. `leading` y `tailing` aceptan contenido de página o arrays de contenido de página.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `leading`, `tailing` | contenido de página o array | — | Grupos de botones inicial y final. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Dirección de maquetación de la barra. |
| `wrap` | `boolean` | `true` | Envolver los grupos de botones en varias líneas. |
| `alignItems`, `alignContent` | valores de alineación de flex | — | Alineación del eje transversal del contenido de la barra. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Separaciones entre botones. |
| `compact` | `boolean` | — | Escrito por `buttonBar.compact`; renderiza `HxCompactButtonBar` con relleno interno cero. |

La justificación es automática: `space-between` cuando existen ambos grupos, `start` solo para leading y `end` solo para tailing. La barra admite `$visible`, `$change`, props comunes de maquetación, grupos DOM y `$tooltip`; no tiene `$disabled` ni `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Consulta [ButtonBar](/components/button-bar).

## `tabs`

Constructor: `tabs({content, ...options})`. `content` es un array no vacío de descriptores de pestaña.

Cada descriptor de pestaña es `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` y `body` aceptan contenido de página, por lo que se pueden anidar nodos de página dentro de las pestañas. `$visible`/`$disabled` por pestaña aceptan las formas booleana, de función y de monitor. El nodo tabs propaga su modelo al contenido de las pestañas.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | obligatorio | Array no vacío de `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Contenedor usado para el cuerpo de la pestaña. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | tokens de relleno de pestaña | — | Relleno dentro del área de contenido de la pestaña. |
| `restoreScroll` | `boolean` | `true` | Restaurar la posición de desplazamiento al cambiar de pestaña. |

`tabs` también acepta las props comunes de borde, tamaño/espaciado y ubicación de celda, `$visible`, `$change`, `$model`, grupos DOM y `$tooltip`; no tiene `$disabled` ni `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

El `contentContainerType: 'grid'` predeterminado envuelve cada cuerpo de pestaña en una cuadrícula de 12 columnas, por lo que una cuadrícula de cuerpo de ancho completo necesita `gridColumnSpan: 12` (o establece `contentContainerType: 'block'`).

Consulta [Tabs](/components/tabs).

## `table`

Constructor: `table({headers, columns, $field, ...options})`. `headers`, `columns` y `$field` son obligatorios; `$model` se puede heredar.

El valor del modelo en `$field` es el array de filas. Los nodos de página en el contenido de las celdas reciben cada fila como su `$model`, por lo que las celdas enlazan campos de fila con `$field` relativo a la fila. Los encabezados, celdas, opciones y claves i18n aceptan contenido de página.

- `headers` — array de celdas de encabezado; `title` acepta contenido de página, más las opciones de encabezado de HxTable (`width`, ...).
- `columns` — array de entradas de columna `{content}` o una función `(tableModel, rows, row, rowIndex) => entradas de columna`. Las columnas pueden ser celdas normales, celdas anidadas o celdas de grupo de línea completa.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `headers` | celdas de encabezado | obligatorio | Definiciones de fila de encabezado. |
| `columns` | entradas de columna o función | obligatorio | Renderizadores de celdas; el contenido de página recibe cada fila como `$model`. |
| `$field` | string | obligatorio | Ruta del modelo del array de filas. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Visibilidad de líneas de cuadrícula. |
| `stripeRow` | `boolean` | `true` | Fondo de fila alterno. |
| `scrollHeight` | `number` | — | Altura del contenedor de desplazamiento. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Fijar columnas iniciales/finales. |
| `rowIndex` | `boolean` | `false` | Mostrar una columna de índice de fila. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Dimensionamiento de la columna de índice de fila. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | opciones de fila anidada | `32`, `false`, `true` | Maquetación y comportamiento hover de filas anidadas. |
| `pagination` | configuración de paginación de tabla | — | Configuración anidada de `HxPagination` con claves de contenido de página y su propio `$field`/`$model`. |
| `buttons` | configuración de botones de tabla | — | Botones del pie (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Mantener la cola de eliminación entre páginas. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Diseño de los botones del pie. |
| `sortColumns` | entradas de columna de ordenación | — | Habilita la ordenación; las entradas tienen `key`, `text` de contenido de página y `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | entradas de columna de filtro | — | Habilita el filtrado; las entradas tienen `key`, `text` de contenido de página, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) y `options` de página. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Modo de disparo de la búsqueda fuzzy. |
| `onCriteriaChanged` | función | — | Obtención del lado del servidor cuando cambian los criterios de ordenación/filtro/fuzzy/paginación. |
| `renderPrepare` | función | — | Preparación de filas del lado del cliente para ordenación, filtrado, búsqueda fuzzy y paginación. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Modos de renderizado de formulario / omisión de encabezado. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Ajustes de capa de popup para los paneles de ordenación/filtro. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | contenido de página | valores i18n predeterminados | Todas las claves de texto de la tabla aceptan contenido de página; los valores predeterminados son claves `~HxCommon.Table*` / `~HxCommon.*Button`. |
| `$check` fields | campos with-check | — | Contenedor de validación; se compone mediante `HxWithCheckWithSupplyOn` porque no existe un contenedor de tabla predefinido. |
| `$label` fields | campos with-label | — | Fila de etiqueta. |

El renderizado del lado del cliente combina `renderPrepare` con el objeto `pagination` anidado; el renderizado del lado del servidor intercambia filas mediante `onCriteriaChanged`. La tabla no tiene `$disabled`. Consulta [Table](/components/table) para las formas completas de criterios y el contrato de preparación.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Constructor: `pagination({$model?, $field?, ...options})`. `$model` es obligatorio a menos que se herede; `$field` es opcional.

El modelo (o el subobjeto en `$field`) contiene los campos `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` y `totalItems`.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Valores ofrecidos en el select de tamaño de página. |
| `showPageSize` | `boolean` | `false` | Mostrar el selector de tamaño de página. |
| `read` / `write` | función | — | Personalizar el almacenamiento de paginación. |
| `onPageNumberChange` | devolución de llamada asíncrona | — | Devolución de llamada de cambio de número de página; puede rechazar para revertir. |
| `onPageSizeChange` | devolución de llamada asíncrona | — | Devolución de llamada de cambio de tamaño de página; puede rechazar para revertir. |
| `onPageChanged` | devolución de llamada asíncrona | — | Devolución de llamada combinada de cambio de página. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Posición del indicador de carga. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | contenido de página | valores i18n predeterminados | Claves de texto de totales/página. |
| `alignContent` | valor align-content de flex | — | Maquetación del contenido de paginación. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Separaciones entre controles de paginación. |

El nodo de paginación admite `$visible`, `$change`, `$model`/`$field`, props comunes de flex/maquetación, grupos DOM y `$tooltip`. No admite `$disabled`. Consulta [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
