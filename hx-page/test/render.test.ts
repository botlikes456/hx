import {cleanup, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {button, component, flex, page, renderRoot} from '../src';

afterEach(cleanup);

describe('renderRoot', () => {
	it('renders a flex page', () => {
		render(
			renderRoot(
				page.flex.vertical([flex.horizontal([button('New order'), button('Export')])], {gapY: 'md'})
			)
		);

		expect(screen.getByRole('button', {name: 'New order'})).toBeTruthy();
		expect(screen.getByRole('button', {name: 'Export'})).toBeTruthy();
	});

	it('renders flex alignment options as data attributes', () => {
		const {container} = render(
			renderRoot(
				page.flex.horizontal([button('Save')], {
					justifyContent: 'space-between',
					alignItems: 'center',
					alignContent: 'stretch'
				})
			)
		);

		const flex = container.querySelector('[data-hx-flex]');
		expect(flex?.getAttribute('data-hx-justify-content')).toBe('space-between');
		expect(flex?.getAttribute('data-hx-align-items')).toBe('center');
		expect(flex?.getAttribute('data-hx-align-content')).toBe('stretch');
	});

	it('renders a grid page', () => {
		render(renderRoot(page.grid([button('Dashboard')], {gapX: 'md'})));

		expect(screen.getByRole('button', {name: 'Dashboard'})).toBeTruthy();
	});

	it('renders grid alignment options as data attributes', () => {
		const {container} = render(
			renderRoot(
				page.grid([button('Save')], {
					justifyItems: 'center',
					justifyContent: 'space-between',
					alignItems: 'center',
					alignContent: 'stretch'
				})
			)
		);

		const grid = container.querySelector('[data-hx-grid]');
		expect(grid?.getAttribute('data-hx-justify-items')).toBe('center');
		expect(grid?.getAttribute('data-hx-justify-content')).toBe('space-between');
		expect(grid?.getAttribute('data-hx-align-items')).toBe('center');
		expect(grid?.getAttribute('data-hx-align-content')).toBe('stretch');
	});

	it('renders a page node as button text', () => {
		render(renderRoot(page.flex.vertical([button(component('span', {children: 'Inner'}))])));

		expect(screen.getByText('Inner')).toBeTruthy();
	});

	it('routes button onClick through the component AEMT guard', () => {
		let clicked = 0;
		render(
			renderRoot(
				page.flex.vertical([
					button('Save', {onClick: () => { clicked += 1; }})
				])
			)
		);

		const target = screen.getByRole('button', {name: 'Save'});
		target.click();
		expect(clicked).toBe(1);
		expect(target.hasAttribute('data-hx-aemt-click')).toBe(false);
	});

	it('renders a disabled button', () => {
		render(renderRoot(page.flex.vertical([button('Save', {$disabled: true})])));

		expect((screen.getByRole('button', {name: 'Save'}) as HTMLButtonElement).disabled).toBe(true);
	});

	it('throws when the tree is invalid', () => {
		const invalid = {
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button', text: ''}]
		} as unknown as Parameters<typeof renderRoot>[0];
		expect(() => renderRoot(invalid)).toThrow(/Invalid page/);
	});
});
