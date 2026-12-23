# Pagination

## Uso básico

Control de navegación de páginas con selector de tamaño de página opcional.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Obligatorio.** Modelo reactivo; una copia normalizada interna controla el renderizado y los cambios se escriben de vuelta en él (o mediante `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo para `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Opciones de tamaño de página disponibles. El `pageSize` actual se fusiona y la lista se ordena |
| `showPageSize` | `boolean` | `false` | Solo importa con un único tamaño: renderiza el tamaño como texto de solo lectura. Con más de un tamaño, el selector siempre se renderiza |
| `gapX` | `HxGap` | `'xs'` | Separación horizontal entre los controles |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Mapea una forma de modelo no estándar a los datos de paginación |
| `write` | `($model, data, context) => void` | — | Escritura personalizada (reemplaza la escritura predeterminada del modelo) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Texto o clave i18n después del número de página, p. ej. el `/` en `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Texto o clave i18n después del número de tamaño de página, p. ej. `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Texto o clave i18n antes del recuento total de elementos, p. ej. `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Texto o clave i18n después del recuento total de elementos, p. ej. `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Texto o clave i18n entre el recuento total y el tamaño de página, p. ej. `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Muestra un indicador giratorio sobre el control mientras una devolución de llamada de cambio está en curso (posición `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Devolución de llamada asíncrona al cambiar de página; el cambio se revierte si se rechaza |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Devolución de llamada asíncrona al cambiar el tamaño de página; el cambio se revierte si se rechaza |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Se dispara una vez después de que se haya aplicado y escrito un cambio de número/tamaño de página; los errores se registran y nunca revierten el cambio |

## Notas de renderizado

El botón de página anterior está deshabilitado en la página 1; el botón de página siguiente no se renderiza en la última página. Los elementos totales se renderizan con el formato de separador de miles `nf0`.

## Devoluciones de llamada de cambio

`onPageNumberChange` / `onPageSizeChange` reciben una **instantánea simple** de los datos de paginación internos como `data`. Mutar `totalPages` / `totalItems` en la instantánea dentro de la devolución de llamada es la forma admitida de reflejar los resultados del servidor: los campos modificados se escriben automáticamente en `$model` y el control se repinta. Una devolución de llamada de tamaño de página también puede restablecer `pageNumber` (p. ej., volver a la página 1 después de cambiar el tamaño); mutar el propio campo que desencadenó el cambio no tiene efecto. Cuando la promesa devuelta se rechaza, el campo desencadenante se revierte a su valor anterior tanto en el modelo interno como en `$model`.

Mientras una devolución de llamada está en curso, el control bloquea más interacciones con una superposición de tamaño completo (incluidos los clics del ratón). La prop `loading` solo controla si el indicador giratorio es visible durante esa ventana: el bloqueo de interacción se aplica en todos los modos. La entrada de teclado en un popup ya abierto no está cubierta por la superposición.

`onPageChanged` se dispara después de que `onPageNumberChange` / `onPageSizeChange` se haya resuelto y la instantánea (posiblemente mutada) se haya escrito en `$model`, una vez por interacción exitosa. A diferencia de las otras dos devoluciones de llamada, su rechazo no revierte nada: el cambio permanece aplicado y el error se registra en la consola. Úsalo para trabajo de seguimiento que no deba vetar el cambio, como actualizar el cuerpo de una tabla vinculada al mismo modelo de paginación (`HxTable` conecta su actualización del cuerpo a través de esta devolución de llamada).

## Renderizado condicional

- Los botones anterior/siguiente y el desplegable de número de página se renderizan solo cuando `totalPages > 1`.
- El selector de tamaño de página se renderiza cuando la lista fusionada de tamaños tiene más de una entrada. Con exactamente una entrada, `showPageSize` muestra texto de tamaño de solo lectura en su lugar.
- La etiqueta de coma total se renderiza solo cuando existe un elemento de tamaño de página.

## Modelo interno (`HxPaginationData`)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `pageSize` | `number` | Elementos por página |
| `pageNumber` | `number` | Página actual (base 1) |
| `totalPages` | `number` | Número total de páginas |
| `totalItems` | `number` | Número total de elementos |

> **No adjuntes escuchas `ERO.on` a los campos de datos de paginación.** El componente sincroniza su estado de página interno y el modelo en varios pasos en cada cambio, por lo que las escuchas de campo recibirían varios eventos por interacción y observarían valores intermedios. En su lugar, reacciona a los cambios de paginación mediante `onPageNumberChange` / `onPageSizeChange`: se disparan una vez por interacción, después de que se haya escrito el modelo, y su rechazo desencadena una reversión al valor anterior.

## Utilidad

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Configuración global

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```


## Selector de tamaño de página

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
