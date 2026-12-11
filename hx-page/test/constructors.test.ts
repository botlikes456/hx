import {describe, expect, it} from 'vitest';
import {button, component, flex, grid, page} from '../src';

describe('constructors', () => {
	it('creates a vertical flex page', () => {
		expect(page.flex.vertical([button('Save')], {gapY: 'md'})).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button', text: 'Save'}],
			gapY: 'md'
		});
	});

	it('creates a horizontal flex page', () => {
		expect(page.flex.horizontal([button('Save')], {gapX: 'sm', wrap: true})).toEqual({
			type: '$hx-flex',
			direction: 'dir-x',
			children: [{type: '$hx-button', text: 'Save'}],
			gapX: 'sm',
			wrap: true
		});
	});

	it('creates a grid page', () => {
		expect(page.grid([button('Save')], {columns: 12, gapX: 'md', gapY: 'sm'})).toEqual({
			type: '$hx-grid',
			children: [{type: '$hx-button', text: 'Save'}],
			columns: 12,
			gapX: 'md',
			gapY: 'sm'
		});
	});

	it('creates a horizontal flex group with options', () => {
		expect(flex.horizontal([button('Save')], {gapX: 'md', gapY: 'sm', align: 'center', wrap: true})).toEqual({
			type: '$hx-flex',
			direction: 'dir-x',
			children: [{type: '$hx-button', text: 'Save'}],
			gapX: 'md',
			gapY: 'sm',
			align: 'center',
			wrap: true
		});
	});

	it('creates a vertical flex group', () => {
		expect(flex.vertical([button('Save')], {gapY: 'sm'})).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button', text: 'Save'}],
			gapY: 'sm'
		});
	});

	it('creates a grid group', () => {
		expect(grid([button('Save')], {columns: 16})).toEqual({
			type: '$hx-grid',
			children: [{type: '$hx-button', text: 'Save'}],
			columns: 16
		});
	});

	it('creates a button', () => {
		const onPress = () => (void 0);
		expect(button('Save', {color: 'primary', onPress})).toEqual({
			type: '$hx-button',
			text: 'Save',
			color: 'primary',
			onPress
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
