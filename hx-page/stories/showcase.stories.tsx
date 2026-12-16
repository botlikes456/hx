import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import React from 'react';
import {
	actions,
	alert,
	badge,
	basic,
	box,
	button,
	buttonBar,
	callout,
	checkbox,
	rc,
	datetime,
	dialog,
	drawer,
	flex,
	grid,
	icon,
	input,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	overlay,
	page,
	pagination,
	panel,
	radio,
	renderPage,
	select,
	separator,
	table,
	tabs,
	textarea,
	toast,
	upload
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
	title: 'Page/Realistic Showcase',
	parameters: {
		layout: 'fullscreen'
	}
};

export default meta;
type Story = StoryObj<typeof meta>;

const uploadFiles = async (files: Array<File>) => files.map((file) => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);
const previewFile = async () => (void 0);

const countryOptions = () => [
	{value: 'us', label: label('United States'), selectedLabel: label('United States')},
	{value: 'de', label: label('Germany'), selectedLabel: label('Germany')},
	{value: 'sg', label: label('Singapore'), selectedLabel: label('Singapore')}
];
const regionOptions = () => [
	{value: 'na', label: 'North America'},
	{value: 'eu', label: 'Europe'},
	{value: 'apac', label: 'Asia Pacific'}
];
const channelOptions = () => [
	{value: 'email', label: 'Email'},
	{value: 'sms', label: 'SMS'},
	{value: 'push', label: 'Push notifications'}
];

