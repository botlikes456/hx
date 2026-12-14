import {describe, expect, it} from 'vitest';
import {button, component, flex, grid, page} from '../src';

describe('constructors', () => {
	it('creates a vertical flex page', () => {
		expect(page.flex.vertical({gapY: 'md'}, [button('Save')])).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			attrs: {'data-hx-page': ''},
			children: [{type: '$hx-button', text: 'Save'}],
			gapY: 'md'
		});
	});

	it('creates a horizontal flex page', () => {
		expect(page.flex.horizontal({gapX: 'sm', wrap: true}, [button('Save')])).toEqual({
			type: '$hx-flex',
			direction: 'dir-x',
			attrs: {'data-hx-page': ''},
			children: [{type: '$hx-button', text: 'Save'}],
			gapX: 'sm',
			wrap: true
		});
	});

	it('creates a flex node without a direction', () => {
		expect(flex([button('Save')])).toEqual({
			type: '$hx-flex',
			children: [{type: '$hx-button', text: 'Save'}]
		});
		expect(flex({gapY: 'md'}, [button('Save')])).toEqual({
			type: '$hx-flex',
			gapY: 'md',
			children: [{type: '$hx-button', text: 'Save'}]
		});
	});

	it('creates a flex node without children', () => {
		expect(flex.vertical({gapY: 'md'})).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			gapY: 'md'
		});
	});

	it('creates a flex node from children only', () => {
		expect(flex.vertical([button('Save')])).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button', text: 'Save'}]
		});
	});

	it('creates a grid page', () => {
		expect(page.grid.c12({gapX: 'md', gapY: 'sm'}, [button('Save')])).toEqual({
			type: '$hx-grid',
			attrs: {'data-hx-page': ''},
			children: [{type: '$hx-button', text: 'Save'}],
			columns: 12,
			gapX: 'md',
			gapY: 'sm'
		});
	});

	it('marks only page roots with data-hx-page', () => {
		const nestedFlex = flex.vertical([button('Save')]);
		const nestedGrid = grid([button('Save')]);
		expect(nestedFlex.attrs).toBeUndefined();
		expect(nestedGrid.attrs).toBeUndefined();

		expect(page.flex.vertical([button('Save')]).attrs).toEqual({'data-hx-page': ''});
		expect(page.grid([button('Save')]).attrs).toEqual({'data-hx-page': ''});
		expect(page.flex.vertical({attrs: {'data-testid': 'root'}}, [button('Save')]).attrs).toEqual({
			'data-testid': 'root',
			'data-hx-page': ''
		});
	});

	it('creates a grid node without columns', () => {
		expect(grid({gapX: 'md'}, [button('Save')])).toEqual({
			type: '$hx-grid',
			gapX: 'md',
			children: [{type: '$hx-button', text: 'Save'}]
		});
		expect(grid([button('Save')])).toEqual({
			type: '$hx-grid',
			children: [{type: '$hx-button', text: 'Save'}]
		});
	});

	it('keeps grid props, attrs, style and events in separate groups with children last', () => {
		const onClick = () => (void 0);
		const node = grid.c12({
			gapX: 'md',
			attrs: {'data-testid': 'grid'},
			style: {minHeight: '100vh'},
			events: {onClick}
		}, [button('Save')]);
		expect(node).toEqual({
			type: '$hx-grid',
			columns: 12,
			gapX: 'md',
			attrs: {'data-testid': 'grid'},
			style: {minHeight: '100vh'},
			events: {onClick},
			children: [{type: '$hx-button', text: 'Save'}]
		});
		expect(Object.keys(node).at(-1)).toBe('children');
	});

	it('creates a horizontal flex group with options', () => {
		const options = {
			gapX: 'md',
			gapY: 'sm',
			justifyContent: 'space-between',
			alignItems: 'center',
			alignContent: 'stretch',
			wrap: true
		} as const;
		expect(flex.horizontal(options, [button('Save')])).toEqual({
			type: '$hx-flex',
			direction: 'dir-x',
			children: [{type: '$hx-button', text: 'Save'}],
			gapX: 'md',
			gapY: 'sm',
			justifyContent: 'space-between',
			alignItems: 'center',
			alignContent: 'stretch',
			wrap: true
		});
	});

	it('creates a vertical flex group', () => {
		expect(flex.vertical({gapY: 'sm'}, [button('Save')])).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button', text: 'Save'}],
			gapY: 'sm'
		});
	});

	it('keeps props, attrs, style and events in separate groups with children last', () => {
		const onClick = () => (void 0);
		const node = flex.vertical({
			gapY: 'sm',
			attrs: {'data-testid': 'root', className: 'root'},
			style: {minHeight: '100vh'},
			events: {onClick}
		}, [button('Save')]);
		expect(node).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			gapY: 'sm',
			attrs: {'data-testid': 'root', className: 'root'},
			style: {minHeight: '100vh'},
			events: {onClick},
			children: [{type: '$hx-button', text: 'Save'}]
		});
		expect(Object.keys(node).at(-1)).toBe('children');
	});

	it('creates a grid group', () => {
		expect(grid.c16([button('Save')])).toEqual({
			type: '$hx-grid',
			children: [{type: '$hx-button', text: 'Save'}],
			columns: 16
		});
	});

	it('creates a grid group with the default columns', () => {
		expect(grid([button('Save')])).toEqual({
			type: '$hx-grid',
			children: [{type: '$hx-button', text: 'Save'}]
		});
	});

	it('creates a button', () => {
		const onClick = () => (void 0);
		expect(button('Save', {color: 'primary', $disabled: true, events: {onClick}})).toEqual({
			type: '$hx-button',
			text: 'Save',
			color: 'primary',
			$disabled: true,
			events: {onClick}
		});
	});

	it('keeps button attrs, style and events in separate groups', () => {
		const onClick = () => (void 0);
		expect(button('Save', {
			color: 'primary',
			attrs: {'data-testid': 'save', className: 'save'},
			style: {color: 'red'},
			events: {onClick}
		})).toEqual({
			type: '$hx-button',
			text: 'Save',
			color: 'primary',
			attrs: {'data-testid': 'save', className: 'save'},
			style: {color: 'red'},
			events: {onClick}
		});
	});

	it('keeps tooltip apart from props and accepts page data as content', () => {
		const tooltip = {content: button('Tip'), position: 'top'} as const;
		expect(flex.vertical({tooltip}, [button('Save')])).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			tooltip,
			children: [{type: '$hx-button', text: 'Save'}]
		});
		expect(button('Save', {tooltip: 'Delete'})).toEqual({
			type: '$hx-button',
			text: 'Save',
			tooltip: 'Delete'
		});
	});

	it('creates an escape-hatch component node', () => {
		const Tag = 'section';
		expect(component(Tag, {}, [button('Hi')])).toEqual({
			type: 'component',
			component: Tag,
			props: {},
			children: [{type: '$hx-button', text: 'Hi'}]
		});
	});
});
