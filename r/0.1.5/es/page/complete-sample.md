# Ejemplo completo

Esta página es un ejemplo completo y ejecutable de `@hxbl/page` que combina las características principales del DSL en una página: un modelo `ERO.reactive` enlazado en la raíz, contenedores de maquetación, entradas etiquetadas y validadas, pestañas, una tabla, acciones, una barra de botones, plantillas de superposición y notificaciones toast. Usa el botón **Source** bajo la demo para ver el código completo.

## Qué demuestra

- Un modelo de pedido reactivo enlazado en la raíz con `$model`; los nodos descendientes enlazan campos relativos a él.
- Composición de maquetación con `page.flex.vertical`, `flex.horizontal`, `grid.c12`, `panel`, `tabs`, `callout` y `badge`.
- Etiquetas nativas y validación mediante `$label`, `$labelTooltip`, `$check` y `alwaysKeepMessageDOM`.
- Entrada formateada con una etiqueta de prefijo incrustada (`input.number` y atributos `data-hx-label-input-*`).
- Estados reactivos `$readonly`, `$disabled` y `$visible` impulsados por el indicador `locked` del modelo.
- Una tabla de datos enlazada a un array de filas, con celdas de contenido de página, índice de fila y formato.
- Menú de acciones y barra de botones con mutaciones reactivas de estado.
- Plantillas de superposición registradas por manejadores con nombre (`dialog.previewOrder`, `alert.question.discardConfirm`, `toast.success.savedToast`) y disparadas mediante `context.overlay.show`.
- Contenido de página nativo dentro de las superposiciones, que recibe el modelo pasado al abrir la superposición.



#### Demo: complete

