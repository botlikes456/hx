import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {HxBox, HxInput} from '@hxbl/components';
import {createElement, forwardRef, memo} from 'react';
import {afterEach, describe, expect, it} from 'vitest';
import {
	badge,
	basic,
	box,
	callout,
	rc,
	hxc,
	icon,
	input,
	label,
	page,
	renderRoot,
	separator,
	validatePage,
	BASIC_TAGS,
	ICON_NAMES
} from '../src';

afterEach(cleanup);

describe('box node', () => {
	it('creates nodes with children last and separated groups', () => {
		const node = box({border: true, paddingX: 'sm', $attrs: {id: 'b'}}, [label('Child')]);
		expect(node).toMatchObject({
			$nodeType: '$hx-box',
			border: true,
			paddingX: 'sm',
			$attrs: {id: 'b'}
		});
		expect(box([label('Only children')])).toEqual({
			$nodeType: '$hx-box',
			$children: [{$nodeType: '$hx-label', text: 'Only children'}]
		});
		expect(box()).toEqual({$nodeType: '$hx-box'});
		expect(Object.keys(node).at(-1)).toBe('$children');
	});

	it('renders common props, DOM groups and propagates its model to children', () => {
		const model = ERO.reactive({profile: {name: 'Ada'}});
		let clicked = 0;
		const {container} = render(renderRoot(page.flex.vertical([
			box({
				border: true,
				borderRadius: 'md',
				paddingX: 'sm',
				paddingT: 'xs',
				marginY: 'sm',
				minWidth: 'sm',
				height: 'sm',
				flexGrow: 1,
				$model: model,
				$field: 'profile',
				$attrs: {'data-testid': 'box', className: 'box'},
				$style: {minHeight: '10px'},
				$events: {onClick: () => { clicked += 1; }},
				$tooltip: 'Box tip'
			}, [
				input({$field: 'name'}),
				label('Child')
			])
		])));
		const boxElement = screen.getByTestId('box');
		expect(boxElement.hasAttribute('data-hx-box')).toBe(true);
		expect(boxElement.classList.contains('box')).toBe(true);
		expect(boxElement.getAttribute('data-hx-border')).toBe('');
		expect(boxElement.getAttribute('data-hx-border-radius')).toBe('md');
		expect(boxElement.getAttribute('data-hx-padding-x')).toBe('sm');
		expect(boxElement.getAttribute('data-hx-padding-t')).toBe('xs');
		expect(boxElement.getAttribute('data-hx-margin-y')).toBe('sm');
		expect(boxElement.getAttribute('data-hx-min-width')).toBe('sm');
		expect(boxElement.getAttribute('data-hx-height')).toBe('sm');
		expect(boxElement.getAttribute('data-hx-flex-cell-grow')).toBe('1');
		expect(boxElement.getAttribute('data-hx-tooltip-podium')).toBe('');
		expect((boxElement as HTMLElement).style.minHeight).toBe('10px');
		boxElement.click();
		expect(clicked).toBe(1);
		expect((container.querySelector('input') as HTMLInputElement).value).toBe('Ada');
		expect(screen.getByText('Child')).toBeTruthy();
	});
});

describe('separator node', () => {
	it('renders direction, color, size and shared props', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			separator({
				direction: 'dir-y',
				color: 'primary',
				size: 'lg',
				marginX: 'sm',
				marginY: 'md',
				$attrs: {'data-testid': 'sep'},
				$tooltip: 'Divider'
			})
		])));
		const element = screen.getByTestId('sep');
		expect(element.hasAttribute('data-hx-separator')).toBe(true);
		expect(element.getAttribute('data-hx-separator-direction')).toBe('dir-y');
		expect(element.getAttribute('data-hx-color')).toBe('primary');
		expect(element.getAttribute('data-hx-separator-size')).toBe('lg');
		expect(element.getAttribute('data-hx-margin-x')).toBe('sm');
		expect(element.getAttribute('data-hx-margin-y')).toBe('md');
		expect(element.getAttribute('data-hx-tooltip-podium')).toBe('');
		expect(container.querySelector('[data-hx-separator]')).toBeTruthy();
	});

	it('defaults to a horizontal separator', () => {
		const {container} = render(renderRoot(page.flex.vertical([separator()])));
		expect(container.querySelector('[data-hx-separator]')?.getAttribute('data-hx-separator-direction')).toBe('dir-x');
	});
});

