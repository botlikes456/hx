import {cleanup, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {button, flex, page, renderRoot} from '../src';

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

	it('renders a grid page', () => {
		render(renderRoot(page.grid([button('Dashboard')], {columns: 12, gapX: 'md'})));

		expect(screen.getByRole('button', {name: 'Dashboard'})).toBeTruthy();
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
