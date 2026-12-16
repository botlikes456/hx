import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {
	actions,
	button,
	buttonBar,
	input,
	label,
	page,
	pagination,
	panel,
	renderRoot,
	table,
	tabs,
	validatePage
} from '../src';

afterEach(cleanup);

describe('actions node', () => {
	it('opens the popup and runs page action handlers with model context', async () => {
		const model = ERO.reactive({count: 1});
		let receivedModel: unknown;
		const onEdit = vi.fn((_event: unknown, boundModel: unknown) => {
			receivedModel = boundModel;
		});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			actions({
				leading: label('Actions'),
				tailing: [
					button('Edit', {$events: {onClick: onEdit}}),
					[button('Delete', {color: 'danger'}), button('Archive')]
				],
				color: 'success',
				variant: 'outline',
				justifyContent: 'start',
				alignItems: 'center',
				alignContent: 'stretch',
				gapX: 'sm',
				gapY: 'xs',
				popupPosition: 'bottom',
				popupAlignTo: 'left',
				zIndex: 80,
				gapToEdge: 3,
				$attrs: {'data-testid': 'actions'},
				$style: {minHeight: '10px'}
			})
		])));
		const root = screen.getByTestId('actions');
		expect(root.hasAttribute('data-hx-actions')).toBe(true);
		expect(root.getAttribute('data-hx-justify-content')).toBe('start');
		expect(root.getAttribute('data-hx-align-items')).toBe('center');
		expect(root.getAttribute('data-hx-align-content')).toBe('stretch');
		expect(root.getAttribute('data-hx-cell-gap-x')).toBe('sm');
		expect(root.getAttribute('data-hx-cell-gap-y')).toBe('xs');
		expect((root as HTMLElement).style.minHeight).toBe('10px');
		const trigger = container.querySelector('[data-hx-actions] button') as HTMLButtonElement;
		expect(trigger.getAttribute('data-hx-button-variant')).toBe('outline');
		expect(trigger.getAttribute('data-hx-color')).toBe('success');
		expect(screen.getByText('Actions')).toBeTruthy();
		fireEvent.click(screen.getByText('Actions'));
		await waitFor(() => expect(document.querySelector('[data-hx-actions-options]')).not.toBeNull());
		expect(document.querySelectorAll('[data-hx-actions-options] [data-hx-separator]')).toHaveLength(1);
		const edit = screen.getByText('Edit');
		fireEvent.click(edit);
		expect(onEdit).toHaveBeenCalledTimes(1);
		expect((receivedModel as {count?: number}).count).toBe(1);
	});

	it('supports the default icon trigger, button leading, disabled and visible states', async () => {
		const first = render(renderRoot(page.flex.vertical([
			actions({tailing: button('Edit')})
		])));
		expect(first.container.querySelector('button[data-hx-button-svg-icon]')).not.toBeNull();
		cleanup();
		const second = render(renderRoot(page.flex.vertical([
			actions({leading: button('Menu'), tailing: button('Edit'), $disabled: true}),
			actions({leading: 'Hidden', tailing: button('Edit'), $visible: false})
		])));
		const trigger = screen.getByText('Menu').closest('button') as HTMLButtonElement;
		expect(trigger.disabled).toBe(true);
		const roots = [...second.container.querySelectorAll('[data-hx-actions]')] as HTMLElement[];
		expect(roots[0].getAttribute('data-hx-disabled')).toBe('');
		expect(roots[1].getAttribute('data-hx-visible')).toBe('no');
	});
});

