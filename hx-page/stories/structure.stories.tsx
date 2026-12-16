import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance} from '@hxbl/components';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {
	actions,
	alert,
	badge,
	box,
	button,
	buttonBar,
	callout,
	dialog,
	checkbox,
	flex,
	grid,
	icon,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	separator,
	tabs,
	table
} from '../src';

const asText = (value: unknown): string => {
	if (value == null) {
		return '';
	}
	if (typeof value === 'object') {
		return JSON.stringify(value) ?? '';
	}
	if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
		return String(value);
	}
	return '';
};

const meta: Meta = {
	title: 'Page/Structure and Actions',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ActionsAndButtonBars: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({selected: 'option-1'}));
		const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
			const target = boundModel as {selected?: string} | undefined;
			if (target != null) {
				target.selected = name;
			}
		};
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			callout.info({message: 'Actions and button bars keep keyboard navigation and alignment in the page DSL.'}),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Actions menu variants', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
					actions({
						leading: 'Row actions',
						tailing: [
							button('Edit', {$events: {onClick: mark('edit')}}),
							button('Duplicate', {$events: {onClick: mark('duplicate')}}),
							[button('Archive', {$events: {onClick: mark('archive')}}), button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})]
						],
						color: 'primary',
						variant: 'solid',
						popupPosition: 'bottom',
						popupAlignTo: 'left'
					}),
					actions({
						leading: label('Custom label'),
						tailing: [button('Preview'), button('Export')],
						color: 'success',
						variant: 'outline'
					}),
					actions({
						leading: button('Button trigger'),
						tailing: [button('One'), button('Two')],
						color: 'info',
						variant: 'ghost',
						$disabled: false
					}),
					actions({tailing: button('Icon-only trigger'), $disabled: false}),
					actions({leading: 'Disabled actions', tailing: button('Nope'), $disabled: true})
				]),
				label('Selected action:'),
				label({$field: 'selected', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
			]),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Button bars with leading/tailing alignment and compact variant', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				buttonBar({
					leading: [button('Back', {variant: 'ghost'})],
					tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})],
					gapX: 'sm',
					gapY: 'xs',
					$attrs: {'data-story': 'button-bar'}
				}),
				separator({marginY: 'sm'}),
				buttonBar.compact({
					leading: button('Reset'),
					tailing: [button('Draft', {color: 'waive', variant: 'outline'}), button('Publish', {color: 'success'})]
				})
			])
		]));
	}
};

export const PanelsAndTabs: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
			notes: '',
			active: 'profile'
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			panel({
				title: label('Customer details'),
				collapsible: true,
				defaultCollapsed: false,
				bodyColumns: 12,
				bodyGapX: 'md',
				bodyGapY: 'sm',
				bodyPaddingX: 'md',
				bodyPaddingT: 'sm',
				bodyPaddingB: 'sm',
				restoreScroll: true,
				$header: {$attrs: {'data-story': 'customer-panel-header'}},
				$body: {$attrs: {'data-story': 'customer-panel-body'}},
				$field: 'customer'
			}, [
				input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Customer name'}),
				input({$field: 'email', gridColumnSpan: 6, $label: 'Email', placeholder: 'you@example.com'})
			]),
			panel({
				title: label('Delivery preferences'),
				collapsible: true,
				defaultCollapsed: true,
				bodyColumns: 16,
				$body: {$attrs: {'data-story': 'delivery-panel-body'}}
			}, [
				checkbox('Leave at the door', {$field: 'customer.leaveAtDoor'}),
				input({$field: 'customer.deliveryNote', gridColumnSpan: 12, $label: 'Delivery note'})
			]),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Tabbed content with page nodes, disabled/hidden tabs and model propagation', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				tabs({
					contentContainerType: 'grid',
					contentPaddingX: 'md',
					contentPaddingT: 'sm',
					contentPaddingB: 'sm',
					border: true,
					borderRadius: 'md',
					restoreScroll: true,
					content: [
						{
							mark: 'profile',
							header: flex.horizontal({gapX: 'xs', alignItems: 'center'}, [icon('house'), label('Profile')]),
							body: grid.c12({gapX: 'md'}, [
								input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
								input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
							]),
							defaultActive: true
						},
						{
							mark: 'notes',
							header: 'Notes',
							body: grid.c12([
								label({$field: 'notes', gridColumnSpan: 12, format: 'df'}),
								input({$field: 'notes', gridColumnSpan: 12, $label: 'Internal notes'})
							])
						},
						{
							mark: 'disabled',
							header: 'Disabled tab',
							body: label('Disabled'),
							$disabled: true
						},
						{
							mark: 'hidden',
							header: 'Hidden tab',
							body: label('Hidden'),
							$visible: false
						}
					],
					$attrs: {'data-story': 'customer-tabs'}
				})
			])
		]));
	}
};

