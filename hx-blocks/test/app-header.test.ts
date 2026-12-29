import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {label, page, renderRoot, validatePage} from '@hxbl/page';
import {afterEach, describe, expect, it} from 'vitest';
import {appHeader, HxAppHeaderDefaults} from '../src';

afterEach(cleanup);

describe('appHeader page node', () => {
	it('builds a node with the registered type', () => {
		const node = appHeader({brandText: 'HX Admin'});
		expect(node.$nodeType).toBe('$hx-app-header');
		expect(node.brandText).toBe('HX Admin');
	});

	it('validates content and callbacks', () => {
		const errors = validatePage(page.flex.vertical([
			appHeader({brandText: '', home: 'not-a-function' as never, zIndex: 'x' as never})
		])).result();
		expect(errors.valid).toBe(false);
		const messages = errors.errors.map(error => error.message).join('\n');
		expect(messages).toContain('brandText');
		expect(messages).toContain('home');
		expect(messages).toContain('zIndex');
	});

	it('renders brand, home, content and signout with defaults', () => {
		let homeEvent: unknown;
		let homeModel: unknown;
		let homeContext: unknown;
		const model = ERO.reactive({title: 'Orders'});
		render(renderRoot(page.flex.vertical([
			appHeader({
				brandText: 'HX Admin',
				home: (event, m, context) => {
					homeEvent = event;
					homeModel = m;
					homeContext = context;
				},
				content: [label('Orders', {active: true})],
				signout: () => {
					return (void 0);
				},
				$model: model
			})
		])));

		expect(screen.getByText('HX Admin')).toBeTruthy();
		const home = screen.getByText('Home');
		fireEvent.click(home);
		expect(homeEvent).toBeTruthy();
		expect(homeModel).toBe(model);
		expect(homeContext).toBeTruthy();
		expect(screen.getByText('Sign out')).toBeTruthy();
		const root = document.querySelector('[data-hx-app-header]') as HTMLElement;
		expect(root.hasAttribute('data-hx-app-header-sticky')).toBe(true);
		expect(root.style.zIndex).toBe(String(HxAppHeaderDefaults.zIndex));
	});

	it('honors sticky false and custom zIndex', () => {
		render(renderRoot(page.flex.vertical([
			appHeader({brandText: 'HX', sticky: false, zIndex: 250})
		])));
		const root = document.querySelector('[data-hx-app-header]') as HTMLElement;
		expect(root.hasAttribute('data-hx-app-header-sticky')).toBe(false);
		expect(root.style.zIndex).toBe('');
	});

	it('keeps zIndex on sticky root', () => {
		render(renderRoot(page.flex.vertical([
			appHeader({brandText: 'HX', zIndex: 250})
		])));
		const root = document.querySelector('[data-hx-app-header]') as HTMLElement;
		expect(root.style.zIndex).toBe('250');
	});

	it('does not render Home or Sign out when callbacks are absent', () => {
		render(renderRoot(page.flex.vertical([
			appHeader({brandText: 'HX'})
		])));
		expect(screen.queryByText('Home')).toBeNull();
		expect(screen.queryByText('Sign out')).toBeNull();
	});
});
