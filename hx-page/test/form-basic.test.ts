import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {afterEach, describe, expect, it} from 'vitest';
import {
	checkbox,
	input,
	label,
	page,
	radio,
	renderRoot,
	textarea,
	validatePage
} from '../src';

afterEach(cleanup);

describe('textarea node', () => {
	it('renders rows, resize, autoRows, charLimit, placeholder, box and wrapper composition', () => {
		const model = ERO.reactive({notes: 'Hello'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			textarea({
				$field: 'notes',
				resize: 'both',
				rows: 3,
				autoRows: 6,
				charLimit: 20,
				selectAll: true,
				placeholder: label('Write notes'),
				$box: {
					$attrs: {'data-testid': 'textarea-box', className: 'box'},
					$style: {minHeight: '10px'},
					$events: {onClick: () => (void 0)}
				}
			})
		])));
		const textareaElement = container.querySelector('textarea') as HTMLTextAreaElement;
		expect(textareaElement.value).toBe('Hello');
		expect(textareaElement.hasAttribute('data-hx-textarea')).toBe(true);
		expect(textareaElement.getAttribute('data-hx-textarea-resize')).toBe('both');
		expect((textareaElement as unknown as HTMLElement).style.getPropertyValue('--hx-textarea-rows-this')).toBe('3');
		expect((textareaElement as unknown as HTMLElement).style.getPropertyValue('--hx-textarea-max-rows-this')).toBe('6');
		expect(container.querySelector('[data-hx-textarea-placeholder]')?.textContent).toBe('Write notes');
		expect(container.querySelector('[data-hx-label-textarea-char-limit]')?.textContent).toBe('5 / 20');
		const box = screen.getByTestId('textarea-box');
		expect(box.hasAttribute('data-hx-textarea-box')).toBe(true);
		expect(box.classList.contains('box')).toBe(true);
		expect((box as HTMLElement).style.minHeight).toBe('10px');
	});

	it('updates the model in blur mode and renders validation and label wrappers', async () => {
		const model = ERO.reactive({notes: ''});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			textarea({
				$field: 'notes',
				emitChangeOnBlur: true,
				$label: 'Notes',
				$labelTooltip: {content: 'Required', icon: 'required'},
				$labelBox: {$attrs: {'data-testid': 'textarea-label-box'}},
				$check: {
					handle: (_event, m) => (m as {notes?: string}).notes ? (void 0) : 'Notes are required'
				},
				$checkBox: {$attrs: {'data-testid': 'textarea-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'textarea-check-msg'}},
				alwaysKeepMessageDOM: true
			})
		])));
		const textareaElement = container.querySelector('textarea') as HTMLTextAreaElement;
		fireEvent.change(textareaElement, {target: {value: 'New note'}});
		fireEvent.blur(textareaElement);
		await waitFor(() => {
			expect(model.notes).toBe('New note');
		});
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('textarea-label-box').hasAttribute('data-hx-with-label-box')).toBe(true);
		expect(screen.getByTestId('textarea-check-box').hasAttribute('data-hx-textarea-box')).toBe(true);
		expect(screen.getByTestId('textarea-check-msg')).toBeTruthy();
	});

	it('supports readonly, disabled and model inheritance', () => {
		const model = ERO.reactive({notes: 'Inherited'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			textarea({$field: 'notes', $readonly: true, $disabled: true})
		])));
		const textareaElement = container.querySelector('textarea') as HTMLTextAreaElement;
		expect(textareaElement.value).toBe('Inherited');
		expect(textareaElement.readOnly).toBe(true);
		expect(textareaElement.disabled).toBe(true);
		expect(textareaElement.hasAttribute('data-hx-readonly')).toBe(true);
		expect(textareaElement.hasAttribute('data-hx-disabled')).toBe(true);
	});

	it('rejects invalid textarea options', () => {
		const result = validatePage({
			$nodeType: '$hx-textarea',
			$model: {},
			$field: 'notes',
			resize: 'diagonal',
			rows: 'many',
			autoRows: 'huge',
			charLimit: 'none'
		}).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message)).toEqual([
			'Property[resize] must be one of none, both, dir-x, dir-y.',
			'Property[rows] must be a number.',
			'Property[charLimit] must be a number.',
			'Property[autoRows] must be a boolean or a number.'
		]);
	});
});

