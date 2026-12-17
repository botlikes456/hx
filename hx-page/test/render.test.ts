import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {createElement, isValidElement} from 'react';
import type {HxTooltipProps} from '@hxbl/components';
import {afterEach, describe, expect, it} from 'vitest';
import {button, rc, flex, grid, input, label, page, renderRoot} from '../src';
import {HxPageRuntime} from '../src';

afterEach(cleanup);

describe('renderRoot', () => {
	it('renders a flex page', () => {
		render(
			renderRoot(
				page.flex.vertical({gapY: 'md'}, [
					flex.horizontal([button('New order'), button('Export')])
				])
			)
		);

		expect(screen.getByRole('button', {name: 'New order'})).toBeTruthy();
		expect(screen.getByRole('button', {name: 'Export'})).toBeTruthy();
	});

	it('marks page roots with data-hx-page', () => {
		const {container: flexContainer} = render(renderRoot(page.flex.vertical([button('Save')])));
		expect(flexContainer.querySelector('[data-hx-flex]')?.hasAttribute('data-hx-page')).toBe(true);

		const {container: gridContainer} = render(renderRoot(page.grid([button('Save')])));
		expect(gridContainer.querySelector('[data-hx-grid]')?.hasAttribute('data-hx-page')).toBe(true);
	});

	it('renders flex alignment options as data attributes', () => {
		const {container} = render(
			renderRoot(
				page.flex.horizontal({
					justifyContent: 'space-between',
					alignItems: 'center',
					alignContent: 'stretch'
				}, [button('Save')])
			)
		);

		const flex = container.querySelector('[data-hx-flex]');
		expect(flex?.getAttribute('data-hx-justify-content')).toBe('space-between');
		expect(flex?.getAttribute('data-hx-align-items')).toBe('center');
		expect(flex?.getAttribute('data-hx-align-content')).toBe('stretch');
	});

	it('renders the bare flex constructor with the component default direction', () => {
		const {container} = render(renderRoot(flex([button('Save')])));

		const root = container.querySelector('[data-hx-flex]');
		expect(root?.getAttribute('data-hx-flex-direction')).toBe('dir-x');
	});

	it('renders the , $style and $events groups on the root element', () => {
		let clicked = 0;
		const {container} = render(
			renderRoot(
				page.flex.vertical({
					$attrs: {'data-testid': 'root', className: 'root'},
					$style: {minHeight: '100vh'},
					$events: {onClick: () => { clicked += 1; }}
				}, [button('Save')])
			)
		);

		const root = container.querySelector('[data-hx-flex]');
		expect(root?.getAttribute('data-testid')).toBe('root');
		expect(root?.classList.contains('root')).toBe(true);
		expect((root as HTMLElement).style.minHeight).toBe('100vh');
		root?.dispatchEvent(new MouseEvent('click', {bubbles: true}));
		expect(clicked).toBe(1);
	});

	it('renders a grid page', () => {
		render(renderRoot(page.grid({gapX: 'md'}, [button('Dashboard')])));

		expect(screen.getByRole('button', {name: 'Dashboard'})).toBeTruthy();
	});

	it('renders the bare grid constructor with the component default columns', () => {
		const {container} = render(renderRoot(grid([button('Save')])));

		const root = container.querySelector('[data-hx-grid]');
		expect(root?.getAttribute('data-hx-grid-columns')).toBe('12');
	});

	it('renders grid alignment options as data attributes', () => {
		const {container} = render(
			renderRoot(
				page.grid({
					justifyItems: 'center',
					justifyContent: 'space-between',
					alignItems: 'center',
					alignContent: 'stretch'
				}, [button('Save')])
			)
		);

		const grid = container.querySelector('[data-hx-grid]');
		expect(grid?.getAttribute('data-hx-justify-items')).toBe('center');
		expect(grid?.getAttribute('data-hx-justify-content')).toBe('space-between');
		expect(grid?.getAttribute('data-hx-align-items')).toBe('center');
		expect(grid?.getAttribute('data-hx-align-content')).toBe('stretch');
	});

	it('renders a page node as button text', () => {
		render(renderRoot(page.flex.vertical([
			button(rc('span', {children: 'Inner'}))
		])));

		expect(screen.getByText('Inner')).toBeTruthy();
	});

	it('renders button , $style and $events groups', () => {
		let clicked = 0;
		render(
			renderRoot(
				page.flex.vertical([
					button('Save', {
						$attrs: {'data-testid': 'save', className: 'save'},
						$style: {color: 'red'},
						$events: {onClick: () => { clicked += 1; }}
					})
				])
			)
		);

		const target = screen.getByTestId('save');
		expect(target.classList.contains('save')).toBe(true);
		expect((target as HTMLElement).style.color).toBe('red');
		target.click();
		expect(clicked).toBe(1);
	});

	it('routes button onClick through the component AEMT guard', () => {
		let clicked = 0;
		render(
			renderRoot(
				page.flex.vertical([
					button('Save', {$events: {onClick: () => { clicked += 1; }}})
				])
			)
		);

		const target = screen.getByRole('button', {name: 'Save'});
		target.click();
		expect(clicked).toBe(1);
		expect(target.hasAttribute('data-hx-aemt-click')).toBe(false);
	});

	it('renders a disabled button', () => {
		render(renderRoot(page.flex.vertical([
			button('Save', {$disabled: true})
		])));

		expect((screen.getByRole('button', {name: 'Save'}) as HTMLButtonElement).disabled).toBe(true);
	});

	it('renders a label with static text', () => {
		render(renderRoot(page.flex.vertical([label('User name')])));

		expect(screen.getByText('User name')).toBeTruthy();
	});

	it('renders a model-bound label', () => {
		render(renderRoot(page.flex.vertical([
			label({$model: ERO.reactive({name: 'Ada'}), $field: 'name'})
		])));

		expect(screen.getByText('Ada')).toBeTruthy();
	});

	it('renders a page node as label text', () => {
		render(renderRoot(page.flex.vertical([
			label(rc('span', {children: 'Rich'}))
		])));

		expect(screen.getByText('Rich')).toBeTruthy();
	});

	it('renders a React element as label text', () => {
		render(renderRoot(page.flex.vertical([
			label(createElement('span', null, 'Element'))
		])));

		expect(screen.getByText('Element')).toBeTruthy();
	});

	it('inherits $model from a parent flex container for child inputs and labels', () => {
		const model = ERO.reactive({user: {name: 'Ada'}});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			flex.vertical({$field: 'user'}, [
				input({$field: 'name'}),
				label({$field: 'name'})
			])
		])));

		const target = container.querySelector('input') as HTMLInputElement;
		expect(target.value).toBe('Ada');
		expect(screen.getByText('Ada')).toBeTruthy();
	});

	it('renders an input bound to the model', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			input({$model: ERO.reactive({name: 'Ada'}), $field: 'name', placeholder: 'Type a name'})
		])));

		// the input box renders the placeholder as its own span, not an input attribute
		expect(container.querySelector('[data-hx-label-input-placeholder]')?.textContent).toBe('Type a name');
		const target = container.querySelector('input') as HTMLInputElement;
		expect(target.value).toBe('Ada');
	});

	it('renders input prefix, suffix and box groups', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			input({
				$model: ERO.reactive({site: ''}),
				$field: 'site',
				prefix: ['https://'],
				suffix: [label('.com')],
				$box: {$attrs: {'data-testid': 'box'}, $style: {minHeight: '10px'}}
			})
		])));

		expect(screen.getByText('https://')).toBeTruthy();
		expect(screen.getByText('.com')).toBeTruthy();
		const box = container.querySelector('[data-hx-input-box][data-testid="box"]');
		expect(box).toBeTruthy();
		expect((box as HTMLElement).style.minHeight).toBe('10px');
	});

	it('renders a password input through input.pwd', () => {
		render(renderRoot(page.flex.vertical([
			input.pwd({
				$model: ERO.reactive({secret: 'hush'}),
				$field: 'secret',
				$attrs: {'data-testid': 'secret'}
			})
		])));

		expect((screen.getByTestId('secret') as HTMLInputElement).type).toBe('password');
	});

	it('renders an input with a $check rule through the pre-built validation wrapper', async () => {
		const model = ERO.reactive({email: ''});
		const {container} = render(renderRoot(page.flex.vertical([
			input({
				$model: model,
				$field: 'email',
				emitChangeDelay: 0,
				$check: {
					handle: (_event, boundModel) => {
						const email = (boundModel as {email?: string}).email;
						return email?.includes('@') ? (void 0) : 'Email must contain @';
					}
				},
				$checkBox: {$attrs: {'data-testid': 'email-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'email-check-msg'}}
			})
		])));

		expect(container.querySelector('[data-hx-with-check]')).not.toBeNull();
		expect(screen.getByTestId('email-check-box').hasAttribute('data-hx-with-check-box')).toBe(true);
		const target = container.querySelector('input') as HTMLInputElement;
		fireEvent.change(target, {target: {value: 'nope'}});
		await waitFor(() => {
			expect(screen.getByTestId('email-check-msg').textContent).toBe('Email must contain @');
		});
	});

	it('drops with-check wrapper options when $check is absent', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			input({
				$model: ERO.reactive({name: 'Ada'}),
				$field: 'name',
				alwaysKeepMessageDOM: true,
				$checkBox: {$attrs: {'data-testid': 'ignored-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'ignored-check-msg'}}
			})
		])));

		expect(container.querySelector('[data-hx-with-check]')).toBeNull();
		expect(screen.queryByTestId('ignored-check-box')).toBeNull();
		expect(screen.queryByTestId('ignored-check-msg')).toBeNull();
	});

	it('renders an input with a with-label row and tooltip icon', () => {
		const model = ERO.reactive({email: ''});
		const {container} = render(renderRoot(page.flex.vertical([
			input({
				$model: model,
				$field: 'email',
				$label: 'Email',
				$labelTooltip: {content: 'Required field', icon: 'info'},
				$labelBox: {$attrs: {'data-testid': 'label-box'}}
			})
		])));

		const box = screen.getByTestId('label-box');
		expect(box.hasAttribute('data-hx-with-label-box')).toBe(true);
		expect(container.querySelector('[data-hx-with-label-text]')?.textContent).toBe('Email');
		const icon = container.querySelector('[data-hx-with-label-icon]');
		expect(icon?.querySelector('svg[data-hx-svg-icon-name="info"]')).not.toBeNull();
		expect(icon?.getAttribute('data-hx-color')).toBe('info');
		expect(container.querySelector('input')).not.toBeNull();
	});

	it('renders a label through the with-label wrapper when $label is set', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			label('Name', {$label: 'Contact', $labelTooltip: {content: 'Help'}})
		])));

		expect(container.querySelector('[data-hx-with-label-box]')).not.toBeNull();
		expect(container.querySelector('[data-hx-with-label-text]')?.textContent).toBe('Contact');
		expect(container.querySelector('[data-hx-with-label-icon] svg[data-hx-svg-icon-name="asterisk"]')).not.toBeNull();
		expect(screen.getByText('Name')).toBeTruthy();
	});

	it('composes with-label and with-check wrappers on input', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			input({
				$model: ERO.reactive({email: ''}),
				$field: 'email',
				$label: 'Email',
				$labelTooltip: {content: 'Required'},
				$check: {handle: () => (void 0)}
			})
		])));

		const labelBox = container.querySelector('[data-hx-with-label-box]');
		expect(labelBox).not.toBeNull();
		expect(labelBox?.querySelector('[data-hx-with-check-box]')).not.toBeNull();
		expect(labelBox?.querySelector('[data-hx-with-check]')).not.toBeNull();
		expect(container.querySelector('input')).not.toBeNull();
	});

	it('drops with-label wrapper options when $label and $labelTooltip are absent', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			input({
				$model: ERO.reactive({name: 'Ada'}),
				$field: 'name',
				$labelBox: {$attrs: {'data-testid': 'ignored-label-box'}}
			})
		])));

		expect(container.querySelector('[data-hx-with-label-box]')).toBeNull();
		expect(screen.queryByTestId('ignored-label-box')).toBeNull();
	});

	it('renders a pre error element when the tree is invalid', () => {
		const invalid = {
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{$nodeType: '$hx-button', text: ''}]
		} as unknown as Parameters<typeof renderRoot>[0];
		const element = renderRoot(invalid);
		expect(element.type).toBe('pre');
		const text = String((element.props as {children?: unknown}).children);
		expect(text).toContain('Path=$hx-flex[0] > $hx-button');
		expect(text).toContain('Message=');
	});
});

describe('renderTooltip', () => {
	it('converts page-node content into an element', () => {
		const rendered = HxPageRuntime.renderTooltip({content: button('Tip')}) as HxTooltipProps;
		expect(isValidElement(rendered.content)).toBe(true);
	});

	it('accepts a page node as the shorthand content', () => {
		const rendered = HxPageRuntime.renderTooltip(button('Tip')) as HxTooltipProps;
		expect(isValidElement(rendered.content)).toBe(true);
	});

	it('passes a string through', () => {
		expect(HxPageRuntime.renderTooltip('Tip')).toBe('Tip');
	});
});