describe('button-bar node', () => {
	it('aligns leading/tailing groups, applies gaps and compact defaults', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			buttonBar({
				leading: [button('Back')],
				tailing: [button('Next')],
				gapX: 'sm',
				gapY: 'xs',
				$attrs: {'data-testid': 'bar'}
			}),
			buttonBar.compact({
				leading: button('Cancel'),
				tailing: button('Save'),
				$attrs: {'data-testid': 'compact-bar'}
			}),
			buttonBar({leading: button('Only leading')}),
			buttonBar({tailing: button('Only tailing')})
		])));
		const bar = screen.getByTestId('bar');
		expect(bar.hasAttribute('data-hx-button-bar')).toBe(true);
		expect(bar.getAttribute('data-hx-justify-content')).toBe('space-between');
		expect(bar.getAttribute('data-hx-padding-x')).toBe('lg');
		const groups = bar.querySelectorAll(':scope > [data-hx-flex]');
		expect(groups).toHaveLength(2);
		groups.forEach((group) => {
			expect(group.getAttribute('data-hx-cell-gap-x')).toBe('sm');
			expect(group.getAttribute('data-hx-cell-gap-y')).toBe('xs');
		});
		const compact = screen.getByTestId('compact-bar');
		expect(compact.getAttribute('data-hx-padding-x')).toBe('none');
		expect(compact.getAttribute('data-hx-padding-t')).toBe('none');
		expect(compact.getAttribute('data-hx-padding-b')).toBe('none');
		const bars = [...container.querySelectorAll('[data-hx-button-bar]')];
		expect(bars[2].getAttribute('data-hx-justify-content')).toBe('start');
		expect(bars[3].getAttribute('data-hx-justify-content')).toBe('end');
	});

	it('inherits the model for page children and rejects invalid compact/direction', () => {
		const model = ERO.reactive({name: 'Ada'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			buttonBar({leading: [label({$field: 'name'})], $attrs: {'data-testid': 'bar-model'}})
		])));
		expect(screen.getByTestId('bar-model').textContent).toBe('Ada');
		expect(container.querySelector('[data-hx-button-bar]')).toBeTruthy();
		const bad = validatePage({$nodeType: '$hx-button-bar', compact: 'yes', direction: 'diag'}).result();
		expect(bad.valid).toBe(false);
		expect(bad.errors.map((error) => error.message)).toEqual([
			'Property[direction] must be one of dir-x, dir-y.',
			'Property[compact] must be a boolean.'
		]);
	});
});

describe('pagination node', () => {
	it('renders page info, navigates pages, changes size and handles callbacks', async () => {
		const model = ERO.reactive({pageNumber: 1, pageSize: 20, totalPages: 5, totalItems: 100});
		const onPageNumberChange = vi.fn(async (_model: unknown, _data: {pageNumber: number}) => {
			void _model;
			void _data;
		});
		const onPageSizeChange = vi.fn(async (_model: unknown, _data: {pageSize: number}) => {
			void _model;
			void _data;
		});
		const onPageChanged = vi.fn(async () => (void 0));
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			pagination({
				$field: '',
				allowedPageSizes: [20, 50],
				showPageSize: true,
				onPageNumberChange,
				onPageSizeChange,
				onPageChanged,
				loading: 'end',
				ofTotalPagesKey: label('of'),
				perPageKey: label('/ page'),
				totalItemsKey1: label('Total'),
				totalItemsKey2: label('items'),
				totalCommaKey: label(','),
				alignContent: 'center',
				gapX: 'sm',
				$attrs: {'data-testid': 'pagination'}
			})
		])));
		const root = screen.getByTestId('pagination');
		expect(root.hasAttribute('data-hx-pagination')).toBe(true);
		expect(root.getAttribute('data-hx-pagination-loading-position')).toBe('end');
		expect(root.getAttribute('data-hx-align-content')).toBe('center');
		expect(root.getAttribute('data-hx-cell-gap-x')).toBe('sm');
		await waitFor(() => expect(container.querySelector('[data-hx-label][data-hx-pagination-page-number]')?.textContent).toBe('1'));
		expect(container.textContent).toContain('Total');
		expect(container.textContent).toContain('items');
		expect(container.textContent).toContain('/ page');
		expect(container.querySelector('[data-hx-pagination-loading] svg')).not.toBeNull();
		fireEvent.click(container.querySelector('[data-hx-pagination-next-page]') as HTMLElement);
		await waitFor(() => expect(onPageNumberChange).toHaveBeenCalledTimes(1));
		expect(onPageNumberChange.mock.calls[0][1].pageNumber).toBe(2);
		await waitFor(() => expect(model.pageNumber).toBe(2));
		await waitFor(() => expect(onPageChanged).toHaveBeenCalledTimes(1));
		fireEvent.click(container.querySelector('[data-hx-pagination-previous-page]') as HTMLElement);
		await waitFor(() => expect(model.pageNumber).toBe(1));
		const selects = container.querySelectorAll<HTMLElement>('[data-hx-select]');
		expect(selects).toHaveLength(2);
		fireEvent.click(selects[1]);
		const option50 = await screen.findByText('50');
		fireEvent.click(option50);
		await waitFor(() => expect(model.pageSize).toBe(50));
		expect(onPageSizeChange).toHaveBeenCalled();
	});

	it('supports custom read/write, nested field, rollback, hidden/disabled and tooltip', async () => {
		const model = ERO.reactive({current: 1, size: 20, pages: 5});
		const write = vi.fn();
		const onPageNumberChange = vi.fn(async () => {
			throw new Error('nope');
		});
		const {container} = render(renderRoot(page.flex.vertical([
			pagination({
				$model: model,
				read: (_m, value) => {
					const source = value as {current: number; size: number; pages: number};
					return {pageNumber: source.current, pageSize: source.size, totalPages: source.pages};
				},
				write,
				onPageNumberChange,
				$visible: false,
				$tooltip: 'Paging'
			})
		])));
		const root = container.querySelector('[data-hx-pagination]') as HTMLElement;
		expect(root.getAttribute('data-hx-visible')).toBe('no');
		expect(root.getAttribute('data-hx-tooltip-podium')).toBe('');
		fireEvent.click(container.querySelector('[data-hx-pagination-next-page]') as HTMLElement);
		await waitFor(() => expect(onPageNumberChange).toHaveBeenCalledTimes(1));
		await waitFor(() => expect(container.querySelector('[data-hx-label][data-hx-pagination-page-number]')?.textContent).toBe('1'));
		expect(write).not.toHaveBeenCalled();
		cleanup();
		const nested = ERO.reactive({paging: {pageNumber: 1, pageSize: 20, totalPages: 5}});
		const second = render(renderRoot(page.flex.vertical({$model: nested}, [
			pagination({$field: 'paging'})
		])));
		fireEvent.click(second.container.querySelector('[data-hx-pagination-next-page]') as HTMLElement);
		await waitFor(() => expect(nested.paging.pageNumber).toBe(2));
	});
});