describe('badge node', () => {
	it('creates a badge node from text or options and keeps groups separate', () => {
		expect(badge('Active')).toEqual({$nodeType: '$hx-badge', text: 'Active'});
		expect(badge('Model', {color: 'success'})).toEqual({$nodeType: '$hx-badge', text: 'Model', color: 'success'});
		expect(badge(createElement('span', null, 'React'))).toMatchObject({$nodeType: '$hx-badge'});
	});

	it('renders variant, size, radius, colors, state flags, model text, format and wrapper', () => {
		const model = ERO.reactive({role: 'engineer', count: 1234});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			badge('Solid', {
				color: 'success',
				variant: 'solid',
				size: 'std',
				borderRadius: 'round',
				paddingX: 'md',
				clickable: true,
				hoverable: true,
				hovered: true,
				active: true,
				indent: true,
				$disabled: false,
				$attrs: {'data-testid': 'badge'}
			}),
			badge('1234', {format: 'nf0', valueUseI18N: false}),
			badge({$model: model, $field: 'role'}),
			badge('Role', {$model: model, $field: 'role', $attrs: {'data-role': (m) => (m as {role?: string}).role}}),
			badge('With label', {$label: 'Status', $labelTooltip: {content: 'Current status', icon: 'info'}, $labelBox: {$attrs: {'data-testid': 'badge-label-box'}}}),
			badge('Disabled', {$disabled: true}),
			badge(label('Page badge'))
		])));
		const solid = screen.getByTestId('badge');
		expect(solid.hasAttribute('data-hx-badge')).toBe(true);
		expect(solid.hasAttribute('data-hx-label-opaque')).toBe(true);
		expect(solid.getAttribute('data-hx-badge-variant')).toBe('solid');
		expect(solid.getAttribute('data-hx-badge-size')).toBe('std');
		expect(solid.getAttribute('data-hx-border-radius')).toBe('round');
		expect(solid.getAttribute('data-hx-padding-x')).toBe('md');
		expect(solid.getAttribute('data-hx-color')).toBe('success');
		expect(solid.hasAttribute('data-hx-label-clickable')).toBe(true);
		expect(solid.hasAttribute('data-hx-label-hoverable')).toBe(true);
		expect(solid.hasAttribute('data-hx-hover')).toBe(true);
		expect(solid.hasAttribute('data-hx-label-active')).toBe(true);
		expect(solid.hasAttribute('data-hx-label-text-indent')).toBe(true);
		expect(screen.getByText('1,234')).toBeTruthy();
		expect(screen.getAllByText('engineer')).toHaveLength(2);
		expect(container.querySelector('[data-role="engineer"]')).toBeTruthy();
		expect(screen.getByTestId('badge-label-box').hasAttribute('data-hx-with-label-box')).toBe(true);
		expect(container.querySelector('[data-hx-with-label-text]')?.textContent).toBe('Status');
		expect(screen.getByText('Disabled').hasAttribute('data-hx-disabled')).toBe(true);
		expect(screen.getByText('Page badge')).toBeTruthy();
	});
});

describe('callout node', () => {
	it('renders preset kinds, icons, colors, message content and flex props', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			callout({
				kind: 'success',
				message: label('Saved'),
				justifyContent: 'center',
				alignItems: 'start',
				alignContent: 'stretch',
				gapX: 'sm',
				gapY: 'sm',
				border: true,
				paddingX: 'md',
				$attrs: {'data-testid': 'callout'}
			})
		])));
		const root = screen.getByTestId('callout');
		expect(root.hasAttribute('data-hx-callout')).toBe(true);
		expect(root.getAttribute('data-hx-justify-content')).toBe('center');
		expect(root.getAttribute('data-hx-align-items')).toBe('start');
		expect(root.getAttribute('data-hx-align-content')).toBe('stretch');
		expect(root.getAttribute('data-hx-cell-gap-x')).toBe('sm');
		expect(root.getAttribute('data-hx-cell-gap-y')).toBe('sm');
		expect(root.getAttribute('data-hx-border')).toBe('');
		expect(root.getAttribute('data-hx-padding-x')).toBe('md');
		expect(container.querySelector('[data-hx-callout-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('success');
		expect(container.querySelector('[data-hx-callout-icon]')?.getAttribute('data-hx-color')).toBe('success');
		expect(screen.getByText('Saved')).toBeTruthy();
	});

	it('supports every preset kind via kind factories and a custom page node icon', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			callout.info({message: 'Info'}),
			callout.question({message: 'Question'}),
			callout.warn({message: 'Warn'}),
			callout.error({message: 'Error'}),
			callout.success({message: 'Success'}),
			callout({kind: icon('house'), message: 'Custom'})
		])));
		const icons = [...container.querySelectorAll('[data-hx-callout-icon] svg')].map((svg) => svg.getAttribute('data-hx-svg-icon-name'));
		expect(icons).toEqual(['info', 'question', 'exclamation', 'error', 'success', 'house']);
		expect(screen.getByText('Custom')).toBeTruthy();
		expect(callout.info({message: 'Direct kind check'}).kind).toBe('info');
		const invalidKind = validatePage({
			$nodeType: '$hx-callout',
			kind: 'bogus',
			message: 'Bad kind'
		}).result();
		expect(invalidKind.valid).toBe(false);
		expect(invalidKind.errors.map((error) => error.message)).toEqual([
			'Property[kind] must be one of info, success, question, warn, error, a page node or a React element.'
		]);
	});
});

