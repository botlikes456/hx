import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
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
import {useEffect} from 'react';
import type {Language, SITE_TEXTS} from '../i18n';
import {orderModel, resetOrder, setOrderAction} from './order-model';

export type SiteStrings = (typeof SITE_TEXTS)['en'];

const priorityOptions = (labels: {normal: string; high: string}) => [
	{value: 'normal', label: labels.normal},
	{value: 'high', label: labels.high}
];

export const CompactOrderPage = ({strings}: {strings: SiteStrings}) => {
	const dsl = strings.dsl;
	return renderPage(
		page.flex.vertical({
			gapY: 'sm',
			paddingX: 'sm',
			paddingY: 'sm',
			$model: orderModel,
			$attrs: {'data-testid': 'site-compact-order-page'},
			$style: {width: '100%'}
		}, [
			flex.horizontal({gapX: 'xs', alignItems: 'center', justifyContent: 'space-between'}, [
				flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
					icon('file-text', {marginR: 4, $style: {color: 'var(--hx-color-primary)'}}),
					badge({$field: 'order.number', color: 'info', variant: 'outline'}),
					label(dsl.previewTitle)
				])
			]),
			grid.c12({gridColumnSpan: 12, gapX: 'sm', gapY: 'sm'}, [
				input({
					$field: 'order.customer',
					$change: {on: 'order.customer', handle: () => 'repaint'},
					gridColumnSpan: 6,
					$label: dsl.previewCustomer
				}),
				select({
					$field: 'order.priority',
					$change: {on: 'order.priority', handle: () => 'repaint'},
					gridColumnSpan: 6,
					$label: dsl.previewPriority,
					options: priorityOptions({normal: dsl.priorityNormal, high: dsl.priorityHigh})
				}),
				datetime({
					$field: 'order.dueDate',
					$change: {on: 'order.dueDate', handle: () => 'repaint'},
					gridColumnSpan: 12,
					$label: dsl.previewDue,
					displayFormat: '@d/ymd',
					valueFormat: 'y/m/d',
					clearable: true
				})
			]),
			table({
				$field: 'items',
				gridColumnSpan: 12,
				stripeRow: true,
				rowGridLines: true,
				headers: [
					{title: dsl.itemSku, width: 84},
					{title: dsl.itemName},
					{title: dsl.itemQty, width: 56}
				],
				columns: [
					{content: label({$field: 'sku'})},
					{content: label({$field: 'name'})},
					{content: label({$field: 'quantity'})}
				]
			}),
			flex.horizontal({gapX: 'xs', justifyContent: 'end'}, [
				button(dsl.previewReset, {
					variant: 'ghost',
					$events: {
						onClick: () => {
							resetOrder(strings.scenario.actions.reset);
						}
					}
				}),
				button(dsl.previewSubmit, {
					color: 'primary',
					$events: {
						onClick: () => {
							orderModel.order.locked = true;
							setOrderAction('submitted', strings.scenario.actions.submitted);
						}
					}
				})
			])
		])
	);
};