describe('panel node', () => {
	it('renders header/body options, DOM groups, collapsible behavior and model propagation', () => {
		const model = ERO.reactive({user: {name: 'Ada'}});
		let headerClicked = 0;
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			panel({
				title: label('Details'),
				collapsible: true,
				defaultCollapsed: false,
				headerJustifyContent: 'start',
				headerAlignItems: 'center',
				headerAlignContent: 'stretch',
				headerGapX: 'xs',
				headerGapY: 'xs',
				headerPaddingX: 'sm',
				headerPaddingT: 'xs',
				headerPaddingB: 'xs',
				$header: {
					$attrs: {'data-testid': 'panel-header'},
					$style: {minHeight: '2px'},
					$events: {onClick: () => { headerClicked += 1; }}
				},
				bodyColumns: 16,
				bodyJustifyItems: 'center',
				bodyJustifyContent: 'start',
				bodyAlignItems: 'center',
				bodyAlignContent: 'stretch',
				bodyGapX: 'sm',
				bodyGapY: 'xs',
				bodyPaddingX: 'sm',
				bodyPaddingT: 'xs',
				bodyPaddingB: 'xs',
				$body: {
					$attrs: {'data-testid': 'panel-body'},
					$style: {minHeight: '3px'},
					$events: {onClick: () => (void 0)}
				},
				restoreScroll: true,
				$field: 'user',
				$attrs: {'data-testid': 'panel'}
			}, [input({$field: 'name'})])
		])));
		const panelRoot = screen.getByTestId('panel');
		expect(panelRoot.hasAttribute('data-hx-panel')).toBe(true);
		expect(panelRoot.getAttribute('data-hx-model-path')).toBe('user');
		const header = screen.getByTestId('panel-header');
		expect(header.hasAttribute('data-hx-panel-header')).toBe(true);
		expect(header.getAttribute('data-hx-justify-content')).toBe('start');
		expect(header.getAttribute('data-hx-align-items')).toBe('center');
		expect(header.getAttribute('data-hx-padding-x')).toBe('sm');
		expect((header as HTMLElement).style.minHeight).toBe('2px');
		expect(header.textContent).toContain('Details');
		fireEvent.click(header);
		expect(headerClicked).toBe(1);
		const body = screen.getByTestId('panel-body');
		expect(body.hasAttribute('data-hx-panel-body')).toBe(true);
		expect(body.getAttribute('data-hx-grid-columns')).toBe('16');
		expect(body.getAttribute('data-hx-justify-items')).toBe('center');
		expect(body.getAttribute('data-hx-cell-gap-x')).toBe('sm');
		expect((body as HTMLElement).style.minHeight).toBe('3px');
		expect((container.querySelector('input') as HTMLInputElement).value).toBe('Ada');
		const collapseButton = container.querySelector('[data-hx-panel-collapse-button]') as HTMLElement;
		fireEvent.click(collapseButton);
		expect(panelRoot.hasAttribute('data-hx-panel-collapsed')).toBe(true);
		fireEvent.click(collapseButton);
		expect(panelRoot.hasAttribute('data-hx-panel-collapsed')).toBe(false);
	});

	it('starts collapsed when defaultCollapsed is set and renders tooltip/common attrs', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			panel({title: 'Collapsed', collapsible: true, defaultCollapsed: true, $tooltip: 'Panel tip', paddingX: 'sm'}, [label('Body')])
		])));
		const root = container.querySelector('[data-hx-panel]') as HTMLElement;
		expect(root.hasAttribute('data-hx-panel-collapsed')).toBe(true);
		expect(root.getAttribute('data-hx-padding-x')).toBe('sm');
		expect(root.getAttribute('data-hx-tooltip-podium')).toBe('');
	});

	it('creates an empty panel when called without arguments', () => {
		expect(panel()).toEqual({$nodeType: '$hx-panel'});
	});
});

