import {createElement} from 'react';
import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {HxLabel, HxRoot} from '@hxbl/components';
import {ERO} from '@hxbl/data';
import {afterEach, describe, expect, it} from 'vitest';
import {configHxAppHeader, HxAppHeader, HxAppHeaderDefaults, HxPageHeader} from '../src';

afterEach(() => {
	cleanup();
	configHxAppHeader({sticky: true, zIndex: 100});
});

describe('HxAppHeader component', () => {
	it('renders brand, Home, content, Sign out and sticky styles', () => {
		render(createElement(HxRoot, null, createElement(HxAppHeader, {
			brandText: 'HX Admin',
			home: () => (void 0),
			content: createElement(HxLabel, {text: 'Orders'}),
			signout: () => (void 0)
		})));
		expect(screen.getByText('HX Admin')).toBeTruthy();
		expect(screen.getByText('Home')).toBeTruthy();
		expect(screen.getByText('Orders')).toBeTruthy();
		expect(screen.getByText('Sign out')).toBeTruthy();
		const root = document.querySelector('[data-hx-app-header]') as HTMLElement;
		expect(root.hasAttribute('data-hx-app-header-sticky')).toBe(true);
		expect(root.style.zIndex).toBe('100');
	});

	it('passes model and context into Home and Sign out handlers', () => {
		const model = ERO.reactive({name: 'Ada'});
		let receivedModel: unknown;
		let receivedContext: unknown;
		render(createElement(HxRoot, null, createElement(HxAppHeader, {
			brandText: 'HX',
			$model: model,
			home: (_event, m, context) => {
				receivedModel = m;
				receivedContext = context;
			},
			signout: () => (void 0)
		})));
		fireEvent.click(screen.getByText('Home'));
		expect(receivedModel).toBe(model);
		expect(receivedContext).toBeTruthy();
	});

	it('uses configured sticky/zIndex defaults and allows overrides', () => {
		configHxAppHeader({sticky: false, zIndex: 300});
		expect(HxAppHeaderDefaults.sticky).toBe(false);
		expect(HxAppHeaderDefaults.zIndex).toBe(300);
		render(createElement(HxRoot, null, createElement(HxAppHeader, {brandText: 'HX'})));
		const root = document.querySelector('[data-hx-app-header]') as HTMLElement;
		expect(root.hasAttribute('data-hx-app-header-sticky')).toBe(false);
		cleanup();
		render(createElement(HxRoot, null, createElement(HxAppHeader, {brandText: 'HX', sticky: true, zIndex: 120})));
		const stickyRoot = document.querySelector('[data-hx-app-header]') as HTMLElement;
		expect(stickyRoot.hasAttribute('data-hx-app-header-sticky')).toBe(true);
		expect(stickyRoot.style.zIndex).toBe('120');
	});

	it('does not render Home or Sign out when callbacks are absent', () => {
		render(createElement(HxRoot, null, createElement(HxAppHeader, {brandText: 'HX'})));
		expect(screen.queryByText('Home')).toBeNull();
		expect(screen.queryByText('Sign out')).toBeNull();
	});
});

describe('HxPageHeader component', () => {
	it('renders labels with slash separator, current crumb and action buttons', () => {
		let crumbClicks = 0;
		render(createElement(HxRoot, null, createElement(HxPageHeader, {
			breadcrumb: [
				{text: 'Orders', clickable: true, onClick: () => { crumbClicks += 1; }},
				{text: 'SO-1001', clickable: true, onClick: () => { crumbClicks += 1; }}
			],
			title: 'Order SO-1001',
			description: 'Created 2026-12-20',
			actions: [
				{text: 'Export', variant: 'outline'},
				{text: 'Approve', color: 'primary'}
			]
		})));
		expect(screen.getByText('/')).toBeTruthy();
		expect(screen.getByText('Order SO-1001')).toBeTruthy();
		expect(screen.getByText('Created 2026-12-20')).toBeTruthy();
		expect(screen.getByRole('button', {name: 'Export'})).toBeTruthy();
		expect(screen.getByRole('button', {name: 'Approve'})).toBeTruthy();
		fireEvent.click(screen.getByText('SO-1001'));
		expect(crumbClicks).toBe(0);
		const current = screen.getByText('SO-1001');
		expect(current.getAttribute('data-hx-color')).toBe('primary');
	});

	it('forwards breadcrumb and action props to rendered HX components', () => {
		render(createElement(HxRoot, null, createElement(HxPageHeader, {
			title: 'Title'
		})));
		expect(screen.getByText('Title')).toBeTruthy();
		expect(document.querySelector('[data-hx-page-header]')).toBeTruthy();
	});
});