describe('basic node', () => {
	it('renders every semantic tag and fragment', () => {
		const tags = BASIC_TAGS.filter((tag) => tag !== 'fragment');
		const model = ERO.reactive({});
		const {container} = render(renderRoot(page.flex.vertical(tags.map((tag) => basic(tag, {
			$attrs: {'data-basic-tag': tag}
		}, [tag])))));
		tags.forEach((tag) => {
			expect(container.querySelector(`[data-basic-tag="${tag}"]`)?.tagName.toLowerCase()).toBe(tag);
		});
		const fragment = renderRoot(page.flex.vertical([basic('fragment', {$model: model}, [label('In fragment')])]));
		expect(render(fragment).container.textContent).toContain('In fragment');
	});

	it('applies attrs, style, events with model/context and propagates the model', () => {
		const model = ERO.reactive({name: 'Ada', count: 1});
		let receivedModel: unknown;
		let receivedContext: unknown;
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			basic('section', {
				$attrs: {
					'data-testid': 'basic',
					'data-name': (m) => String((m as {name?: string}).name ?? ''),
					className: 'basic-class'
				},
				$style: {minHeight: '12px'},
				$events: {
					onClick: (_event, m, context) => {
						receivedModel = m;
						receivedContext = context;
					}
				}
			}, [input({$field: 'name'})])
		])));
		const element = screen.getByTestId('basic');
		expect(element.tagName).toBe('SECTION');
		expect(element.getAttribute('data-name')).toBe('Ada');
		expect(element.classList.contains('basic-class')).toBe(true);
		expect((element as HTMLElement).style.minHeight).toBe('12px');
		fireEvent.click(element);
		expect((receivedModel as {name?: string}).name).toBe('Ada');
		expect(receivedContext).toBeTruthy();
		expect((container.querySelector('input') as HTMLInputElement).value).toBe('Ada');
	});

	it('requires a model for fragment and rejects invalid attrs', () => {
		const missing = validatePage(basic('fragment', [label('x')])).result();
		expect(missing.valid).toBe(false);
		expect(missing.errors.map((error) => error.message)).toContain('Property[$model] is required.');
		const invalidTag = validatePage({$nodeType: '$hx-basic', tag: 'unknown', $children: []}).result();
		expect(invalidTag.valid).toBe(false);
	});

	it('renders emptyValued attrs together with valued and reactive attrs', () => {
		const model = ERO.reactive({name: 'Ada'});
		render(renderRoot(page.flex.vertical({$model: model}, [
			label('Name', {
				$attrs: {
					emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix', 'data-dup'],
					'data-abc': true,
					'data-false': false,
					'data-num': 5,
					'data-efg': 'abc',
					'data-name': (m) => String((m as {name?: string}).name ?? ''),
					'data-dup': 'explicit'
				}
			})
		])));
		const element = document.querySelector('[data-hx-label]') as HTMLElement;
		expect(element.hasAttribute('data-hx-label-input-embed')).toBe(true);
		expect(element.getAttribute('data-hx-label-input-embed')).toBe('');
		expect(element.hasAttribute('data-hx-label-input-prefix')).toBe(true);
		expect(element.hasAttribute('data-abc')).toBe(true);
		expect(element.getAttribute('data-abc')).toBe('');
		expect(element.hasAttribute('data-false')).toBe(false);
		expect(element.getAttribute('data-num')).toBe('5');
		expect(element.getAttribute('data-efg')).toBe('abc');
		expect(element.getAttribute('data-name')).toBe('Ada');
		expect(element.getAttribute('data-dup')).toBe('explicit');
		expect(element.hasAttribute('emptyValued')).toBe(false);
	});
});

