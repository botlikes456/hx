import {cleanup, render, screen} from '@testing-library/react';
import {button, label, page, renderRoot, validatePage} from '@hxbl/page';
import {afterEach, describe, expect, it} from 'vitest';
import {pageHeader} from '../src';

afterEach(cleanup);

describe('pageHeader page node', () => {
	it('builds a node with the registered type', () => {
		const node = pageHeader({title: 'Order SO-1001'});
		expect(node.$nodeType).toBe('$hx-page-header');
		expect(node.title).toBe('Order SO-1001');
	});

	it('reports a missing title and invalid breadcrumb/action nodes', () => {
		const result = validatePage(page.flex.vertical([
			pageHeader({title: '' as never, breadcrumb: [button('Bad') as never]})
		])).result();
		expect(result.valid).toBe(false);
		const messages = result.errors.map(error => error.message).join('\n');
		expect(messages).toContain('title');
		expect(messages).toContain('breadcrumb');
	});

	it('renders breadcrumb with slash separator, title, description and actions', () => {
		render(renderRoot(page.flex.vertical([
			pageHeader({
				breadcrumb: [
					label('Orders', {clickable: true, $events: {onClick: () => (void 0)}}),
					label('SO-1001')
				],
				title: 'Order SO-1001',
				description: 'Created 2026-12-20 · 12 items',
				actions: [
					button('Export', {variant: 'outline'}),
					button('Approve', {color: 'primary'})
				]
			})
		])));
		expect(screen.getByText('Orders')).toBeTruthy();
		expect(screen.getByText('/')).toBeTruthy();
		expect(screen.getByText('SO-1001')).toBeTruthy();
		expect(screen.getByText('Order SO-1001')).toBeTruthy();
		expect(screen.getByText('Created 2026-12-20 · 12 items')).toBeTruthy();
		expect(screen.getByRole('button', {name: 'Export'})).toBeTruthy();
		expect(screen.getByRole('button', {name: 'Approve'})).toBeTruthy();
		expect(document.querySelector('[data-hx-page-header]')).toBeTruthy();
	});

	it('treats the last breadcrumb as the current page', () => {
		let clicks = 0;
		render(renderRoot(page.flex.vertical([
			pageHeader({
				breadcrumb: [
					label('Orders', {clickable: true, $events: {onClick: () => { clicks += 1; }}}),
					label('SO-1001', {$events: {onClick: () => { clicks += 1; }}})
				],
				title: 'Order'
			})
		])));
		const current = screen.getByText('SO-1001');
		current.click();
		expect(clicks).toBe(0);
		expect(current.getAttribute('data-hx-color')).toBe('primary');
	});
});