interface OrderRow {
	id: string;
	customer: string;
	status: string;
	total: number;
	createdAt: string;
}

const initialOrders = (): Array<OrderRow> => [
	{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open', total: 1280.5, createdAt: '2026-01-12'},
	{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped', total: 640, createdAt: '2026-01-13'},
	{id: 'SO-1003', customer: 'Alan Turing', status: 'Open', total: 2320, createdAt: '2026-01-14'},
	{id: 'SO-1004', customer: 'Katherine Johnson', status: 'Cancelled', total: 99.9, createdAt: '2026-01-15'},
	{id: 'SO-1005', customer: 'Edsger Dijkstra', status: 'Shipped', total: 1499, createdAt: '2026-01-16'},
	{id: 'SO-1006', customer: 'Margaret Hamilton', status: 'Open', total: 780, createdAt: '2026-01-17'}
];

export const PaginationAndTable: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			orders: initialOrders(),
			paging: {pageNumber: 1, pageSize: 3, totalPages: 2, totalItems: 6},
			standalone: {pageNumber: 2, pageSize: 10, totalPages: 5, totalItems: 48}
		}));
		const prepareRows = <E extends object>(_m: unknown, criteria: {
			pagination?: {pageNumber?: number; pageSize?: number; totalPages?: number; totalItems?: number};
			readonly sort?: ReadonlyArray<{readonly key: string; readonly method: 'asc' | 'desc'}>;
			readonly filter?: ReadonlyArray<{readonly key: string; readonly method?: string; readonly value?: unknown}>;
			readonly fuzzy?: unknown;
		}): Array<E> => {
			const source = (_m as {orders?: Array<OrderRow>} | undefined)?.orders ?? [];
			let rows = [...source];
			const fuzzy = criteria.fuzzy;
			if (typeof fuzzy === 'string' && fuzzy.trim().length > 0) {
				const token = fuzzy.trim().toLowerCase();
				rows = rows.filter((row) => row.customer.toLowerCase().includes(token) || row.id.toLowerCase().includes(token));
			}
			(criteria.filter ?? []).forEach((entry) => {
				if (entry.value == null || entry.value === '' || methodIsNotMatch(entry.method)) {
					return;
				}
				const expected = Array.isArray(entry.value) ? entry.value[0] : entry.value;
				rows = rows.filter((row) => asText((row as unknown as Record<string, unknown>)[entry.key]).includes(asText(expected)));
			});
			(criteria.sort ?? []).forEach((entry) => {
				rows.sort((left, right) => {
					const l = (left as unknown as Record<string, unknown>)[entry.key];
					const r = (right as unknown as Record<string, unknown>)[entry.key];
					const result = typeof l === 'number' && typeof r === 'number' ? l - r : asText(l).localeCompare(asText(r));
					return entry.method === 'desc' ? -result : result;
				});
			});
			if (criteria.pagination != null) {
				const pageSize = criteria.pagination.pageSize ?? 3;
				criteria.pagination.pageSize = pageSize;
				criteria.pagination.totalItems = rows.length;
				criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
				const pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
				criteria.pagination.pageNumber = pageNumber;
				rows = rows.slice((pageNumber - 1) * pageSize, pageNumber * pageSize);
			}
			return rows as Array<E>;
		};
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			grid.c12({gapX: 'md', gapY: 'md'}, [
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 12}, [
					label('Order table with page content cells, actions, sorting, filtering, fuzzy search, pagination and footer buttons', {
						paddingX: 'sm',
						border: true,
						borderRadius: 'sm'
					}),
					table({
						$field: 'orders',
						rowIndex: true,
						columnGridLines: true,
						rowGridLines: true,
						stripeRow: true,
						scrollHeight: 360,
						headers: [
							{title: label('Order'), width: 120},
							{title: 'Customer', width: 200},
							{title: 'Status', width: 120},
							{title: 'Total', width: 120},
							{title: 'Created', width: 140},
							{title: 'Actions', width: 140}
						],
						columns: [
							{content: label({$field: 'id'})},
							{content: label({$field: 'customer'})},
							{content: badge({$field: 'status', color: 'info', variant: 'outline'})},
							{content: label({$field: 'total', format: 'nf2', valueUseI18N: false})},
							{content: label({$field: 'createdAt', format: 'df', valueUseI18N: false})},
							{
								content: actions({
									leading: 'Manage',
									color: 'primary',
									variant: 'outline',
									tailing: [
										button('Edit', {$events: {onClick: (_event, row, context) => { context.overlay.show('orderDialog', row as never); }}}),
										button('Delete', {color: 'danger', $events: {onClick: (_event, row, context) => { context.overlay.show('orderDelete', row as never); }}})
									]
								})
							}
						],
						pagination: {
							$field: 'paging',
							allowedPageSizes: [3, 6],
							showPageSize: true,
							loading: 'none',
							ofTotalPagesKey: label('/'),
							perPageKey: label('/ page'),
							totalItemsKey1: label('Total'),
							totalItemsKey2: label('orders'),
							totalCommaKey: label(','),
							keepPageNumberWhenSizeChange: true
						},
						buttons: {
							addInlineRow: false,
							removeSelectedRows: false,
							removeRenderedRows: false,
							removeAllRows: false,
							custom: label('Client-side rows are prepared with renderPrepare')
						},
						sortColumns: [
							{key: 'customer', text: label('Customer'), defaultMethod: 'asc'},
							{key: 'total', text: label('Total')}
						],
						filterColumns: [
							{key: 'customer', text: label('Customer'), type: 'words', defaultMethod: 'match'},
							{
								key: 'status',
								text: 'Status',
								type: 'm-select',
								defaultMethod: 'match',
								options: [{value: 'Open', label: 'Open'}, {value: 'Shipped', label: 'Shipped'}, {value: 'Cancelled', label: 'Cancelled'}]
							},
							{key: 'total', text: label('Total'), type: 'range', defaultMethod: 'between'}
						],
						fuzzyFilter: 'change',
						fuzzyPlaceholderKey: label('Search orders'),
						renderPrepare: prepareRows as never,
						onCriteriaChanged: async () => (void 0),
						footerLayout: 'page-end',
						acrossPagesRemoveQueue: true,
						$attrs: {'data-story': 'orders-table'}
					})
				])
			]),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Standalone pagination component', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				pagination({
					$field: 'standalone',
					allowedPageSizes: [10, 20, 50],
					showPageSize: true,
					loading: 'end',
					ofTotalPagesKey: label('of'),
					perPageKey: label('/ page'),
					totalItemsKey1: label('Total'),
					totalItemsKey2: label('records'),
					totalCommaKey: label(','),
					onPageNumberChange: async () => (void 0),
					onPageSizeChange: async () => (void 0),
					onPageChanged: async () => (void 0),
					$attrs: {'data-story': 'standalone-pagination'}
				})
			]),
			dialog.orderDialog({
				width: 'md',
				hideOnEscape: true,
				hideOnClickBackdrop: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Order details', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					label('Order:'),
					label({$field: 'id'}),
					label('Customer:'),
					label({$field: 'customer'}),
					button('Close', {$events: {onClick: (_e, _m, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}})
				])
			]),
			alert.question.orderDelete({
				width: 'sm',
				message: label('Delete this order?'),
				yes: () => (void 0)
			})
		]));
	}
};

const methodIsNotMatch = (method?: string): boolean => method === 'not-match';