describe('hxc node', () => {
	it('splits shared fields and component props, renders HX props and inherits model from a container', () => {
		const model = ERO.reactive({name: 'Ada'});
		const node = hxc(HxInput, {
			$model: model,
			$field: 'name',
			paddingX: 'sm',
			selectAll: true,
			$attrs: {'data-testid': 'hx-input'},
			$tooltip: 'Input tip'
		});
		expect(node).toMatchObject({
			$nodeType: 'hxc',
			component: HxInput,
			$model: model,
			$field: 'name',
			paddingX: 'sm',
			props: {selectAll: true},
			$attrs: {'data-testid': 'hx-input'},
			$tooltip: 'Input tip'
		});
		expect('selectAll' in node).toBe(false);
		const {container} = render(renderRoot(page.flex.vertical([node])));
		const inputElement = screen.getByTestId('hx-input') as HTMLInputElement;
		expect(inputElement.value).toBe('Ada');
		expect(inputElement.hasAttribute('data-hx-tooltip-podium')).toBe(true);
		expect(container.querySelector('[data-hx-input-box]')).toBeTruthy();
		cleanup();
		render(renderRoot(page.flex.vertical({$model: model}, [
			hxc(HxInput, {$field: 'name', $attrs: {'data-testid': 'inherited-hx-input'}})
		])));
		expect((screen.getByTestId('inherited-hx-input') as HTMLInputElement).value).toBe('Ada');
	});

	it('renders an HX container with shared props and propagates its model to page children', () => {
		const model = ERO.reactive({user: {name: 'Grace'}});
		render(renderRoot(page.flex.vertical([
			hxc(HxBox, {
				$model: model,
				$field: 'user',
				border: true,
				paddingX: 'sm',
				$attrs: {'data-testid': 'hx-box'}
			}, [input({$field: 'name'})])
		])));
		const boxElement = screen.getByTestId('hx-box');
		expect(boxElement.getAttribute('data-hx-border')).toBe('');
		expect(boxElement.getAttribute('data-hx-padding-x')).toBe('sm');
		expect((boxElement.querySelector('input') as HTMLInputElement).value).toBe('Grace');
	});

	it('validates component, props and shared fields', () => {
		const invalid = validatePage({
			$nodeType: 'hxc',
			component: 123,
			props: 'nope',
			paddingX: 'huge',
			$attrs: 'nope'
		}).result();
		expect(invalid.valid).toBe(false);
		const messages = invalid.errors.map((error) => error.message);
		expect(messages).toContain('Property[component] must be a React component or tag name.');
		expect(messages).toContain('Property[props] must be an object.');
		expect(messages).toContain('Property[paddingX] must be one of none, xs, sm, md, lg, xl.');
	});
});

describe('rc escape hatch node', () => {
	it('renders a native tag or React component with props and page children', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			rc('section', {className: 'native', 'data-testid': 'native-component'}, [label('Native child')]),
			rc(({title, children}: {title: string; children?: unknown}) => createElement('div', {'data-testid': 'custom-component'}, title, children as never), {title: 'Custom title'}, [label('Custom child')])
		])));
		const native = screen.getByTestId('native-component');
		expect(native.tagName).toBe('SECTION');
		expect(native.classList.contains('native')).toBe(true);
		expect(screen.getByText('Native child')).toBeTruthy();
		const custom = screen.getByTestId('custom-component');
		expect(custom.textContent).toContain('Custom title');
		expect(screen.getByText('Custom child')).toBeTruthy();
		expect(container.querySelector('div[data-hx-flex]')).toBeTruthy();
	});

	it('accepts forwardRef and memo components in rc and hxc', () => {
		const ForwardComponent = forwardRef<HTMLDivElement, {title?: string}>((props, ref) => createElement('div', {ref}, props.title));
		const MemoComponent = memo(({title}: {title?: string}) => createElement('div', null, title));
		expect(validatePage(rc(ForwardComponent, {title: 'Forward'})).result().valid).toBe(true);
		expect(validatePage(rc(MemoComponent, {title: 'Memo'})).result().valid).toBe(true);
		expect(validatePage(hxc(ForwardComponent, {title: 'Forward'})).result().valid).toBe(true);
		expect(validatePage(rc('' as never, {})).result().valid).toBe(false);
	});

	it('does not propagate a container model through the escape hatch', () => {
		const result = validatePage({
			$nodeType: '$hx-flex',
			$model: {},
			$children: [{
				$nodeType: 'rc',
				component: 'div',
				props: {},
				$children: [{$nodeType: '$hx-input', $field: 'name'}]
			}]
		}).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message)).toEqual(['Property[$model] is required.']);
	});
});

