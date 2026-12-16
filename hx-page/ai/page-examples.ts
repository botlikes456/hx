import type {PageExample} from './types';

/** Complete page examples pairing the intermediate design artifact with the resulting page DSL. */
export const PAGE_EXAMPLES: readonly PageExample[] = [
	{
		name: 'orders-list-page',
		title: 'Orders list page',
		summary: 'A typical enterprise list page: page title and breadcrumbs, primary create action opening a dialog, filter panel, sortable/filterable/paginated table with row actions.',
		design: {
			page: {
				title: 'Orders',
				pageType: 'list',
				breadcrumbs: ['Home', 'Sales', 'Orders'],
				summary: 'Browse, filter and manage customer orders.'
			},
			layout: {
				columns: 4,
				panels: [
					{name: 'Order list', span: 12, purpose: 'Sortable/filterable/fuzzy-searchable paginated orders table with row actions.'}
				],
				stickyFooter: false
			},
			model: {
				orders: [],
				paging: {pageNumber: 1, pageSize: 20, totalPages: 1, totalItems: 0},
				draft: {customer: '', status: 'pending'}
			},
			fields: [
				{name: 'orders', label: 'Orders', type: 'table', note: 'Rows are supplied by renderPrepare/client-side data.'},
				{name: 'draft.customer', label: 'Customer', type: 'text', required: true, validation: 'Customer name is required.'},
				{name: 'draft.status', label: 'Status', type: 'select', required: true, options: {source: 'static', values: ['pending', 'paid', 'shipped']}}
			],
			table: {
				enabled: true,
				columns: [
					{name: 'id', label: 'Order', width: 120},
					{name: 'customer', label: 'Customer', width: 220},
					{name: 'status', label: 'Status', width: 120},
					{name: 'total', label: 'Total', width: 120},
					{name: 'actions', label: 'Actions', width: 130}
				],
				pagination: {mode: 'client', pageSize: 20},
				filter: true,
				sort: true,
				fuzzySearch: true,
				addRow: 'none',
				rowActions: ['view', 'edit'],
				bulkSelection: false
			},
			actions: [
				{label: 'New order', kind: 'primary', placement: 'header'},
				{label: 'View', kind: 'secondary', placement: 'row'},
				{label: 'Edit', kind: 'secondary', placement: 'row'},
				{label: 'Cancel', kind: 'secondary', placement: 'dialog-footer'},
				{label: 'Create', kind: 'primary', placement: 'dialog-footer'}
			],
			states: {
				loading: 'Disable filters and show the table pagination loading state while fetching.',
				empty: 'Table no-data row (noDataKey) with a short explanation.',
				error: 'Keep the previous rows visible and show an error toast with a retry hint.'
			},
			assumptions: [
				'Status options are a static list: Pending, Paid, Shipped.',
				'Table sorting, status filtering and fuzzy search run client-side through renderPrepare using the table criteria toolbar.',
				'Creation opens a dialog; there is no inline add-row.'
			]
		},
		dsl: `page.flex.vertical({$model: orderModel, gapY: 'none', $style: {minHeight: '100vh'}}, [
	box({paddingX: 'xl', paddingT: 'lg', paddingB: 'md'}, [
		flex.vertical({gapY: 'xs'}, [
			flex.horizontal({gapX: 'sm', alignItems: 'center'}, [label('Home'), label('/'), label('Sales'), label('/'), label('Orders', {color: 'primary'})]),
			flex.horizontal({gapX: 'md', alignItems: 'center', justifyContent: 'space-between'}, [
				label('Orders', {color: 'primary'}),
				buttonBar.compact({tailing: button('New order', {uppercase: false, $events: {onClick: (_e, _m, context) => context.overlay.show('newOrder', {})}})})
			])
		])
	]),
	flex.vertical({flexGrow: 1, paddingX: 'xl', paddingB: 'xl', gapY: 'md'}, [
		panel({title: 'Order list', bodyColumns: 12, bodyGapX: 'md', bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
			table({
				$field: 'orders',
				gridColumnSpan: 12,
				rowIndex: true,
				rowGridLines: true,
				stripeRow: true,
				scrollHeight: 400,
				headers: [{title: 'Order', width: 120}, {title: 'Customer', width: 220}, {title: 'Status', width: 120}, {title: 'Total', width: 120}, {title: 'Actions', width: 130}],
				columns: [
					{content: label({$field: 'id'})},
					{content: label({$field: 'customer'})},
					{content: badge({$field: 'status', color: 'info', variant: 'outline'})},
					{content: label({$field: 'total', format: 'nf2', valueUseI18N: false})},
					{content: actions({leading: 'Manage', color: 'primary', variant: 'outline', paddingT: 'xs', paddingB: 'xs', tailing: [button('View', {variant: 'ghost', uppercase: false}), button('Edit', {variant: 'ghost', uppercase: false, $events: {onClick: (_e, row, context) => context.overlay.show('newOrder', row)}})]})}
				],
				fuzzyPlaceholderKey: 'Search orders',
				pagination: {$field: 'paging', allowedPageSizes: [10, 20], showPageSize: true, totalItemsKey1: 'Total', totalItemsKey2: 'orders', totalCommaKey: ','},
				sortColumns: [{key: 'customer', text: 'Customer', defaultMethod: 'asc'}, {key: 'total', text: 'Total'}],
				filterColumns: [{key: 'status', text: 'Status', type: 'select', options: [{value: 'pending', label: 'Pending'}, {value: 'paid', label: 'Paid'}, {value: 'shipped', label: 'Shipped'}]}],
				fuzzyFilter: 'change',
				renderPrepare: (model, criteria) => {
					let rows = [...(model.orders ?? [])];
					const fuzzy = typeof criteria.fuzzy === 'string' ? criteria.fuzzy.trim().toLowerCase() : '';
					if (fuzzy) rows = rows.filter((row) => [row.id, row.customer, row.status].some((value) => String(value ?? '').toLowerCase().includes(fuzzy)));
					(criteria.filter ?? []).forEach((entry) => {
						if (entry.value == null || entry.value === '') return;
						const values = Array.isArray(entry.value) ? entry.value : [entry.value];
						rows = rows.filter((row) => values.some((value) => String(row[entry.key] ?? '').toLowerCase().includes(String(value).toLowerCase())));
					});
					(criteria.sort ?? []).forEach((entry) => {
						rows.sort((left, right) => {
							const a = left[entry.key]; const b = right[entry.key];
							const result = typeof a === 'number' && typeof b === 'number' ? a - b : String(a ?? '').localeCompare(String(b ?? ''));
							return entry.method === 'desc' ? -result : result;
						});
					});
					if (criteria.pagination != null) {
						const pageSize = criteria.pagination.pageSize ?? 20;
						criteria.pagination.pageSize = pageSize;
						criteria.pagination.totalItems = rows.length;
						criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
						criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
					}
					return rows;
				}
			})
		])
	]),
	dialog.newOrder({width: 'md', maxHeight: 'lg', hideOnClickBackdrop: true, hideOnEscape: true}, [
		flex.vertical({gapY: 'md', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'}, [
			label('New order', {color: 'primary'}),
			input({$field: 'draft.customer', $label: 'Customer', alwaysKeepMessageDOM: true, $check: {on: 'draft.customer', handle: (_e, m) => m.draft && m.draft.customer ? (void 0) : 'Customer is required'}}),
			select({$field: 'draft.status', $label: 'Status', options: [{value: 'pending', label: 'Pending'}, {value: 'paid', label: 'Paid'}, {value: 'shipped', label: 'Shipped'}]}),
			flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [button('Cancel', {variant: 'outline', uppercase: false}), button('Create', {uppercase: false})])
		])
	])
])`
	},
	{
		name: 'customer-detail-page',
		title: 'Customer detail/edit page',
		summary: 'A detail/edit page with breadcrumbs and title, a 2/3 main details panel plus 1/3 summary panel, 3-column fields, sticky bottom Save/Cancel bar, delete confirmation alert and success toast.',
		design: {
			page: {
				title: 'Acme Corp',
				pageType: 'detail',
				breadcrumbs: ['Home', 'Customers', 'Acme Corp'],
				summary: 'View and edit a customer account.'
			},
			layout: {
				columns: 3,
				panels: [
					{name: 'Details', span: 8, purpose: 'Editable customer fields in a 3-column grid.'},
					{name: 'Summary', span: 4, purpose: 'Read-only customer snapshot and status.'}
				],
				stickyFooter: true
			},
			model: {
				name: '',
				tier: '',
				renewalDate: '',
				notes: '',
				status: 'active'
			},
			fields: [
				{name: 'name', label: 'Name', type: 'text', required: true, validation: 'Name is required.'},
				{name: 'tier', label: 'Tier', type: 'select', options: {source: 'static', values: ['basic', 'pro', 'enterprise']}},
				{name: 'renewalDate', label: 'Renewal date', type: 'date'},
				{name: 'notes', label: 'Notes', type: 'textarea'},
				{name: 'status', label: 'Status', type: 'text', readonly: true}
			],
			table: {enabled: false},
			actions: [
				{label: 'Delete', kind: 'danger', placement: 'header'},
				{label: 'Cancel', kind: 'secondary', placement: 'sticky-footer'},
				{label: 'Save changes', kind: 'primary', placement: 'sticky-footer'}
			],
			states: {
				loading: 'Keep the page structure and disable fields/actions while loading.',
				empty: 'Not applicable for an existing customer.',
				error: 'Show an error toast and keep the form editable.'
			},
			assumptions: [
				'Three-column field layout inside the main panel (span 4 of a 12-column grid).',
				'Deleting requires a confirmation alert and shows a success toast.'
			]
		},
		dsl: `page.flex.vertical({$model: customerModel, gapY: 'none', $style: {minHeight: '100vh'}}, [
	box({paddingX: 'xl', paddingT: 'lg', paddingB: 'md'}, [
		flex.vertical({gapY: 'xs'}, [
			flex.horizontal({gapX: 'sm', alignItems: 'center'}, [label('Home'), label('/'), label('Customers'), label('/'), label('Acme Corp', {color: 'primary'})]),
			flex.horizontal({gapX: 'md', alignItems: 'center', justifyContent: 'space-between'}, [
				label('Acme Corp', {color: 'primary'}),
				buttonBar.compact({tailing: button('Delete', {color: 'danger', variant: 'outline', uppercase: false, $events: {onClick: (_e, _m, context) => context.overlay.show('deleteCustomer', customerModel)}})})
			])
		])
	]),
	flex.vertical({flexGrow: 1, paddingX: 'xl', paddingB: 'xl', gapY: 'lg'}, [
		grid.c12({gapX: 'lg', gapY: 'lg'}, [
			panel({title: 'Details', gridColumnSpan: 8, bodyColumns: 12, bodyGapX: 'md', bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
				input({$field: 'name', gridColumnSpan: 4, $label: 'Name', alwaysKeepMessageDOM: true, $check: {on: 'name', handle: (_e, m) => m.name ? (void 0) : 'Name is required'}}),
				select({$field: 'tier', gridColumnSpan: 4, $label: 'Tier', clearable: true, options: [{value: 'basic', label: 'Basic'}, {value: 'pro', label: 'Pro'}, {value: 'enterprise', label: 'Enterprise'}]}),
				datetime({$field: 'renewalDate', gridColumnSpan: 4, $label: 'Renewal date', displayFormat: '@d/ymd', valueFormat: 'y/m/d', placeholderKey: 'Pick date'}),
				textarea({$field: 'notes', gridColumnSpan: 12, $label: 'Notes', rows: 3, placeholder: 'Internal notes'})
			]),
			panel({title: 'Summary', gridColumnSpan: 4, bodyColumns: 12, bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
				label({$field: 'name', gridColumnSpan: 12}),
				badge({$field: 'status', gridColumnSpan: 12, gridJustifySelf: 'start', color: 'info', variant: 'outline'}),
				separator({gridColumnSpan: 12}),
				label('Account owner: Jordan Lee', {gridColumnSpan: 12}),
				label('Created: 2024-03-12', {gridColumnSpan: 12})
			])
		])
	]),
	box({$style: {position: 'sticky', bottom: 0, zIndex: 1, background: 'var(--hx-bg-color)', borderTop: '1px solid var(--hx-border-color-container)'}}, [
		buttonBar({leading: button('Cancel', {variant: 'outline', uppercase: false}), tailing: button('Save changes', {uppercase: false})})
	]),
	alert.question.deleteCustomer({width: 'sm', message: 'Delete this customer? This cannot be undone.', yes: (_event, _m, context) => { context.overlay.show('customerDeletedToast', customerModel); }, no: () => (void 0)}),
	toast.success.customerDeletedToast({position: 'bottom-right', message: 'Customer deleted'})
])`
	},
	{
		name: 'new-order-form-page',
		title: 'New order form page',
		summary: 'A create/edit form page with 4-column fields grouped in two panels, validation, and a sticky bottom bar with Cancel, Save draft and Submit order.',
		design: {
			page: {
				title: 'New order',
				pageType: 'form',
				breadcrumbs: ['Home', 'Orders', 'New order'],
				summary: 'Create a new customer order.'
			},
			layout: {
				columns: 4,
				panels: [
					{name: 'Customer', span: 12, purpose: 'Customer details in a 4-column grid.'},
					{name: 'Delivery', span: 12, purpose: 'Delivery date, address and notes.'}
				],
				stickyFooter: true
			},
			model: {
				customer: {name: '', email: '', region: '', tier: ''},
				delivery: {date: '', address: ''},
				notes: ''
			},
			fields: [
				{name: 'customer.name', label: 'Customer name', type: 'text', required: true, validation: 'Customer name is required.'},
				{name: 'customer.email', label: 'Email', type: 'text'},
				{name: 'customer.region', label: 'Region', type: 'select', options: {source: 'static', values: ['apac', 'emea', 'amer']}},
				{name: 'customer.tier', label: 'Tier', type: 'select', options: {source: 'static', values: ['basic', 'pro']}},
				{name: 'delivery.date', label: 'Delivery date', type: 'date'},
				{name: 'delivery.address', label: 'Address', type: 'text'},
				{name: 'notes', label: 'Notes', type: 'textarea'}
			],
			table: {enabled: false},
			actions: [
				{label: 'Cancel', kind: 'secondary', placement: 'sticky-footer'},
				{label: 'Save draft', kind: 'secondary', placement: 'sticky-footer'},
				{label: 'Submit order', kind: 'primary', placement: 'sticky-footer'}
			],
			states: {
				loading: 'Disable actions and show a loading label while submitting.',
				empty: 'Start from blank defaults; optional fields stay empty.',
				error: 'Keep the entered values and show validation messages or an error toast.'
			},
			assumptions: [
				'Four-column field layout (span 3 of a 12-column grid).',
				'Delivery date and address are optional; customer name is required.',
				'Sticky footer buttons are Cancel, Save draft and Submit order.'
			]
		},
		dsl: `page.flex.vertical({$model: newOrderModel, gapY: 'none', $style: {minHeight: '100vh'}}, [
	box({paddingX: 'xl', paddingT: 'lg', paddingB: 'md'}, [
		flex.vertical({gapY: 'xs'}, [
			flex.horizontal({gapX: 'sm', alignItems: 'center'}, [label('Home'), label('/'), label('Orders'), label('/'), label('New order', {color: 'primary'})]),
			label('New order', {color: 'primary'})
		])
	]),
	flex.vertical({flexGrow: 1, paddingX: 'xl', paddingB: 'xl', gapY: 'lg'}, [
		grid.c12({gapX: 'lg', gapY: 'lg'}, [
			panel({title: 'Customer', gridColumnSpan: 12, bodyColumns: 12, bodyGapX: 'md', bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
				input({$field: 'customer.name', gridColumnSpan: 3, $label: 'Customer name', alwaysKeepMessageDOM: true, $check: {on: 'customer.name', handle: (_e, m) => m.customer && m.customer.name ? (void 0) : 'Customer name is required'}}),
				input({$field: 'customer.email', gridColumnSpan: 3, $label: 'Email', placeholder: 'name@example.com'}),
				select({$field: 'customer.region', gridColumnSpan: 3, $label: 'Region', placeholderKey: 'Select region', clearable: true, options: [{value: 'apac', label: 'APAC'}, {value: 'emea', label: 'EMEA'}, {value: 'amer', label: 'Americas'}]}),
				select({$field: 'customer.tier', gridColumnSpan: 3, $label: 'Tier', options: [{value: 'basic', label: 'Basic'}, {value: 'pro', label: 'Pro'}]})
			]),
			panel({title: 'Delivery', gridColumnSpan: 12, bodyColumns: 12, bodyGapX: 'md', bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
				datetime({$field: 'delivery.date', gridColumnSpan: 3, $label: 'Delivery date', displayFormat: '@d/ymd', valueFormat: 'y/m/d', placeholderKey: 'Pick date'}),
				input({$field: 'delivery.address', gridColumnSpan: 9, $label: 'Address', placeholder: 'Street, city, postal code'}),
				textarea({$field: 'notes', gridColumnSpan: 12, $label: 'Notes', rows: 3, placeholder: 'Delivery instructions'})
			])
		])
	]),
	box({$style: {position: 'sticky', bottom: 0, zIndex: 1, background: 'var(--hx-bg-color)', borderTop: '1px solid var(--hx-border-color-container)'}}, [
		buttonBar({leading: button('Cancel', {variant: 'outline', uppercase: false}), tailing: flex.horizontal({gapX: 'xs'}, [button('Save draft', {variant: 'outline', uppercase: false}), button('Submit order', {uppercase: false})])})
	])
])`
	},
	{
		name: 'operations-dashboard-page',
		title: 'Operations dashboard page',
		summary: 'A dashboard page with 4-up summary cards, an approval queue table and a recent-activity side panel.',
		design: {
			page: {
				title: 'Operations dashboard',
				pageType: 'dashboard',
				breadcrumbs: ['Home', 'Operations'],
				summary: 'Monitor daily operations, approve requests and review recent activity.'
			},
			layout: {
				columns: 4,
				panels: [
					{name: 'Open orders', span: 3, purpose: 'Summary metric card.'},
					{name: 'Pending approvals', span: 3, purpose: 'Summary metric card.'},
					{name: 'Overdue tasks', span: 3, purpose: 'Summary metric card.'},
					{name: 'Completed today', span: 3, purpose: 'Summary metric card.'},
					{name: 'Approval queue', span: 8, purpose: 'Paginated table of requests waiting for approval.'},
					{name: 'Recent activity', span: 4, purpose: 'Highlight callout, latest activity and shortcut action.'}
				],
				stickyFooter: false
			},
			model: {
				metrics: {openOrders: 0, pendingApprovals: 0, overdueTasks: 0, completedToday: 0},
				approvals: [],
				approvalPaging: {pageNumber: 1, pageSize: 10, totalPages: 1, totalItems: 0},
				activity: {latest: ''}
			},
			fields: [
				{name: 'metrics.openOrders', label: 'Open orders', type: 'number', readonly: true},
				{name: 'metrics.pendingApprovals', label: 'Pending approvals', type: 'number', readonly: true},
				{name: 'metrics.overdueTasks', label: 'Overdue tasks', type: 'number', readonly: true},
				{name: 'metrics.completedToday', label: 'Completed today', type: 'number', readonly: true},
				{name: 'activity.latest', label: 'Latest activity', type: 'text', readonly: true}
			],
			table: {
				enabled: true,
				columns: [
					{name: 'request', label: 'Request', width: 140},
					{name: 'requester', label: 'Requester', width: 180},
					{name: 'amount', label: 'Amount', width: 100},
					{name: 'status', label: 'Status', width: 120},
					{name: 'actions', label: 'Actions', width: 130}
				],
				pagination: {mode: 'client', pageSize: 10},
				filter: false,
				sort: false,
				fuzzySearch: false,
				addRow: 'none',
				rowActions: ['approve', 'reject', 'view'],
				bulkSelection: false
			},
			actions: [
				{label: 'Refresh', kind: 'secondary', placement: 'header'},
				{label: 'Review queue', kind: 'secondary', placement: 'row'},
				{label: 'View', kind: 'secondary', placement: 'row'}
			],
			states: {
				loading: 'Show loading labels in cards and disable Refresh while loading.',
				empty: 'Show 0 in summary cards and the table no-data row for an empty queue.',
				error: 'Show a warning callout in the activity panel and keep the last known values.'
			},
			assumptions: [
				'Four summary cards use 4-column layout (span 3) on a 12-column grid.',
				'Approval queue uses client-side pagination with 10 rows per page.',
				'Recent activity is read-only.'
			]
		},
		dsl: `page.flex.vertical({$model: opsModel, gapY: 'none', $style: {minHeight: '100vh'}}, [
	box({paddingX: 'xl', paddingT: 'lg', paddingB: 'md'}, [
		flex.vertical({gapY: 'xs'}, [
			flex.horizontal({gapX: 'sm', alignItems: 'center'}, [label('Home'), label('/'), label('Operations')]),
			flex.horizontal({gapX: 'md', alignItems: 'center', justifyContent: 'space-between'}, [
				label('Operations dashboard', {color: 'primary'}),
				buttonBar.compact({tailing: button('Refresh', {variant: 'outline', uppercase: false})})
			])
		])
	]),
	flex.vertical({flexGrow: 1, paddingX: 'xl', paddingB: 'xl', gapY: 'lg'}, [
		grid.c12({gapX: 'lg', gapY: 'lg'}, [
			panel({title: 'Open orders', gridColumnSpan: 3, bodyColumns: 12, bodyPaddingT: 'md', bodyPaddingB: 'md'}, [label({$field: 'metrics.openOrders', gridColumnSpan: 12, color: 'primary'})]),
			panel({title: 'Pending approvals', gridColumnSpan: 3, bodyColumns: 12, bodyPaddingT: 'md', bodyPaddingB: 'md'}, [label({$field: 'metrics.pendingApprovals', gridColumnSpan: 12, color: 'warn'})]),
			panel({title: 'Overdue tasks', gridColumnSpan: 3, bodyColumns: 12, bodyPaddingT: 'md', bodyPaddingB: 'md'}, [label({$field: 'metrics.overdueTasks', gridColumnSpan: 12, color: 'danger'})]),
			panel({title: 'Completed today', gridColumnSpan: 3, bodyColumns: 12, bodyPaddingT: 'md', bodyPaddingB: 'md'}, [label({$field: 'metrics.completedToday', gridColumnSpan: 12, color: 'success'})]),
			panel({title: 'Approval queue', gridColumnSpan: 8, bodyColumns: 12, bodyGapX: 'md', bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
				table({
					$field: 'approvals',
					gridColumnSpan: 12,
					rowIndex: true,
					rowGridLines: true,
					scrollHeight: 320,
					headers: [{title: 'Request', width: 140}, {title: 'Requester', width: 180}, {title: 'Amount', width: 100}, {title: 'Status', width: 120}, {title: 'Actions', width: 130}],
					columns: [
						{content: label({$field: 'request'})},
						{content: label({$field: 'requester'})},
						{content: label({$field: 'amount', format: 'nf2', valueUseI18N: false})},
						{content: badge({$field: 'status', color: 'warn', variant: 'outline'})},
						{content: actions({leading: 'Manage', color: 'primary', variant: 'outline', paddingT: 'xs', paddingB: 'xs', tailing: [button('View', {variant: 'ghost', uppercase: false})]})}
					],
					pagination: {$field: 'approvalPaging', totalItemsKey1: 'Total', totalItemsKey2: 'requests', totalCommaKey: ','}
				})
			]),
			panel({title: 'Recent activity', gridColumnSpan: 4, bodyColumns: 12, bodyGapY: 'md', bodyPaddingT: 'md', bodyPaddingB: 'md'}, [
				callout.info({message: '3 approvals need attention today.', gridColumnSpan: 12}),
				label({$field: 'activity.latest', gridColumnSpan: 12}),
				separator({gridColumnSpan: 12}),
				button('Review queue', {gridColumnSpan: 12, gridJustifySelf: 'start', uppercase: false, variant: 'outline'})
			])
		])
	])
])`
	}
];