```tsx
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {ERO} from '@hxbl/data';
import {
	actions,
	alert,
	badge,
	basic,
	button,
	buttonBar,
	callout,
	datetime,
	dialog,
	flex,
	grid,
	icon,
	input,
	label,
	page,
	panel,
	renderPage,
	select,
	table,
	tabs,
	textarea,
	toast
} from '@hxbl/page';

const model = ERO.reactive({
	order: {
		number: 'SO-1001',
		customer: 'Ada Lovelace',
		email: 'ada@example.com',
		amount: 1250.5,
		priority: 'normal',
		dueDate: '2026-02-03',
		notes: 'Deliver before noon.',
		locked: false
	},
	items: [
		{sku: 'A-001', name: 'Analytical engine', quantity: 1, price: 1250.5},
		{sku: 'B-002', name: 'Punch cards', quantity: 12, price: 0}
	],
	lastAction: 'Draft'
});

const priorityOptions = () => [
	{value: 'normal', label: 'Normal'},
	{value: 'high', label: 'High'}
];

const toggleLock = () => {
	model.order.locked = !model.order.locked;
	model.lastAction = model.order.locked ? 'Locked' : 'Unlocked';
};

const resetOrder = () => {
	model.order.customer = '';
	model.order.email = '';
	model.order.amount = 0;
	model.order.priority = 'normal';
	model.order.dueDate = '';
	model.order.notes = '';
	model.order.locked = false;
	model.lastAction = 'Reset';
};

const openOverlay = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const submitOrder = (_event: unknown, boundModel: unknown, context: HxContext) => {
	if (boundModel != null) {
		const target = boundModel as {order?: {locked?: boolean}; lastAction?: string};
		if (target.order != null) {
			target.order.locked = true;
		}
		target.lastAction = 'Submitted';
	}
	findClosestHxOverlayInstance(context)?.hide(() => {
		context.overlay.show('savedToast', (boundModel ?? model) as never);
	});
};

export default () => renderPage(
	page.flex.vertical({
		gapY: 'md',
		paddingX: 'md',
		paddingY: 'md',
		$model: model,
		$attrs: {'data-testid': 'complete-sample-page'},
		$style: {maxWidth: '1180px', margin: '0 auto'}
	}, [
		flex.horizontal({gapX: 'sm', alignItems: 'center', justifyContent: 'space-between', wrap: true}, [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('file-text', {marginR: 4, $style: {color: 'var(--hx-color-primary)'}}),
				basic('h1', ['Order workspace'])
			]),
			flex.horizontal({gapX: 'xs', alignItems: 'center', wrap: true}, [
				badge({$field: 'order.number', color: 'info', variant: 'outline'}),
				badge('Locked', {
					color: 'warn',
					variant: 'outline',
					$visible: {
						on: 'order.locked',
						handle: (_event, m) => Boolean((m as {order?: {locked?: boolean}}).order?.locked),
						default: false
					}
				}),
				badge({$field: 'lastAction', color: 'success', variant: 'outline'})
			])
		]),
		callout.info({
			message: 'Edit the order, review the items and submit. Validation, reactive states, overlays and toasts use native HX page capabilities.',
			border: true,
			borderRadius: 'md'
		}),
		panel({
			title: label('Order details'),
			collapsible: true,
			bodyColumns: 12,
			bodyGapX: 'md',
			bodyGapY: 'md',
			bodyPaddingX: 'md',
			bodyPaddingT: 'md',
			bodyPaddingB: 'md'
		}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'details',
						header: 'Details',
						defaultActive: true,
						body: grid.c12({gridColumnSpan: 12, gapX: 'md', gapY: 'md'}, [
							input({
								$field: 'order.customer',
								gridColumnSpan: 6,
								$label: 'Customer',
								$labelTooltip: {content: 'Legal name used on the invoice', icon: 'required'},
								$readonly: {
									on: 'order.locked',
									handle: (_event, m) => Boolean((m as {order?: {locked?: boolean}}).order?.locked),
									default: false
								},
								$check: {
									handle: (_event, m) => {
										const customer = (m as {order?: {customer?: string}}).order?.customer ?? '';
										return customer.trim().length >= 3 ? (void 0) : 'At least 3 characters';
									}
								},
								alwaysKeepMessageDOM: true
							}),
							input({
								$field: 'order.email',
								gridColumnSpan: 6,
								$label: 'Email',
								$disabled: {
									on: 'order.locked',
									handle: (_event, m) => Boolean((m as {order?: {locked?: boolean}}).order?.locked),
									default: false
								},
								$check: {
									handle: (_event, m) => {
										const email = (m as {order?: {email?: string}}).order?.email ?? '';
										return email.includes('@') ? (void 0) : 'Enter a valid email';
									}
								},
								alwaysKeepMessageDOM: true
							}),
							input.number('@ngd8f2x', {
								$field: 'order.amount',
								gridColumnSpan: 6,
								$label: 'Amount',
								prefix: [
									label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
								],
								$readonly: {
									on: 'order.locked',
									handle: (_event, m) => Boolean((m as {order?: {locked?: boolean}}).order?.locked),
									default: false
								}
							}),
							select({
								$field: 'order.priority',
								gridColumnSpan: 6,
								$label: 'Priority',
								options: priorityOptions(),
								$disabled: {
									on: 'order.locked',
									handle: (_event, m) => Boolean((m as {order?: {locked?: boolean}}).order?.locked),
									default: false
								}
							}),
							datetime({
								$field: 'order.dueDate',
								gridColumnSpan: 6,
								$label: 'Due date',
								clearable: true
							}),
							textarea({
								$field: 'order.notes',
								gridColumnSpan: 6,
								rows: 3,
								$label: 'Notes',
								$readonly: {
									on: 'order.locked',
									handle: (_event, m) => Boolean((m as {order?: {locked?: boolean}}).order?.locked),
									default: false
								}
							})
						])
					},
					{
						mark: 'items',
						header: 'Items',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'items',
								gridColumnSpan: 12,
								rowIndex: true,
								stripeRow: true,
								columnGridLines: true,
								rowGridLines: true,
								headers: [
									{title: 'SKU', width: 120},
									{title: 'Item'},
									{title: 'Qty', width: 80},
									{title: 'Price', width: 120}
								],
								columns: [
									{content: label({$field: 'sku'})},
									{content: label({$field: 'name'})},
									{content: label({$field: 'quantity'})},
									{content: label({$field: 'price', format: 'nf2'})}
								]
							})
						])
					},
					{
						mark: 'preview',
						header: 'Preview',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md', gapY: 'sm'}, [
							label('Order summary', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
							label('Customer:', {gridColumnSpan: 3}),
							label({$field: 'order.customer', gridColumnSpan: 9}),
							label('Email:', {gridColumnSpan: 3}),
							label({$field: 'order.email', gridColumnSpan: 9}),
							label('Amount:', {gridColumnSpan: 3}),
							label({$field: 'order.amount', format: 'nf2', gridColumnSpan: 9}),
							label('Due date:', {gridColumnSpan: 3}),
							label({$field: 'order.dueDate', format: 'df', gridColumnSpan: 9})
						])
					}
				]
			})
		]),
		buttonBar({
			leading: actions({
				leading: 'More actions',
				color: 'primary',
				variant: 'outline',
				tailing: [
					button('Preview order', {$events: {onClick: openOverlay('previewOrder')}}),
					button('Toggle lock', {$events: {onClick: toggleLock}}),
					[button('Reset form', {color: 'danger', $events: {onClick: resetOrder}})]
				]
			}),
			tailing: [
				button('Discard changes', {
					color: 'danger',
					variant: 'outline',
					$events: {onClick: openOverlay('discardConfirm')}
				}),
				button('Review & submit', {
					color: 'primary',
					$events: {onClick: openOverlay('previewOrder')}
				})
			]
		}),
		dialog.previewOrder({
			width: 'md',
			hideOnClickBackdrop: true,
			hideOnEscape: true
		}, [
			flex.vertical({gapY: 'sm'}, [
				label('Order preview', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				grid.c12({gapX: 'md', gapY: 'xs'}, [
					label('Customer:', {gridColumnSpan: 4}),
					label({$field: 'order.customer', gridColumnSpan: 8}),
					label('Email:', {gridColumnSpan: 4}),
					label({$field: 'order.email', gridColumnSpan: 8}),
					label('Amount:', {gridColumnSpan: 4}),
					label({$field: 'order.amount', format: 'nf2', gridColumnSpan: 8}),
					label('Priority:', {gridColumnSpan: 4}),
					label({$field: 'order.priority', gridColumnSpan: 8}),
					label('Due date:', {gridColumnSpan: 4}),
					label({$field: 'order.dueDate', format: 'df', gridColumnSpan: 8})
				]),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {
							onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
						}
					}),
					button('Confirm & submit', {
						color: 'primary',
						$events: {onClick: submitOrder}
					})
				])
			])
		]),
		alert.question.discardConfirm({
			width: 'sm',
			message: label('Discard the current order changes?'),
			yes: () => {
				resetOrder();
				model.lastAction = 'Discarded';
			},
			no: () => {
				model.lastAction = 'Kept editing';
			}
		}),
		toast.success.savedToast({
			position: 'bottom-right',
			message: label('Order submitted')
		})
	])
);
```