describe('format input node', () => {
	it('formats and commits integer values with the integer pattern', async () => {
		const model = ERO.reactive({qty: 5});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			input.integer({type: 'integer', min: 0, max: 99, padZero: true}, {
				$field: 'qty',
				emitChangeOnBlur: true,
				placeholder: label('Quantity'),
				prefix: [label('Qty:', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})],
				suffix: [label('pcs', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})],
				$box: {$attrs: {'data-testid': 'qty-box'}}
			})
		])));
		const inputElement = container.querySelector('input') as HTMLInputElement;
		expect(inputElement.value).toBe('05');
		expect(container.querySelector('[data-hx-label-text="Qty:"]')?.textContent).toBe('Qty:');
		expect(container.querySelector('[data-hx-label-text="pcs"]')?.textContent).toBe('pcs');
		expect(container.querySelector('[data-hx-label-input-embed][data-hx-label-input-prefix]')).not.toBeNull();
		expect(container.querySelector('[data-hx-label-input-embed][data-hx-label-input-suffix]')).not.toBeNull();
		expect(screen.getByTestId('qty-box').hasAttribute('data-hx-input-box')).toBe(true);
		fireEvent.change(inputElement, {target: {value: '42'}});
		fireEvent.blur(inputElement);
		await waitFor(() => {
			expect(model.qty).toBe(42);
		});
	});

	it('supports datetime patterns, options, wrappers and validation', () => {
		const model = ERO.reactive({when: '2026/01/15T10:30:00'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			input.datetime('@d/ymd :hns', {
				$field: 'when',
				valueFormat: 'y/m/dTh:n:s',
				defaultValue: 'y2026m1d1h0n0s0',
				charPlaceholderOnEmpty: true,
				$readonly: true,
				$label: 'When',
				$labelTooltip: {content: 'Date and time', icon: 'question'},
				$check: {handle: () => (void 0)},
				alwaysKeepMessageDOM: true,
				$checkMsg: {$attrs: {'data-testid': 'when-msg'}},
				$attrs: {'data-testid': 'when-input'}
			})
		])));
		const inputElement = screen.getByTestId('when-input') as HTMLInputElement;
		expect(inputElement.value.length).toBeGreaterThan(0);
		expect(inputElement.readOnly).toBe(true);
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('when-msg')).toBeTruthy();
	});

	it('rejects invalid pattern and pattern-specific options', () => {
		const result = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: {type: 'currency'},
			valueFormat: 1,
			defaultValue: 2,
			charPlaceholderOnEmpty: 'yes'
		}).result();
		expect(result.valid).toBe(false);
		const messages = result.errors.map((error) => error.message);
		expect(messages).toContain('Property[pattern.type] must be one of number, integer, datetime.');
		expect(messages).toContain('Property[valueFormat] must be a string.');
		expect(messages).toContain('Property[defaultValue] must be a string or an object.');
		expect(messages).toContain('Property[charPlaceholderOnEmpty] must be a boolean.');
		const numberWithDatetimeOption = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: '@ngf2',
			valueFormat: 'y/m/d'
		}).result();
		expect(numberWithDatetimeOption.valid).toBe(false);
		expect(numberWithDatetimeOption.errors.map((error) => error.message)).toContain('Property[valueFormat] is only available for datetime format patterns.');
		const malformedNumber = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: '@ninvalid'
		}).result();
		expect(malformedNumber.valid).toBe(false);
		expect(malformedNumber.errors.map((error) => error.message)).toContain('Property[pattern] must be a valid number pattern (@n...).');
		const malformedInteger = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: '@i'
		}).result();
		expect(malformedInteger.valid).toBe(false);
		expect(malformedInteger.errors.map((error) => error.message)).toContain('Property[pattern] must be a valid integer pattern (@i...).');
		const badNumberFields = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: {type: 'number', unsigned: 'yes', maxFractionDigits: 'bad'}
		}).result();
		expect(badNumberFields.valid).toBe(false);
		const badNumberMessages = badNumberFields.errors.map((error) => error.message);
		expect(badNumberMessages).toContain('Property[pattern.unsigned] must be a boolean.');
		expect(badNumberMessages).toContain('Property[pattern.maxFractionDigits] must be a number.');
		const badIntegerFields = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: {type: 'integer', min: 'bad', padZero: 'yes'}
		}).result();
		expect(badIntegerFields.valid).toBe(false);
		const badIntegerMessages = badIntegerFields.errors.map((error) => error.message);
		expect(badIntegerMessages).toContain('Property[pattern.min] must be a number or a bigint.');
		expect(badIntegerMessages).toContain('Property[pattern.padZero] must be a boolean.');
		const badDateTimeFields = validatePage({
			$nodeType: '$hx-format-input',
			$model: {},
			$field: 'a',
			pattern: {type: 'datetime', year: 'bad', dateSeparator: 1, groupSeparator: 'yes'}
		}).result();
		expect(badDateTimeFields.valid).toBe(false);
		const badDateTimeMessages = badDateTimeFields.errors.map((error) => error.message);
		expect(badDateTimeMessages).toContain('Property[pattern.year] must be a number.');
		expect(badDateTimeMessages).toContain('Property[pattern.dateSeparator] must be a string.');
		expect(badDateTimeMessages).toContain('Property[pattern.groupSeparator] must be a boolean.');
	});
});

