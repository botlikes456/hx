# Superposiciones

Los nodos de superposición describen plantillas `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` y `HxToast`. No son visibles hasta que se muestran. Cada plantilla se registra con un id de cadena único; `validatePage` informa de ids duplicados.

## Plantillas y manejadores con nombre

- Los constructores directos toman un `id` explícito: `dialog({id: 'edit', ...}, children)`.
- Los atajos de manejador con nombre fijan el id al nombre del método: `dialog.edit(options, children?)` registra el id `'edit'`, `drawer.filters(...)` registra `'filters'` y `overlay.detail(...)` registra `'detail'`.
- Los manejadores base de alerta y toast funcionan de la misma manera: `alert.confirm(...)` y `toast.notice(...)` registran esos nombres de método.
- Los manejadores predefinidos de alerta y toast usan métodos anidados: `alert.question.deleteConfirm(...)` registra el id `'deleteConfirm'`, `toast.info.infoToast(...)` registra el id `'infoToast'`. Crear un alias del preajuste preserva el comportamiento: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Las llamadas directas a preajustes (por ejemplo `alert.question({...})` o `toast.success({...})`) siguen requiriendo un `id` único explícito para que varias instancias nunca colisionen.

Dispara plantillas desde manejadores de eventos, cuyo tercer argumento es el `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` renderiza la plantilla y pasa `model` a su contenido. El modelo se interpone en el contenido, por lo que los nodos de página dentro de una superposición pueden omitir `$model` y enlazar `$field` relativo al modelo mostrado.
- Oculta desde fuera con `context.overlay.hide(instanceHandle, callback?)` usando el manejador de instancia nativo pasado a la devolución de llamada de show.
- Para acciones de cierre renderizadas dentro del contenido de la superposición, importa `findClosestHxOverlayInstance` desde `@hxbl/components` y llama a `findClosestHxOverlayInstance(context)?.hide(...)`. Recorre la jerarquía de contextos hasta la instancia de superposición más cercana, por lo que solo funciona dentro del contenido de la superposición y devuelve `undefined` fuera de ella; no lo uses como reemplazo general del manejador de instancia nativo.

Los nodos de superposición aceptan grupos DOM y `$tooltip` donde su contenido renderizado los admite, y `$model` está disponible en el nodo de plantilla. No heredan los tokens de tamaño/espaciado de `HxCommonProps`.

## `overlay`

Constructor: `overlay({id, role, ...options}, children?)` o `overlay.<handle>({role, ...options}, children?)`. `id` y `role` son obligatorios en la fábrica base; el atajo de manejador suministra `id`.

Plantilla de superposición base con un rol explícito. Campos:

| Opción | Tipo | Descripción |
| --- | --- | --- |
| `id` | `string` | Id único de plantilla obligatorio en llamadas directas. |
| `role` | `HxOverlayRole` | Rol obligatorio: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Token de ancho de la superposición. |
| `maxHeight` | `HxSize` | Token de altura máxima de la superposición. |
| `autoGrabFocus` | `boolean` | Tomar el foco al abrir. |
| `zIndex` | `number` | Orden de apilamiento del portal. |
| `hideOnClickBackdrop` | `boolean` | Cerrar al hacer clic en el fondo. |
| `hideOnEscape` | `boolean` | Cerrar con Escape. |
| `tabTrap` | `boolean` | Capturar el foco del teclado dentro de la superposición. |

Los hijos aceptan contenido de página y reciben el modelo mostrado. Los grupos DOM y `$tooltip` se aplican al contenedor de contenido de la superposición.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Constructor: `dialog({id, ...options}, children?)` o `dialog.<handle>({...options}, children?)`. `id` es obligatorio en llamadas directas.

Plantilla de diálogo modal con rol `"dialog"`. Renderiza `HxDialog` y acepta `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` y `tabTrap`. Los hijos reciben el modelo mostrado; los grupos DOM y `$tooltip` se aplican al contenedor de contenido del diálogo.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Constructor: `drawer({id, position?, ...options}, children?)` o `drawer.<handle>({position?, ...options}, children?)`. `id` es obligatorio en llamadas directas.

Plantilla de drawer de borde renderizada con `HxDrawer`. Acepta los mismos campos de visualización que `dialog` más `position`:

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Borde del drawer. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Constructores: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preajuste `alert.<preset>({id, message, ...options})` y manejador predefinido `alert.<preset>.<handle>({message, ...options})`.

Plantilla de superposición de alerta: `HxAlert` base o las variantes predefinidas `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` y `HxQuestionAlert`. Los preajustes son `info`, `success`, `warn`, `error` y `question`. Las llamadas directas requieren `id`; los métodos de manejador base y predefinidos con nombre usan el nombre del método como id.

| Opción | Tipo | Descripción |
| --- | --- | --- |
| `id` | `string` | Id único obligatorio en llamadas directas. |
| `kind` | `HxCalloutKind \| contenido de página` | Tipo predefinido o icono personalizado; obligatorio en la fábrica base. |
| `message` | contenido de página | Mensaje principal obligatorio. |
| `leadingFooter`, `tailingFooter` | contenido de página | Botones de pie personalizados; solo en la fábrica base. |
| `confirm` | función | Devolución de llamada OK en los preajustes `info`, `success`, `warn` y `error`. |
| `yes` | función | Devolución de llamada de confirmación obligatoria en `alert.question`. |
| `no` | función | Devolución de llamada de cancelación opcional en `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | campos de visualización de superposición | Opciones de tamaño, foco y apilamiento. |

El descarte de la alerta usa la semántica del componente: la alerta no se cierra al hacer clic en el fondo ni con Escape. Las variantes predefinidas sustituyen los pies hechos a mano. Usa `alert.question` para confirmaciones.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Constructores: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preajuste `toast.<preset>({id, message, ...options})` y manejador predefinido `toast.<preset>.<handle>({message, ...options})`.

Plantilla de notificación toast: `HxToast` base o las variantes predefinidas `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` y `HxErrorToast`. Los preajustes son `info`, `success`, `question`, `warn` y `error`. Las llamadas directas requieren `id`; los métodos de manejador usan el nombre del método como id.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `id` | `string` | obligatorio en llamadas directas | Id único. |
| `type` | `HxCalloutKind \| contenido de página` | — | Tipo predefinido o icono personalizado en la fábrica base. |
| `message` | contenido de página | — | Mensaje obligatorio. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Esquina del toast. |
| `dismissDelay` | `boolean \| number` | — | Alternancia o retraso de descarte automático. |
| `onDismissed` | función | — | Devolución de llamada de descarte. |
| `leadingFooter`, `tailingFooter` | contenido de página | — | Pies personalizados; solo en la fábrica base. |
| `zIndex` | `number` | — | Orden de apilamiento del portal. |

Los toasts predefinidos renderizan un botón Dismiss. `info`, `success`, `question` y `warn` se descartan automáticamente por defecto; `error` permanece abierto. Toast no admite las props comunes de maquetación.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast no tiene campos `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Consulta [Overlay](/components/overlay), [Alert](/components/alert) y [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