describe('tabs node', () => {
	it('renders page content headers/bodies, switches tabs and handles disabled/hidden tabs', () => {
		const model = ERO.reactive({user: {name: 'Ada'}});
		const {container} = render(renderRoot(page.flex.vertical({$model: model, $field: 'user'}, [
			tabs({
				content: [
					{mark: 'first', header: label('First'), body: label({$field: 'name'}), defaultActive: true},
					{mark: 'second', header: 'Second', body: input({$field: 'name'})},
					{mark: 'disabled', header: 'Disabled', body: 'Disabled body', $disabled: true},
					{mark: 'hidden', header: 'Hidden', body: 'Hidden body', $visible: false}
				],
				contentPaddingX: 'sm',
				contentPaddingT: 'xs',
				contentPaddingB: 'xs',
				contentContainerType: 'flex',
				border: true,
				borderRadius: 'md',
				restoreScroll: true,
				$attrs: {'data-testid': 'tabs'}
			})
		])));
		const tabsRoot = screen.getByTestId('tabs');
		expect(tabsRoot.hasAttribute('data-hx-tabs')).toBe(true);
		expect(tabsRoot.getAttribute('data-hx-tabs')).toBe('');
		const headers = [...container.querySelectorAll<HTMLElement>('[data-hx-tab-header]')];
		const bodies = [...container.querySelectorAll<HTMLElement>('[data-hx-tab-body]')];
		expect(headers).toHaveLength(4);
		expect(headers[0].hasAttribute('data-hx-tab-active')).toBe(true);
		expect(bodies[0].hasAttribute('data-hx-flex')).toBe(true);
		expect(bodies[0].textContent).toContain('Ada');
		expect(headers[2].getAttribute('data-hx-disabled')).toBe('');
		expect(headers[3].getAttribute('data-hx-visible')).toBe('no');
		fireEvent.click(headers[1]);
		expect(headers[1].hasAttribute('data-hx-tab-active')).toBe(true);
		expect(bodies[1].hasAttribute('data-hx-tab-active')).toBe(true);
		expect((bodies[1].querySelector('input') as HTMLInputElement).value).toBe('Ada');
		fireEvent.click(headers[2]);
		expect(headers[1].hasAttribute('data-hx-tab-active')).toBe(true);
		fireEvent.click(headers[3]);
		expect(headers[1].hasAttribute('data-hx-tab-active')).toBe(true);
	});

	it('supports block/grid containers, border props and validation of tab descriptors', () => {
		const block = render(renderRoot(page.flex.vertical([
			tabs({content: [{mark: 'a', header: 'A', body: 'Body'}], contentContainerType: 'block'})
		])));
		const blockBody = block.container.querySelector('[data-hx-tab-body]') as HTMLElement;
		expect(blockBody.hasAttribute('data-hx-grid')).toBe(false);
		expect(blockBody.hasAttribute('data-hx-flex')).toBe(false);
		const grid = render(renderRoot(page.flex.vertical([
			tabs({content: [{mark: 'a', header: 'A', body: 'Body'}], border: true, borderRadius: 'sm'})
		])));
		expect(grid.container.querySelector('[data-hx-border]')?.getAttribute('data-hx-border')).toBe('');
		expect(grid.container.querySelector('[data-hx-border-radius]')?.getAttribute('data-hx-border-radius')).toBe('sm');
		const bad = validatePage({$nodeType: '$hx-tabs', content: []}).result();
		expect(bad.valid).toBe(false);
		expect(bad.errors[0].message).toContain('content');
	});
});