describe('checkbox node', () => {
	it('toggles model values, supports custom value pairs, keyboard and disabled state', () => {
		const model = ERO.reactive({accepted: true, state: 'custom', disabled: false});
		render(renderRoot(page.flex.vertical({$model: model}, [
			checkbox('Accept', {
				$field: 'accepted',
				$attrs: {'data-testid': 'accept'},
				$style: {minHeight: '10px'},
				$events: {onClick: () => (void 0)},
				enterToSwitchValue: true,
				spaceToSwitchValue: false
			}),
			checkbox('Custom value', {
				$field: 'state',
				values: ['yes', 'no', (value) => value === 'custom'],
				$attrs: {'data-testid': 'custom'}
			}),
			checkbox('Disabled', {$field: 'accepted', $disabled: true, $attrs: {'data-testid': 'disabled-checkbox'}})
		])));
		const acceptRoot = screen.getByTestId('accept');
		expect(acceptRoot.hasAttribute('data-hx-checkbox')).toBe(true);
		expect(acceptRoot.hasAttribute('data-hx-checkbox-checked')).toBe(true);
		expect((acceptRoot as HTMLElement).style.minHeight).toBe('10px');
		const interactive = acceptRoot.querySelector('[role="checkbox"]') as HTMLElement;
		fireEvent.click(interactive);
		expect(model.accepted).toBe(false);
		fireEvent.keyDown(interactive, {key: 'Enter'});
		expect(model.accepted).toBe(true);
		// space is disabled on this checkbox
		fireEvent.keyDown(interactive, {key: ' '});
		expect(model.accepted).toBe(true);
		const customRoot = screen.getByTestId('custom');
		expect(customRoot.hasAttribute('data-hx-checkbox-checked')).toBe(true);
		fireEvent.click(customRoot.querySelector('[role="checkbox"]') as HTMLElement);
		expect(model.state).toBe('no');
		const disabledRoot = screen.getByTestId('disabled-checkbox');
		expect(disabledRoot.hasAttribute('data-hx-disabled')).toBe(true);
		fireEvent.click(disabledRoot.querySelector('[role="checkbox"]') as HTMLElement);
		expect(model.accepted).toBe(true);
	});
	it('blocks changes when disabled and supports wrappers', () => {
		const model = ERO.reactive({accepted: false});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			checkbox('Disabled', {$field: 'accepted', $disabled: true}),
			checkbox('With wrappers', {
				$field: 'accepted',
				$label: 'Acceptance',
				$labelTooltip: {content: 'Required', icon: 'required'},
				$labelBox: {$attrs: {'data-testid': 'checkbox-label-box'}},
				$check: {handle: (_event, m) => (m as {accepted?: boolean}).accepted ? (void 0) : 'Must accept'},
				$checkBox: {$attrs: {'data-testid': 'checkbox-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'checkbox-check-msg'}},
				alwaysKeepMessageDOM: true
			})
		])));
		const disabledRoot = container.querySelector('div[data-hx-checkbox]') as HTMLElement;
		fireEvent.click(disabledRoot.querySelector('[role="checkbox"]') as HTMLElement);
		expect(model.accepted).toBe(false);
		expect(screen.getByTestId('checkbox-label-box').hasAttribute('data-hx-with-label-box')).toBe(true);
		expect(container.querySelectorAll('[data-hx-with-check]').length).toBeGreaterThan(0);
		expect(screen.getByTestId('checkbox-check-box').hasAttribute('data-hx-with-check-box')).toBe(true);
		expect(screen.getByTestId('checkbox-check-msg')).toBeTruthy();
	});

	it('renders page content text and validates values', () => {
		const model = ERO.reactive({accepted: false});
		render(renderRoot(page.flex.vertical({$model: model}, [
			checkbox(label('Rich label'), {$field: 'accepted'})
		])));
		expect(screen.getByText('Rich label')).toBeTruthy();
		const invalid = validatePage({
			$nodeType: '$hx-checkbox',
			$model: {},
			$field: 'accepted',
			values: [true]
		}).result();
		expect(invalid.valid).toBe(false);
		expect(invalid.errors[0].message).toBe('Property[values] must be a two- or three-element array.');
	});
});

