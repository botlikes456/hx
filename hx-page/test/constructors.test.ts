import {ERO} from '@hxbl/data';
import {createElement} from 'react';
import {describe, expect, it} from 'vitest';
import {button, rc, date, datetime, flex, grid, input, label, page, time} from '../src';

describe('constructors', () => {
	it('creates a vertical flex page', () => {
		expect(page.flex.vertical({gapY: 'md'}, [button('Save')])).toEqual({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$attrs: {'data-hx-page': ''},
			$children: [{$nodeType: '$hx-button', text: 'Save'}],
			gapY: 'md'
		});
	});

	it('creates a horizontal flex page', () => {
		expect(page.flex.horizontal({gapX: 'sm', wrap: true}, [button('Save')])).toEqual({
			$nodeType: '$hx-flex',
			direction: 'dir-x',
			$attrs: {'data-hx-page': ''},
			$children: [{$nodeType: '$hx-button', text: 'Save'}],
			gapX: 'sm',
			wrap: true
		});
	});

	it('creates a flex node without a direction', () => {
		expect(flex([button('Save')])).toEqual({
			$nodeType: '$hx-flex',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
		expect(flex({gapY: 'md'}, [button('Save')])).toEqual({
			$nodeType: '$hx-flex',
			gapY: 'md',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
	});

	it('creates a flex node without children', () => {
		expect(flex.vertical({gapY: 'md'})).toEqual({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			gapY: 'md'
		});
	});

	it('creates a flex node from children only', () => {
		expect(flex.vertical([button('Save')])).toEqual({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
	});

	it('creates a grid page', () => {
		expect(page.grid.c12({gapX: 'md', gapY: 'sm'}, [button('Save')])).toEqual({
			$nodeType: '$hx-grid',
			$attrs: {'data-hx-page': ''},
			$children: [{$nodeType: '$hx-button', text: 'Save'}],
			columns: 12,
			gapX: 'md',
			gapY: 'sm'
		});
	});

	it('marks only page roots with data-hx-page', () => {
		const nestedFlex = flex.vertical([button('Save')]);
		const nestedGrid = grid([button('Save')]);
		expect(nestedFlex.$attrs).toBeUndefined();
		expect(nestedGrid.$attrs).toBeUndefined();

		expect(page.flex.vertical([button('Save')]).$attrs).toEqual({'data-hx-page': ''});
		expect(page.grid([button('Save')]).$attrs).toEqual({'data-hx-page': ''});
		expect(page.flex.vertical({$attrs: {'data-testid': 'root'}}, [button('Save')]).$attrs).toEqual({
			'data-testid': 'root',
			'data-hx-page': ''
		});
	});

	it('creates a grid node without columns', () => {
		expect(grid({gapX: 'md'}, [button('Save')])).toEqual({
			$nodeType: '$hx-grid',
			gapX: 'md',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
		expect(grid([button('Save')])).toEqual({
			$nodeType: '$hx-grid',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
	});

	it('keeps grid props, $attrs, $style and $events in separate groups with $children last', () => {
		const onClick = () => (void 0);
		const node = grid.c12({
			gapX: 'md',
			$attrs: {'data-testid': 'grid'},
			$style: {minHeight: '100vh'},
			$events: {onClick}
		}, [button('Save')]);
		expect(node).toEqual({
			$nodeType: '$hx-grid',
			columns: 12,
			gapX: 'md',
			$attrs: {'data-testid': 'grid'},
			$style: {minHeight: '100vh'},
			$events: {onClick},
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
		expect(Object.keys(node).at(-1)).toBe("$children");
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
			$nodeType: '$hx-flex',
			direction: 'dir-x',
			$children: [{$nodeType: '$hx-button', text: 'Save'}],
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
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{$nodeType: '$hx-button', text: 'Save'}],
			gapY: 'sm'
		});
	});

	it('keeps props, $attrs, $style and $events in separate groups with $children last', () => {
		const onClick = () => (void 0);
		const node = flex.vertical({
			gapY: 'sm',
			$attrs: {'data-testid': 'root', className: 'root'},
			$style: {minHeight: '100vh'},
			$events: {onClick}
		}, [button('Save')]);
		expect(node).toEqual({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			gapY: 'sm',
			$attrs: {'data-testid': 'root', className: 'root'},
			$style: {minHeight: '100vh'},
			$events: {onClick},
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
		expect(Object.keys(node).at(-1)).toBe("$children");
	});

	it('creates a grid group', () => {
		expect(grid.c16([button('Save')])).toEqual({
			$nodeType: '$hx-grid',
			$children: [{$nodeType: '$hx-button', text: 'Save'}],
			columns: 16
		});
	});

	it('creates a grid group with the default columns', () => {
		expect(grid([button('Save')])).toEqual({
			$nodeType: '$hx-grid',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
	});

	it('creates a button', () => {
		const onClick = () => (void 0);
		expect(button('Save', {color: 'primary', $disabled: true, $events: {onClick}})).toEqual({
			$nodeType: '$hx-button',
			text: 'Save',
			color: 'primary',
			$disabled: true,
			$events: {onClick}
		});
	});

	it('keeps button $attrs, $style and $events in separate groups', () => {
		const onClick = () => (void 0);
		expect(button('Save', {
			color: 'primary',
			$attrs: {'data-testid': 'save', className: 'save'},
			$style: {color: 'red'},
			$events: {onClick}
		})).toEqual({
			$nodeType: '$hx-button',
			text: 'Save',
			color: 'primary',
			$attrs: {'data-testid': 'save', className: 'save'},
			$style: {color: 'red'},
			$events: {onClick}
		});
	});

	it('creates a label with static text', () => {
		expect(label('User name')).toEqual({$nodeType: '$hx-label', text: 'User name'});
	});

	it('treats a React element passed to label as text, not options', () => {
		const element = createElement('span', null, 'Rich');
		expect(label(element)).toEqual({$nodeType: '$hx-label', text: element});
	});

	it('creates a model-bound label without text', () => {
		expect(label({$field: 'user.name'})).toEqual({$nodeType: '$hx-label', $field: 'user.name'});
	});

	it('keeps label $attrs, $style and $events in separate groups', () => {
		const onClick = () => (void 0);
		expect(label('Name', {
			color: 'primary',
			$attrs: {'data-testid': 'name', className: 'name'},
			$style: {color: 'red'},
			$events: {onClick}
		})).toEqual({
			$nodeType: '$hx-label',
			text: 'Name',
			color: 'primary',
			$attrs: {'data-testid': 'name', className: 'name'},
			$style: {color: 'red'},
			$events: {onClick}
		});
	});

	it('creates an input bound to the model', () => {
		const onInput = () => (void 0);
		const model = ERO.reactive({user: {name: 'Ada'}});
		expect(input({
			$model: model,
			$field: 'user.name',
			placeholder: 'Type a name',
			prefix: ['https://'],
			suffix: [label('.com')],
			$box: {$attrs: {'data-testid': 'box'}, $style: {width: 'lg'}},
			$events: {onInput}
		})).toEqual({
			$nodeType: '$hx-input',
			$model: model,
			$field: 'user.name',
			placeholder: 'Type a name',
			prefix: ['https://'],
			suffix: [{$nodeType: '$hx-label', text: '.com'}],
			$box: {$attrs: {'data-testid': 'box'}, $style: {width: 'lg'}},
			$events: {onInput}
		});
	});

	it('creates a password input with input.pwd', () => {
		const onClick = () => (void 0);
		const model = ERO.reactive({secret: ''});
		expect(input.pwd({
			$model: model,
			$field: 'secret',
			$attrs: {'data-testid': 'secret', className: 'secret'},
			$style: {width: 'md'},
			$events: {onClick}
		})).toEqual({
			$nodeType: '$hx-input',
			type: 'password',
			$model: model,
			$field: 'secret',
			$attrs: {'data-testid': 'secret', className: 'secret'},
			$style: {width: 'md'},
			$events: {onClick}
		});
	});

	it('creates a text input with input.text', () => {
		const model = ERO.reactive({name: ''});
		expect(input.text({$model: model, $field: 'name'})).toEqual({
			$nodeType: '$hx-input',
			type: 'text',
			$model: model,
			$field: 'name'
		});
	});

	it('creates format inputs through pattern-specific input factories', () => {
		const model = ERO.reactive({price: 1, createdAt: '2026/01/15 10:30:00'});
		expect(input.number('@ngf2', {$model: model, $field: 'price'})).toEqual({
			$nodeType: '$hx-format-input',
			$model: model,
			$field: 'price',
			pattern: '@ngf2'
		});
		expect(input.integer({type: 'integer', min: 0, max: 9}, {$model: model, $field: 'price'})).toEqual({
			$nodeType: '$hx-format-input',
			$model: model,
			$field: 'price',
			pattern: {type: 'integer', min: 0, max: 9}
		});
		expect(input.datetime('@d/ymd :hns', {
			$model: model,
			$field: 'createdAt',
			valueFormat: 'y/m/dTh:n:s',
			charPlaceholderOnEmpty: true
		})).toEqual({
			$nodeType: '$hx-format-input',
			$model: model,
			$field: 'createdAt',
			pattern: '@d/ymd :hns',
			valueFormat: 'y/m/dTh:n:s',
			charPlaceholderOnEmpty: true
		});
	});

	it('creates datetime, date and time nodes with dedicated node types', () => {
		const model = ERO.reactive({when: '2026/01/15 10:30:00'});
		expect(datetime({$model: model, $field: 'when'})).toEqual({
			$nodeType: '$hx-datetime',
			$model: model,
			$field: 'when'
		});
		expect(date({$model: model, $field: 'when'})).toEqual({
			$nodeType: '$hx-date',
			$model: model,
			$field: 'when'
		});
		expect(time({$model: model, $field: 'when'})).toEqual({
			$nodeType: '$hx-time',
			$model: model,
			$field: 'when'
		});
	});

	it('keeps tooltip apart from props and accepts page data as content', () => {
		const $tooltip = {content: button('Tip'), position: 'top'} as const;
		expect(flex.vertical({$tooltip}, [button('Save')])).toEqual({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$tooltip,
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		});
		expect(button('Save', {$tooltip: 'Delete'})).toEqual({
			$nodeType: '$hx-button',
			text: 'Save',
			$tooltip: 'Delete'
		});
	});

	it('keeps with-label options on label and input', () => {
		const model = ERO.reactive({name: ''});
		const $labelTooltip = {content: 'Required', icon: 'required' as const};
		expect(label('Name', {$label: 'Contact', $labelTooltip, $labelBox: {$attrs: {id: 'label-box'}}})).toEqual({
			$nodeType: '$hx-label',
			text: 'Name',
			$label: 'Contact',
			$labelTooltip,
			$labelBox: {$attrs: {id: 'label-box'}}
		});
		expect(input({$model: model, $field: 'name', $label: 'Name', $labelTooltip})).toEqual({
			$nodeType: '$hx-input',
			$model: model,
			$field: 'name',
			$label: 'Name',
			$labelTooltip
		});
	});

	it('creates an escape-hatch component node', () => {
		const Tag = 'section';
		expect(rc(Tag, {}, [button('Hi')])).toEqual({
			$nodeType: 'rc',
			component: Tag,
			props: {},
			$children: [{$nodeType: '$hx-button', text: 'Hi'}]
		});
	});
});