describe('icon node', () => {
	it('renders every icon preset with the matching svg name', () => {
		const {container} = render(renderRoot(page.flex.vertical(
			ICON_NAMES.map((name) => icon(name, {$attrs: {'data-hx-icon-role': name}}))
		)));
		ICON_NAMES.forEach((name) => {
			const svg = container.querySelector(`[data-hx-icon-role="${name}"]`);
			expect(svg?.getAttribute('data-hx-svg-icon-name'), name).toBe(name);
		});
	});

	it('renders margins, style and data attributes', () => {
		render(renderRoot(page.flex.vertical([
			icon('info', {
				marginT: 1,
				marginR: 2,
				marginB: 3,
				marginL: 4,
				$style: {color: 'red'},
				$attrs: {
					emptyValued: ['data-hx-test-flag'],
					'data-hx-test-id': 'icon',
					'data-hx-size': 15
				}
			})
		])));
		const svg = document.querySelector('[data-hx-test-id="icon"]') as HTMLElement;
		expect(svg).toBeTruthy();
		expect(svg.hasAttribute('data-hx-test-flag')).toBe(true);
		expect(svg.getAttribute('data-hx-test-flag')).toBe('');
		expect(svg.getAttribute('data-hx-margin-t')).toBe('1');
		expect(svg.getAttribute('data-hx-margin-r')).toBe('2');
		expect(svg.getAttribute('data-hx-margin-b')).toBe('3');
		expect(svg.getAttribute('data-hx-margin-l')).toBe('4');
		expect(svg.getAttribute('data-hx-size')).toBe('15');
		expect((svg as unknown as SVGElement).style.color).toBe('red');
		expect(svg.querySelector('path')).toBeTruthy();
	});

	it('rejects non-data attributes on $attrs and unknown icon names', () => {
		const badAttrs = validatePage(icon('info', {$attrs: {className: 'x'} as never})).result();
		expect(badAttrs.valid).toBe(false);
		expect(badAttrs.errors[0].message).toContain('$attrs.className');
		const badEmptyValued = validatePage(icon('info', {$attrs: {emptyValued: ['data-hx-ok', 'class']} as never})).result();
		expect(badEmptyValued.valid).toBe(false);
		expect(badEmptyValued.errors[0].message).toContain('$attrs.emptyValued[1]');
		const badName = validatePage({$nodeType: '$hx-icon', name: 'missing'}).result();
		expect(badName.valid).toBe(false);
		expect(badName.errors[0].message).toContain('name');
	});
});

describe('basic, icon and array content rendering', () => {
	it('normalizes data-* attributes for basic and icon nodes', () => {
		const {container} = render(renderRoot(page.flex.vertical([
			basic('div', {$attrs: {'data-testid': 'attrs', 'data-on': true, 'data-off': false, 'data-count': 3}} as never),
			icon(ICON_NAMES[0], {$attrs: {'data-hx-flag': true, 'data-hx-off': false, 'data-hx-count': 2}} as never)
		])));
		const div = screen.getByTestId('attrs');
		expect(div.getAttribute('data-on')).toBe('');
		expect(div.hasAttribute('data-off')).toBe(false);
		expect(div.getAttribute('data-count')).toBe('3');
		const svg = container.querySelector('svg[data-hx-flag]');
		expect(svg?.getAttribute('data-hx-flag')).toBe('');
		expect(svg?.hasAttribute('data-hx-off')).toBe(false);
		expect(svg?.getAttribute('data-hx-count')).toBe('2');
	});

	it('renders arrays of page nodes in label text', () => {
		render(renderRoot(page.flex.vertical([
			{$nodeType: '$hx-label', text: [{$nodeType: '$hx-label', text: 'First'}, {$nodeType: '$hx-label', text: 'Second'}]} as never
		])));
		expect(screen.getByText('First')).toBeTruthy();
		expect(screen.getByText('Second')).toBeTruthy();
	});
});