describe('radio node', () => {
	it('selects values, clears with allowUnchecked and blocks disabled', () => {
		const model = ERO.reactive({selected: 'a', disabledValue: 'a'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			radio('Alpha', {
				$field: 'selected',
				values: ['a', 'b'],
				allowUnchecked: true,
				enterToSwitchValue: true,
				$attrs: {'data-testid': 'radio'}
			}),
			radio('Disabled', {$field: 'disabledValue', values: ['a', 'b'], $disabled: true})
		])));
		const root = screen.getByTestId('radio');
		const interactive = root.querySelector('[role="radio"]') as HTMLElement;
		expect(root.hasAttribute('data-hx-radio-checked')).toBe(true);
		fireEvent.click(interactive);
		expect(model.selected).toBe('b');
		fireEvent.keyDown(interactive, {key: 'Enter'});
		expect(model.selected).toBe('a');
		const disabledRoot = [...container.querySelectorAll('div[data-hx-radio]')][1] as HTMLElement;
		fireEvent.click(disabledRoot.querySelector('[role="radio"]') as HTMLElement);
		expect(model.disabledValue).toBe('a');
	});

	it('supports value predicates, wrappers and validation', () => {
		const model = ERO.reactive({mode: 'custom'});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			radio('Mode', {
				$field: 'mode',
				values: ['x', 'y', (value) => value === 'custom'],
				allowUnchecked: true,
				$label: 'Mode',
				$labelTooltip: {content: 'Choose', icon: 'info'},
				$check: {handle: () => (void 0)},
				$checkBox: {$attrs: {'data-testid': 'radio-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'radio-check-msg'}},
				alwaysKeepMessageDOM: true
			})
		])));
		const root = container.querySelector('div[data-hx-radio]') as HTMLElement;
		expect(root.hasAttribute('data-hx-radio-checked')).toBe(true);
		expect(container.querySelector('[data-hx-with-label-box]')).toBeTruthy();
		expect(screen.getByTestId('radio-check-box').hasAttribute('data-hx-with-check-box')).toBe(true);
		expect(screen.getByTestId('radio-check-msg')).toBeTruthy();
		const invalid = validatePage({
			$nodeType: '$hx-radio',
			$model: {},
			$field: 'mode',
			allowUnchecked: 'yes'
		}).result();
		expect(invalid.valid).toBe(false);
		expect(invalid.errors.map((error) => error.message)).toEqual(['Property[allowUnchecked] must be a boolean.']);
	});
});