const buildScenarioTree = (strings: SiteStrings) => {
	const s = strings.scenario;

	const priority = () => priorityOptions({normal: s.priorityNormal, high: s.priorityHigh});
	const isLocked = (_event: unknown, model: unknown) => {
		return Boolean((model as {order?: {locked?: boolean}}).order?.locked);
	};
	const toggleLock = () => {
		orderModel.order.locked = !orderModel.order.locked;
		const key = orderModel.order.locked ? 'locked' : 'unlocked';
		setOrderAction(key, s.actions[key]);
	};
	const reset = () => {
		resetOrder(s.actions.reset);
	};
	const openOverlay = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
		context.overlay.show(id, (boundModel ?? orderModel) as never);
	};
	const submitOrder = (_event: unknown, boundModel: unknown, context: HxContext) => {
		const target = (boundModel ?? orderModel) as {order?: {locked?: boolean}};
		if (target.order != null) {
			target.order.locked = true;
		}
		setOrderAction('submitted', s.actions.submitted);
		findClosestHxOverlayInstance(context)?.hide(() => {
			context.overlay.show('savedToast', (boundModel ?? orderModel) as never);
		});
	};

	return page.flex.vertical({
		gapY: 'md',
		paddingX: 'md',
		paddingY: 'md',
		$model: orderModel,
		$attrs: {'data-testid': 'site-order-page'},
		$style: {maxWidth: '1080px', margin: '0 auto', width: '100%'}
	}, [
		flex.horizontal({gapX: 'sm', alignItems: 'center', justifyContent: 'space-between', wrap: true}, [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('file-text', {marginR: 4, $style: {color: 'var(--hx-color-primary)'}}),
				basic('h2', {$style: {fontSize: '20px', margin: 0}}, [s.workspaceTitle])
			]),
			flex.horizontal({gapX: 'xs', alignItems: 'center', wrap: true}, [
				badge({$field: 'order.number', color: 'info', variant: 'outline'}),
				badge(s.locked, {
					color: 'warn',
					variant: 'outline',
					$visible: {
						on: 'order.locked',
						handle: isLocked,
						default: false
					}
				}),
				badge({$field: 'lastActionLabel', color: 'success', variant: 'outline'})
			])
		]),
		callout.info({
			message: s.callout,
			border: true,
			borderRadius: 'md'
		}),
		panel({
			title: label(s.panelTitle),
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
						header: s.tabDetails,
						defaultActive: true,
						body: grid.c12({gridColumnSpan: 12, gapX: 'md', gapY: 'md'}, [
							input({
								$field: 'order.customer',
								$change: {on: 'order.customer', handle: () => 'repaint'},
								gridColumnSpan: 6,
								$label: s.customer,
								$labelTooltip: {content: s.customerTooltip, icon: 'required'},
								$readonly: {on: 'order.locked', handle: isLocked, default: false},
								$check: {
									handle: (_event, model) => {
										const customer = (model as {order?: {customer?: string}}).order?.customer ?? '';
										return customer.trim().length >= 3 ? (void 0) : s.validationCustomer;
									}
								},
								alwaysKeepMessageDOM: true
							}),
							input({
								$field: 'order.email',
								$change: {on: 'order.email', handle: () => 'repaint'},
								gridColumnSpan: 6,
								$label: s.email,
								$disabled: {on: 'order.locked', handle: isLocked, default: false},
								$check: {
									handle: (_event, model) => {
										const email = (model as {order?: {email?: string}}).order?.email ?? '';
										return email.includes('@') ? (void 0) : s.validationEmail;
									}
								},
								alwaysKeepMessageDOM: true
							}),
							input.number('@ngd8f2x', {
								$field: 'order.amount',
								$change: {on: 'order.amount', handle: () => 'repaint'},
								gridColumnSpan: 6,
								$label: s.amount,
								prefix: [
									label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
								],
								$readonly: {on: 'order.locked', handle: isLocked, default: false}
							}),
							select({
								$field: 'order.priority',
								$change: {on: 'order.priority', handle: () => 'repaint'},
								gridColumnSpan: 6,
								$label: s.priority,
								options: priority(),
								$disabled: {on: 'order.locked', handle: isLocked, default: false}
							}),
							datetime({
								$field: 'order.dueDate',
								$change: {on: 'order.dueDate', handle: () => 'repaint'},
								gridColumnSpan: 6,
								$label: s.dueDate,
								displayFormat: '@d/ymd',
								valueFormat: 'y/m/d',
								clearable: true
							}),
							textarea({
								$field: 'order.notes',
								$change: {on: 'order.notes', handle: () => 'repaint'},
								gridColumnSpan: 6,
								rows: 3,
								$label: s.notes,
								$readonly: {on: 'order.locked', handle: isLocked, default: false}
							})
						])
					},
					{
						mark: 'items',
						header: s.tabItems,
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'items',
								gridColumnSpan: 12,
								rowIndex: true,
								stripeRow: true,
								columnGridLines: true,
								rowGridLines: true,
								headers: [
									{title: s.itemsColumnSku, width: 110},
									{title: s.itemsColumnItem},
									{title: s.itemsColumnQty, width: 80},
									{title: s.itemsColumnPrice, width: 120}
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
						header: s.tabPreview,
						body: grid.c12({gridColumnSpan: 12, gapX: 'md', gapY: 'sm'}, [
							label(s.orderSummary, {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
							label(s.customerColon, {gridColumnSpan: 3}),
							label({$field: 'order.customer', gridColumnSpan: 9}),
							label(s.emailColon, {gridColumnSpan: 3}),
							label({$field: 'order.email', gridColumnSpan: 9}),
							label(s.amountColon, {gridColumnSpan: 3}),
							label({$field: 'order.amount', format: 'nf2', gridColumnSpan: 9}),
							label(s.dueDateColon, {gridColumnSpan: 3}),
							label({$field: 'order.dueDate', format: 'df', gridColumnSpan: 9})
						])
					}
				]
			})
		]),
		buttonBar({
			leading: actions({
				leading: s.moreActions,
				color: 'primary',
				variant: 'outline',
				tailing: [
					button(s.previewOrder, {$events: {onClick: openOverlay('previewOrder')}}),
					button(s.toggleLock, {$events: {onClick: toggleLock}}),
					button(s.resetForm, {color: 'danger', $events: {onClick: reset}})
				]
			}),
			tailing: [
				button(s.discardChanges, {
					color: 'danger',
					variant: 'outline',
					$events: {onClick: openOverlay('discardConfirm')}
				}),
				button(s.reviewSubmit, {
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
				label(s.orderPreview, {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				grid.c12({gapX: 'md', gapY: 'xs'}, [
					label(s.customerColon, {gridColumnSpan: 4}),
					label({$field: 'order.customer', gridColumnSpan: 8}),
					label(s.emailColon, {gridColumnSpan: 4}),
					label({$field: 'order.email', gridColumnSpan: 8}),
					label(s.amountColon, {gridColumnSpan: 4}),
					label({$field: 'order.amount', format: 'nf2', gridColumnSpan: 8}),
					label(s.priorityColon, {gridColumnSpan: 4}),
					label({$field: 'order.priority', gridColumnSpan: 8}),
					label(s.dueDateColon, {gridColumnSpan: 4}),
					label({$field: 'order.dueDate', format: 'df', gridColumnSpan: 8})
				]),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button(s.cancel, {
						variant: 'ghost',
						$events: {
							onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
						}
					}),
					button(s.confirmSubmit, {
						color: 'primary',
						$events: {onClick: submitOrder}
					})
				])
			])
		]),
		alert.question.discardConfirm({
			width: 'sm',
			message: label(s.discardConfirm),
			yes: () => {
				reset();
				setOrderAction('discarded', s.actions.discarded);
			},
			no: () => {
				setOrderAction('keptEditing', s.actions.keptEditing);
			}
		}),
		toast.success.savedToast({
			position: 'bottom-right',
			message: label(s.orderSubmitted)
		})
	]);
};

export const OrderScenario = ({lang, strings}: {lang: Language; strings: SiteStrings}) => {
	const s = strings.scenario;
	useEffect(() => {
		const labelText = s.actions[orderModel.lastActionKey];
		if (orderModel.lastActionLabel !== labelText) {
			orderModel.lastActionLabel = labelText;
		}
	}, [lang, s]);

	return renderPage(buildScenarioTree(strings));
};