describe('table node', () => {
	it('does not let table header titles inherit the table model', () => {
		const result = validatePage({
			$nodeType: '$hx-table',
			$model: {},
			$field: 'rows',
			headers: [{title: input({$field: 'name'})}],
			columns: [{content: label('Cell')}]
		}).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message)).toContain('Property[$model] is required.');
	});

	it('renders page content cells/headers, row index, style attrs and row model', async () => {
		const model = ERO.reactive({rows: [{name: 'Ada', age: 36}, {name: 'Grace', age: 40}]});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			table({
				$field: 'rows',
				columnGridLines: true,
				rowGridLines: true,
				stripeRow: true,
				scrollHeight: 200,
				rowIndex: true,
				rowIndexMinWidth: 40,
				rowIndexMaxWidth: 48,
				headers: [
					{title: label('Name'), width: 160, minWidth: 80, maxWidth: 200, indent: 'sm'},
					{title: label('Age'), width: 80}
				],
				columns: [
					{content: label({$field: 'name'}), indent: 'sm'},
					{content: label({$field: 'age'})}
				],
				$attrs: {'data-testid': 'table'}
			})
		])));
		const root = screen.getByTestId('table');
		expect(root.hasAttribute('data-hx-table')).toBe(true);
		await waitFor(() => expect(container.querySelectorAll('[data-hx-table-body-cell]').length).toBeGreaterThanOrEqual(6));
		expect([...container.querySelectorAll('[data-hx-table-header-cell]')].map((el) => el.textContent).join(' ')).toContain('Name');
		expect(container.textContent).toContain('Ada');
		expect(container.textContent).toContain('36');
		expect(container.textContent).toContain('Grace');
		expect(container.querySelectorAll('[data-hx-table-row-index-label]')).toHaveLength(2);
		const cells = container.querySelectorAll('[data-hx-table-body-cell]');
		expect(cells[0].hasAttribute('data-hx-table-cell-column-grid-line')).toBe(true);
		expect(cells[0].hasAttribute('data-hx-table-cell-stripe-row')).toBe(true);
		const content = container.querySelector('[data-hx-table-content]') as HTMLElement;
		expect(content.getAttribute('data-hx-table-content-v-scroll')).toBe('');
		expect(content.style.maxHeight).toBe('200px');
	});

	it('supports function columns, pagination, sort/filter/fuzzy toolbar, buttons, renderPrepare and callbacks', async () => {
		const model = ERO.reactive({
			rows: [
				{name: 'Ada', age: 36},
				{name: 'Grace', age: 40},
				{name: 'Linus', age: 42}
			],
			paging: {pageNumber: 1, pageSize: 2, totalPages: 2, totalItems: 3}
		});
		const onCriteriaChanged = vi.fn(async () => (void 0));
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			table({
				$field: 'rows',
				headers: [{title: 'Name'}, {title: 'Age'}],
				columns: () => [
					{content: label({$field: 'name'})},
					{content: label({$field: 'age'})}
				],
				pagination: {
					$field: 'paging',
					allowedPageSizes: [2, 5],
					showPageSize: true,
					keepPageNumberWhenSizeChange: true,
					loading: 'start',
					ofTotalPagesKey: label('of'),
					perPageKey: label('/ page'),
					totalItemsKey1: label('Total'),
					totalItemsKey2: label('items'),
					totalCommaKey: label(',')
				},
				buttons: {
					addInlineRow: true,
					removeSelectedRows: true,
					removeRenderedRows: true,
					removeAllRows: true,
					custom: label('Custom buttons'),
					addInlineRowKey: label('Add row'),
					removeSelectedRowsKey: label('Remove selected'),
					removeRenderedRowsKey: label('Remove rendered'),
					removeAllRowsKey: label('Remove all')
				},
				sortColumns: [{key: 'name', text: label('Name'), defaultMethod: 'asc'}],
				filterColumns: [
					{key: 'name', text: label('Name'), type: 'words', defaultMethod: 'match', defaultValue: 'A'},
					{key: 'age', text: 'Age', type: 'select', options: [{value: 36, label: '36'}], defaultMethod: 'match', defaultValue: 36}
				],
				fuzzyFilter: 'change',
				onCriteriaChanged,
				renderPrepare: (() => model.rows) as never,
				footerLayout: 'page-end',
				acrossPagesRemoveQueue: true,
				nestedRowHover: true,
				nestedRowIndependentHover: true,
				ignoreHeaders: false,
				renderAsForm: false,
				sortPopupZIndex: 60,
				sortPopupGapToEdge: 4,
				filterPopupZIndex: 60,
				filterPopupGapToEdge: 4,
				noDataKey: label('No data'),
				fuzzyPlaceholderKey: label('Search'),
				noSortColumnKey: label('No sort'),
				addToSortKey: label('Add sort'),
				noMoreSortColumnKey: label('No more sort'),
				sortPopupConfirmKey: label('Apply'),
				sortPopupCancelKey: label('Discard'),
				sortPopupClearKey: label('Clear'),
				filterMatchKey: label('Match'),
				filterNotMatchKey: label('Not match'),
				filterBetweenKey: label('Between'),
				filterNotBetweenKey: label('Not between'),
				noFilterColumnKey: label('No filter'),
				filterMatchPlaceholderKey: label('Value'),
				addToFilterKey: label('Add filter'),
				noMoreFilterColumnKey: label('No more filter'),
				filterPopupConfirmKey: label('Apply'),
				filterPopupCancelKey: label('Discard'),
				filterPopupClearKey: label('Clear'),
				clearCriteriaKey: label('Clear all'),
				$label: 'Orders',
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkMsg: {$attrs: {'data-testid': 'table-check-msg'}},
				$attrs: {'data-testid': 'orders-table'}
			})
		])));
		expect(screen.getByTestId('orders-table').hasAttribute('data-hx-table')).toBe(true);
		await waitFor(() => expect(container.querySelectorAll('[data-hx-table-body-cell]').length).toBeGreaterThan(0));
		expect(container.querySelector('[data-hx-table-toolbar-button="sort"]')).not.toBeNull();
		expect(container.querySelector('[data-hx-table-toolbar-button="filter"]')).not.toBeNull();
		expect(container.querySelector('[data-hx-table-toolbar] input')).not.toBeNull();
		expect(container.querySelector('[data-hx-table-footer]')?.textContent).toContain('Custom buttons');
		expect(container.textContent).toContain('Add row');
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('table-check-msg')).toBeTruthy();
		const next = container.querySelector('[data-hx-pagination-next-page]') as HTMLElement;
		expect(next).not.toBeNull();
		fireEvent.click(next);
		await waitFor(() => expect(onCriteriaChanged).toHaveBeenCalled());
	});
});

describe('table nested pagination validation', () => {
	it('rejects invalid allowedPageSizes entries', () => {
		const result = validatePage({
			$nodeType: '$hx-table',
			$model: {},
			$field: 'rows',
			headers: [{title: 'Name'}],
			columns: [{content: 'Ada'}],
			pagination: {allowedPageSizes: [0, Number.NaN]}
		}).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message)).toContain(
			'Property[pagination.allowedPageSizes] must be a non-empty array of positive numbers.'
		);
	});
});

describe('table sort/filter label validation context', () => {
	it('does not let sort/filter labels inherit the table model', () => {
		const result = validatePage({
			$nodeType: '$hx-table',
			$model: {},
			$field: 'rows',
			headers: [{title: 'Name'}],
			columns: [{content: label('Cell')}],
			sortColumns: [{key: 'name', text: input({$field: 'name'})}],
			filterColumns: [{key: 'name', type: 'words', text: input({$field: 'name'})}]
		}).result();
		expect(result.valid).toBe(false);
		expect(result.errors.filter((error) => error.message === 'Property[$model] is required.')).toHaveLength(2);
	});
});