export const CustomerOnboarding: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			company: {
				name: 'Analytical Engines Ltd.',
				email: 'ada@analytical.example',
				password: 'correct horse battery staple',
				confirmPassword: 'correct horse battery staple',
				annualRevenue: 1250000,
				contractStart: '2026-02-01T09:00:00',
				address: '12 St James Square, London',
				country: 'us',
				regions: ['na'] as string[],
				locked: false,
				accepted: false,
				channels: ['email'] as string[],
				plan: 'pro',
				billing: 'annual',
				documents: [] as Array<{name: string}>,
				logo: [] as Array<{name: string}>,
				notes: ''
			},
			activeTab: 'company',
			lastAction: 'None'
		}));
		const showOverlay = (handle: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
			context.overlay.show(handle, (boundModel ?? model) as never);
		};
		const closeOverlay = (_event: unknown, _boundModel: unknown, context: HxContext) => {
			findClosestHxOverlayInstance(context)?.hide(() => (void 0));
		};
		const recordAction = (name: string) => () => {
			model.lastAction = name;
		};
		return renderPage(page.flex.vertical({
			gapY: 'md',
			paddingX: 'lg',
			paddingY: 'md',
			$model: model,
			$attrs: {
				'data-testid': 'onboarding-page',
				'data-locked': (m) => String((m as {company?: {locked?: boolean}} | undefined)?.company?.locked ?? false),
				'data-story': 'customer-onboarding'
			},
			$style: {maxWidth: '1180px', margin: '0 auto'},
			$change: {on: ['company.accepted', 'company.locked'], handle: () => 'repaint'}
		}, [
			basic('header', [
				flex.horizontal({gapX: 'sm', alignItems: 'center', justifyContent: 'space-between', wrap: true}, [
					flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
						icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
						basic('h1', ['Customer onboarding'])
					]),
					flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
						badge('Draft', {color: 'warn', variant: 'outline'}),
						badge('Complete', {color: 'success', $visible: {on: 'company.accepted', handle: (_event, m) => Boolean((m as {company?: {accepted?: boolean}}).company?.accepted), default: false}}),
						badge('Incomplete', {color: 'warn', variant: 'outline', $visible: {on: 'company.accepted', handle: (_event, m) => !(m as {company?: {accepted?: boolean}}).company?.accepted, default: true}})
					])
				])
			]),
			callout({
				kind: 'info',
				message: label('Complete the company profile, preferences and documents. Required fields use the native $check/$label wrapper.'),
				border: true,
				borderRadius: 'md',
				$tooltip: 'Onboarding help'
			}),
			callout({
				kind: 'warn',
				message: label('Terms and conditions must be accepted before submitting.'),
				border: true,
				borderRadius: 'md',
				$visible: {
					on: 'company.accepted',
					handle: (_event, m) => !(m as {company?: {accepted?: boolean}}).company?.accepted,
					default: true
				}
			}),
			panel({
				title: label('Onboarding workspace'),
				collapsible: true,
				defaultCollapsed: false,
				bodyColumns: 12,
				bodyGapX: 'md',
				bodyGapY: 'md',
				bodyPaddingX: 'md',
				bodyPaddingT: 'md',
				bodyPaddingB: 'md',
				$header: {$attrs: {'data-story': 'onboarding-panel-header'}},
				$body: {$attrs: {'data-story': 'onboarding-panel-body'}}
			}, [
				tabs({
					contentContainerType: 'grid',
					contentPaddingX: 'md',
					contentPaddingT: 'md',
					contentPaddingB: 'md',
					border: true,
					borderRadius: 'md',
					restoreScroll: true,
					gridColumnSpan: 12,
					content: [
						{
							mark: 'company',
							header: flex.horizontal({gapX: 'xs', alignItems: 'center'}, [icon('house'), label('Company')]),
							body: grid.c12({gapX: 'md', gapY: 'md'}, [
								input({
									$field: 'company.name',
									gridColumnSpan: 6,
									$label: 'Legal name',
									$labelTooltip: {content: 'As shown on the invoice', icon: 'required'},
									placeholder: 'Company name',
									$readonly: {on: 'company.locked', handle: (_event, m) => Boolean((m as {company?: {locked?: boolean}}).company?.locked), default: false},
									$check: {
										handle: (_event, m) => {
											const name = (m as {company?: {name?: string}}).company?.name;
											return name && name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								input.number('@ngd9f2x', {
									$field: 'company.annualRevenue',
									gridColumnSpan: 6,
									$label: 'Annual revenue',
									$labelTooltip: {content: 'Formatted in USD', icon: 'info'},
									prefix: [label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})],
									emitChangeOnBlur: true
								}),
								input({
									$field: 'company.email',
									gridColumnSpan: 6,
									$label: 'Work email',
									placeholder: 'you@company.com',
									$readonly: (m) => Boolean((m as {company?: {locked?: boolean}}).company?.locked),
									$check: {
										handle: (_event, m) => {
											const email = (m as {company?: {email?: string}}).company?.email;
											if (!email) {
												return 'Email is required';
											}
											return email.includes('@') ? (void 0) : 'Enter a valid email';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								input.pwd({
									$field: 'company.password',
									gridColumnSpan: 6,
									$label: 'Password',
									placeholder: 'At least 12 characters',
									$check: {
										handle: (_event, m) => {
											const password = (m as {company?: {password?: string}}).company?.password ?? '';
											return password.length >= 12 ? (void 0) : 'Too short';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								input.pwd({
									$field: 'company.confirmPassword',
									gridColumnSpan: 6,
									$label: 'Confirm password',
									$check: {
										on: ['company.password', 'company.confirmPassword'],
										handle: (_event, m) => {
											const company = (m as {company?: {password?: string; confirmPassword?: string}}).company;
											return company?.password === company?.confirmPassword ? (void 0) : 'Passwords do not match';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								textarea({
									$field: 'company.address',
									gridColumnSpan: 6,
									$label: 'Registered address',
									rows: 2,
									autoRows: 5,
									placeholder: 'Street, city, postal code'
								}),
								select({
									$field: 'company.country',
									options: countryOptions(),
									gridColumnSpan: 4,
									$label: 'Country',
									filter: true,
									clearable: true,
									placeholderKey: label('Choose a country'),
									downIcon: icon('caret-down'),
									popupPosition: 'bottom'
								}),
								mSelect({
									$field: 'company.regions',
									options: regionOptions(),
									gridColumnSpan: 4,
									$label: 'Regions',
									compact: true,
									clearable: true,
									$check: {
										handle: (_event, m) => {
											const regions = (m as {company?: {regions?: string[]}}).company?.regions;
											return regions && regions.length > 0 ? (void 0) : 'Pick at least one region';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								datetime({
									$field: 'company.contractStart',
									valueFormat: 'y-m-dTh:n:s',
									gridColumnSpan: 4,
									$label: 'Contract start',
									clearable: true,
									placeholder: true,
									placeholderKey: label('Pick date and time'),
									calendarIcon: icon('calendar'),
									valueSyncMode: 'immediate',
									firstDayOfWeek: 'mon',
									weekendDays: ['sat', 'sun'],
									$check: {
										handle: (_event, m) => {
											const value = (m as {company?: {contractStart?: string}}).company?.contractStart;
											return value ? (void 0) : 'Contract start is required';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								optionsLabel({
									$field: 'company.country',
									options: countryOptions(),
									gridColumnSpan: 6,
									$label: 'Country summary',
									$labelTooltip: {content: 'Option display text', icon: 'info'}
								})
							])
						},
						{
							mark: 'preferences',
							header: flex.horizontal({gapX: 'xs', alignItems: 'center'}, [icon('info'), label('Preferences')]),
							body: grid.c12({gapX: 'md', gapY: 'md'}, [
								mCheckbox({
									$field: 'company.channels',
									options: channelOptions(),
									direction: 'dir-x',
									lanes: 3,
									gapX: 'sm',
									gridColumnSpan: 12,
									$label: 'Notification channels',
									$check: {
										handle: (_event, m) => {
											const channels = (m as {company?: {channels?: string[]}}).company?.channels;
											return channels && channels.length > 0 ? (void 0) : 'Choose at least one channel';
										}
									},
									alwaysKeepMessageDOM: true
								}),
								mRadio({
									$field: 'company.plan',
									options: [
										{value: 'basic', label: 'Basic'},
										{value: 'pro', label: 'Pro'},
										{value: 'enterprise', label: 'Enterprise'}
									],
									direction: 'dir-x',
									gridColumnSpan: 6,
									$label: 'Plan'
								}),
								radio('Annual billing', {$field: 'company.billing', values: ['annual', 'monthly'], gridColumnSpan: 3, allowUnchecked: true}),
								radio('Monthly billing', {$field: 'company.billing', values: ['monthly', 'annual'], gridColumnSpan: 3}),
								checkbox('I accept the terms and conditions', {
									$field: 'company.accepted',
									gridColumnSpan: 12,
									$label: 'Agreement',
									$labelTooltip: {content: 'Required before submitting', icon: 'required'},
									$check: {
										handle: (_event, m) => ((m as {company?: {accepted?: boolean}}).company?.accepted ? (void 0) : 'You must accept the terms')
									},
									alwaysKeepMessageDOM: true
								}),
								box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 6}, [
									upload({
										$field: 'company.logo',
										variant: 'gallery',
										maxFileCount: 1,
										accept: 'image/*',
										upload: uploadFiles,
										download: downloadFile,
										preview: previewFile,
										thumbnail: previewFile,
										galleryUploadKey: label('Upload logo'),
										$label: 'Company logo'
									})
								]),
								box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 6}, [
									upload({
										$field: 'company.documents',
										variant: 'dnd',
										maxFileCount: 5,
										maxFileSize: 5 * 1024 * 1024,
										accept: ['.pdf', '.png', '.jpg'],
										upload: uploadFiles,
										download: downloadFile,
										dndUploadKey: label('Drop onboarding documents'),
										dndDescKey: label('PDF or images up to 5 MB'),
										$label: 'Documents',
										$check: {
											handle: (_event, m) => {
												const documents = (m as {company?: {documents?: unknown[]}}).company?.documents;
												return documents && documents.length > 0 ? (void 0) : 'Upload at least one document';
											}
										},
										alwaysKeepMessageDOM: true
									})
								])
							])
						},
						{
							mark: 'review',
							header: 'Review',
							body: flex.vertical({gapY: 'sm'}, [
								label('Review the information before submitting.', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
								grid.c12({gapX: 'md', gapY: 'xs'}, [
									label('Company:', {gridColumnSpan: 3}),
									label({$field: 'company.name', gridColumnSpan: 9}),
									label('Email:', {gridColumnSpan: 3}),
									label({$field: 'company.email', gridColumnSpan: 9}),
									label('Revenue:', {gridColumnSpan: 3}),
									label({$field: 'company.annualRevenue', gridColumnSpan: 9, format: 'nf2', valueUseI18N: false}),
									label('Contract start:', {gridColumnSpan: 3}),
									label({$field: 'company.contractStart', gridColumnSpan: 9, format: 'df', valueUseI18N: false})
								]),
								separator({marginY: 'sm'}),
								flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
									button('Lock profile', {$events: {onClick: (_event, m) => { const company = (m as {company?: {locked?: boolean}})?.company; if (company != null) { company.locked = !company.locked; } }}}),
									label('Last action:'),
									label({$field: 'lastAction', color: 'info', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
								])
							])
						}
					]
				})
			]),
			buttonBar({
				leading: [
					button('Help', {
						variant: 'outline',
						$tooltip: 'Open onboarding help drawer',
						$events: {onClick: showOverlay('help')}
					})
				],
				tailing: [
					actions({
						leading: label('More actions'),
						color: 'primary',
						variant: 'outline',
						tailing: [
							button('Preview overlay', {$events: {onClick: showOverlay('previewOverlay')}}),
							button('Show draft toast', {$events: {onClick: (_event, _m, context) => context.overlay.show('onboardingDraftToast', model)}}),
							button('Record draft', {$events: {onClick: recordAction('Draft recorded')}}),
							button('Show info alert', {$events: {onClick: showOverlay('submitInfo')}}),
							button('Tips drawer', {$events: {onClick: showOverlay('tips')}})
						]
					}),
					button('Save draft', {variant: 'ghost', $events: {onClick: recordAction('Draft saved')}}),
					button('Submit onboarding', {
						color: 'primary',
						$disabled: (m) => !(m as {company?: {accepted?: boolean}}).company?.accepted,
						$events: {onClick: showOverlay('submitConfirm')}
					})
				],
				gapX: 'sm',
				paddingX: 'none',
				paddingT: 'sm',
				paddingB: 'sm'
			}),
			rc('footer', {style: {opacity: 0.7, paddingTop: '8px'}}, [
				label('Rendered with the component escape hatch — prefer semantic constructors whenever one exists.')
			]),
			overlay.previewOverlay({
				role: 'dialog',
				width: 'md',
				maxHeight: 'lg',
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				autoGrabFocus: true,
				tabTrap: true,
				zIndex: 1200
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Preview', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					label({$field: 'company.name'}),
					label({$field: 'company.email'}),
					label({$field: 'company.country'}),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
						button('Close', {variant: 'outline', $events: {onClick: closeOverlay}})
					])
				])
			]),
			dialog.help({
				width: 'md',
				maxHeight: 'lg',
				hideOnClickBackdrop: true,
				hideOnEscape: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Onboarding help', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					callout.question({message: 'Required fields are validated by native $check rules; tooltips explain each label.'}),
					label('Need more help? Contact support with your company email.', {color: 'waive'}),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
						button('Got it', {color: 'primary', $events: {onClick: closeOverlay}})
					])
				])
			]),
			drawer.tips({
				position: 'right',
				width: 'sm',
				hideOnEscape: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Tips drawer', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					label('Use the tabs to navigate between company details, preferences and review.'),
					button('Close', {$events: {onClick: closeOverlay}})
				])
			]),
			alert.question.submitConfirm({
				width: 'sm',
				message: label('Submit the onboarding profile now?'),
				yes: (_event, _m, context) => {
					model.lastAction = 'Submitted';
					context.overlay.show('onboardingSubmitToast', model);
				},
				no: () => {
					model.lastAction = 'Submission cancelled';
				}
			}),
			alert.info.submitInfo({message: label('Profile submitted successfully'), confirm: () => { model.lastAction = 'Acknowledged'; }}),
			toast.success.onboardingDraftToast({position: 'bottom-right', message: label('Draft saved successfully')}),
			toast.info.onboardingSubmitToast({position: 'bottom-right', message: label('Profile submitted for review')}),
			toast.error.onboardingErrorToast({position: 'bottom-right', message: label('Submission failed, try again'), dismissDelay: false}),
			toast.warn.onboardingWarnToast({position: 'top-right', message: label('Some document types are not accepted'), dismissDelay: 4000}),
			toast.customToast({ position: 'top-left', type: 'info', message: label('Custom toast with actions'), leadingFooter: button('Undo'), dismissDelay: false}),
			label('Tip: use the Help button to see the drawer template, and More actions → Preview overlay to see the base overlay.', {
				$visible: true,
				paddingX: 'sm',
				paddingY: 'xs',
				color: 'waive',
				opaque: true,
				borderRadius: 'sm'
			})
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

const orderRows = (): Array<OrderRow> => [
	{id: 'SO-2001', customer: 'Ada Lovelace', status: 'Open', total: 1280.5, createdAt: '2026-01-12'},
	{id: 'SO-2002', customer: 'Grace Hopper', status: 'Shipped', total: 640, createdAt: '2026-01-13'},
	{id: 'SO-2003', customer: 'Alan Turing', status: 'Open', total: 2320, createdAt: '2026-01-14'},
	{id: 'SO-2004', customer: 'Katherine Johnson', status: 'Cancelled', total: 99.9, createdAt: '2026-01-15'},
	{id: 'SO-2005', customer: 'Edsger Dijkstra', status: 'Shipped', total: 1499, createdAt: '2026-01-16'},
	{id: 'SO-2006', customer: 'Margaret Hamilton', status: 'Open', total: 780, createdAt: '2026-01-17'},
	{id: 'SO-2007', customer: 'Barbara Liskov', status: 'Shipped', total: 2100, createdAt: '2026-01-18'},
	{id: 'SO-2008', customer: 'Donald Knuth', status: 'Open', total: 560, createdAt: '2026-01-19'}
];

const statusOptions = () => [
	{value: 'Open', label: label('Open')},
	{value: 'Shipped', label: label('Shipped')},
	{value: 'Cancelled', label: label('Cancelled')}
];

const prepareOrders = <E extends object>(_m: unknown, criteria: {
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
		rows = rows.filter((row) => row.customer.toLowerCase().includes(token) || row.id.toLowerCase().includes(token) || row.status.toLowerCase().includes(token));
	}
	(criteria.filter ?? []).forEach((entry) => {
		if (entry.value == null || entry.value === '' || entry.method === 'not-match' || entry.method === 'not-between') {
			return;
		}
		if (entry.key === 'total') {
			const interval = Array.isArray(entry.value) ? entry.value : [entry.value, entry.value];
			const low = Number(interval[0]);
			const high = Number(interval[1] ?? interval[0]);
			rows = rows.filter((row) => (Number.isNaN(low) || row.total >= low) && (Number.isNaN(high) || row.total <= high));
			return;
		}
		const values = Array.isArray(entry.value) ? entry.value : [entry.value];
		rows = rows.filter((row) => values.some((value) => asText((row as unknown as Record<string, unknown>)[entry.key]).includes(asText(value))));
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
		const pageSize = criteria.pagination.pageSize ?? 5;
		criteria.pagination.pageSize = pageSize;
		criteria.pagination.totalItems = rows.length;
		criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
		const pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
		criteria.pagination.pageNumber = pageNumber;
		rows = rows.slice((pageNumber - 1) * pageSize, pageNumber * pageSize);
	}
	return rows as Array<E>;
};

export const OrderWorkbench: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			orders: orderRows(),
			paging: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8},
			browsePaging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 40},
			filterStatus: 'Open',
			selectedStatus: '',
			locked: false
		}));
		const closeClosest = (_event: unknown, _model: unknown, context: HxContext) => {
			findClosestHxOverlayInstance(context)?.hide(() => (void 0));
		};
		return renderPage(page.grid.c12({
			gapX: 'md',
			gapY: 'md',
			paddingX: 'lg',
			paddingY: 'md',
			$model: model,
			$style: {maxWidth: '1280px', margin: '0 auto'},
			$attrs: {'data-story': 'order-workbench'}
		}, [
			basic('header', [
				flex.horizontal({gapX: 'sm', alignItems: 'center', justifyContent: 'space-between', wrap: true}, [
					flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
						icon('filter', {marginR: 4, $style: {color: '#ff8800'}}),
						basic('h1', ['Order operations workbench'])
					]),
					flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
						badge('Live', {color: 'success'}),
						badge('8 orders', {color: 'info', variant: 'outline'})
					])
				])
			]),
			callout({
				kind: 'info',
				message: label('Operate on orders with native table criteria, row actions, overlays, and toast feedback.'),
				border: true,
				borderRadius: 'md',
				gridColumnSpan: 12
			}),
			panel({
				title: label('Orders'),
				collapsible: true,
				bodyColumns: 12,
				bodyGapX: 'md',
				bodyGapY: 'md',
				gridColumnSpan: 12
			}, [
				table({
					$field: 'orders',
					rowIndex: true,
					columnGridLines: true,
					rowGridLines: true,
					stripeRow: true,
					scrollHeight: 360,
					gridColumnSpan: 12,
					headers: [
						{title: label('Order'), width: 120},
						{title: 'Customer', width: 200},
						{title: 'Status', width: 120},
						{title: 'Total', width: 120},
						{title: 'Created', width: 140},
						{title: 'Actions', width: 130}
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
									button('Edit', {$events: {onClick: (_event, row, context) => context.overlay.show('orderEdit', row as never)}}),
									button('View', {$events: {onClick: (_event, row, context) => context.overlay.show('orderDetails', row as never)}}),
									button('Delete', {color: 'danger', $events: {onClick: (_event, row, context) => context.overlay.show('orderDelete', row as never)}})
								]
							})
						}
					],
					pagination: {
						$field: 'paging',
						allowedPageSizes: [5, 8],
						showPageSize: true,
						keepPageNumberWhenSizeChange: true,
						loading: 'none',
						ofTotalPagesKey: label('/'),
						perPageKey: label('/ page'),
						totalItemsKey1: label('Total'),
						totalItemsKey2: label('orders'),
						totalCommaKey: label(',')
					},
					buttons: {
						addInlineRow: () => ({id: `SO-${Date.now()}`, customer: 'New customer', status: 'Open', total: 0, createdAt: '2026-02-01'}),
						removeAllRows: true,
						removeSelectedRows: false,
						removeRenderedRows: false,
						custom: label('Rows are prepared client-side by renderPrepare')
					},
					sortColumns: [
						{key: 'customer', text: label('Customer'), defaultMethod: 'asc'},
						{key: 'total', text: label('Total')},
						{key: 'createdAt', text: label('Created')}
					],
					filterColumns: [
						{key: 'customer', text: label('Customer'), type: 'words', defaultMethod: 'match'},
						{key: 'status', text: 'Status', type: 'select', defaultMethod: 'match', options: statusOptions()},
						{key: 'total', text: label('Total'), type: 'range', defaultMethod: 'between'}
					],
					fuzzyFilter: 'change',
					fuzzyPlaceholderKey: label('Search orders'),
					renderPrepare: prepareOrders as never,
					onCriteriaChanged: async () => (void 0),
					footerLayout: 'page-end',
					acrossPagesRemoveQueue: true,
					$label: 'Order table',
					$check: {handle: () => (void 0)},
					alwaysKeepMessageDOM: false
				})
			]),
			grid.c12({gapX: 'md', gapY: 'md', gridColumnSpan: 12}, [
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 6}, [
					label('Quick status filter', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
					select({
						$field: 'filterStatus',
						options: statusOptions(),
						$label: 'Status',
						clearable: true,
						filter: true,
						$attrs: {'data-story': 'status-filter'}
					}),
					optionsLabel({
						$field: 'filterStatus',
						options: statusOptions(),
						$label: 'Selected status',
						$labelTooltip: {content: 'Rendered by HxOptionsLabel', icon: 'info'}
					}),
					separator({marginY: 'sm'}),
					flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
						button('Lock selection', {
							variant: 'outline',
							$events: {onClick: (_event, m) => { const target = m as {locked?: boolean}; target.locked = !target.locked; }}
						}),
						checkbox('Selection locked', {$field: 'locked', $disabled: false}),
						label('Use More actions to review the order workflow.', {color: 'waive'})
					])
				]),
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md', gridColumnSpan: 6}, [
					label('Audit pagination', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
					pagination({
						$field: 'browsePaging',
						allowedPageSizes: [10, 20, 40],
						showPageSize: true,
						loading: 'start',
						ofTotalPagesKey: label('of'),
						perPageKey: label('/ page'),
						totalItemsKey1: label('Total'),
						totalItemsKey2: label('audit entries'),
						totalCommaKey: label(','),
						onPageNumberChange: async () => (void 0),
						onPageSizeChange: async () => (void 0),
						onPageChanged: async () => (void 0),
						$attrs: {'data-story': 'audit-pagination'}
					}),
					separator({marginY: 'sm'}),
					actions({
						leading: label('Workbench actions'),
						color: 'success',
						variant: 'solid',
						tailing: [
							button('Refresh', {$events: {onClick: (_event, _m, context) => context.overlay.show('workbenchRefreshToast', model)}}),
							button('Export', {$events: {onClick: (_event, _m, context) => context.overlay.show('export', model)}}),
							button('Instructions', {$events: {onClick: (_event, _m, context) => context.overlay.show('instructions', model)}})
						]
					})
				])
			]),
			buttonBar({
				gridColumnSpan: 12,
				leading: [
					button('Back to onboarding', {variant: 'ghost'})
				],
				tailing: [
					button('Cancel', {variant: 'outline'}),
					button('Apply changes', {
						color: 'primary',
						$events: {onClick: (_event, _m, context) => context.overlay.show('workbenchSavedToast', model)}
					})
				]
			}),
			dialog.orderEdit({
				width: 'md',
				maxHeight: 'lg',
				hideOnClickBackdrop: true,
				hideOnEscape: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Edit order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					grid.c12({gapX: 'md', gapY: 'sm'}, [
						input({$field: 'customer', gridColumnSpan: 12, $label: 'Customer'}),
						select({$field: 'status', options: statusOptions(), gridColumnSpan: 6, $label: 'Status'}),
						input.number('@ngd8f2x', {$field: 'total', gridColumnSpan: 6, $label: 'Total'}),
						input({$field: 'createdAt', gridColumnSpan: 12, $label: 'Created at'})
					]),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
						button('Cancel', {variant: 'ghost', $events: {onClick: closeClosest}}),
						button('Save', {color: 'primary', $events: {onClick: closeClosest}})
					])
				])
			]),
			drawer.orderDetails({
				position: 'right',
				width: 'sm',
				hideOnEscape: true,
				hideOnClickBackdrop: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Order details', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					label('Order:'),
					label({$field: 'id'}),
					label('Customer:'),
					label({$field: 'customer'}),
					label('Status:'),
					badge({$field: 'status', color: 'info', variant: 'outline'}),
					textarea({$field: 'customer', $label: 'Notes'}),
					button('Close', {$events: {onClick: closeClosest}})
				])
			]),
			overlay.export({
				role: 'dialog',
				width: 'sm',
				maxHeight: 'md',
				hideOnClickBackdrop: true,
				hideOnEscape: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Export orders', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					label('Export the filtered orders to CSV using the native table criteria.'),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
						button('Cancel', {variant: 'ghost', $events: {onClick: closeClosest}}),
						button('Export', {color: 'primary', $events: {onClick: closeClosest}})
					])
				])
			]),
			dialog.instructions({
				width: 'md',
				hideOnEscape: true,
				hideOnClickBackdrop: true
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Workbench instructions', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					callout.question({message: 'Use sort, filter and fuzzy search in the toolbar; open row actions for edit, details and delete.'}),
					button('Close', {$events: {onClick: closeClosest}})
				])
			]),
			alert.question.orderDelete({
				width: 'sm',
				message: flex.vertical({gapY: 'xs'}, [
					label('Delete this order?'),
					label({$field: 'id', color: 'danger', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
				]),
				yes: (_event, _row, context) => {
					context.overlay.show('workbenchDeletedToast', model);
				}
			}),
			alert.info.exportedAlert({message: label('Export completed'), confirm: () => (void 0)}),
			toast.success.workbenchSavedToast({position: 'bottom-right', message: label('Changes applied')}),
			toast.info.workbenchRefreshToast({position: 'top-right', message: label('Orders refreshed')}),
			toast.warn.workbenchDeletedToast({position: 'bottom-right', message: label('Order deleted'), dismissDelay: 3000}),
			toast.error.workbenchFailedToast({position: 'bottom-right', message: label('Could not delete order'), dismissDelay: false})
		]));
	}
};
