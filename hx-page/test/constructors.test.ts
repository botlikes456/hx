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
		expect(page.grid.c12([button('Save')], {gapX: 'md', gapY: 'sm'})).toEqual({
			type: '$hx-grid',
			children: [{type: '$hx-button', text: 'Save'}],
			columns: 12,
			gapX: 'md',
			gapY: 'sm'
		});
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
		expect(flex.horizontal([button('Save')], options)).toEqual({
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
		expect(flex.vertical([button('Save')], {gapY: 'sm'})).toEqual({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button', text: 'Save'}],
			gapY: 'sm'
		});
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
		expect(button('Save', {color: 'primary', $disabled: true, onClick})).toEqual({
			type: '$hx-button',
			text: 'Save',
			color: 'primary',
			$disabled: true,
			onClick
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
