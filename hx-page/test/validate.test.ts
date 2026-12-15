import {describe, expect, it} from 'vitest';
import {validatePage} from '../src';

describe('validatePage', () => {
	it('accepts a valid flex page', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [
				{$nodeType: '$hx-button', text: 'Save'},
				{$nodeType: '$hx-flex', direction: 'dir-x', $children: [{$nodeType: '$hx-button', text: 'New'}]}
			]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('accepts a flex page without a direction', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('accepts a valid grid page', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-grid',
			columns: 12,
			$children: [{$nodeType: '$hx-button', text: 'Save'}]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports a missing button text with a path', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{$nodeType: '$hx-button'}]
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex[0] > $hx-button');
		expect(errors[0].message).toBe('Property[text] must be a non-empty string or a page node.');
	});

	it('accepts a page node as button text', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-button',
			text: {$nodeType: '$hx-button', text: 'Inner'}
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports unknown node types', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{$nodeType: 'card'}]
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex[0] > card');
		expect(errors[0].message).toBe('Unknown node type "card".');
	});

	it('reports invalid flex options', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'diagonal',
			$children: [],
			gapX: 'huge',
			wrap: 'yes'
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[direction] must be "dir-x" or "dir-y".',
			'Property[gapX] must be one of none, xs, sm, md, lg, xl.',
			'Property[wrap] must be a boolean.'
		]);
	});

	it('reports invalid flex dom groups', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [],
			$attrs: 'nope',
			$style: 'nope',
			$events: {click: () => (void 0)}
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[$attrs] must be an object.',
			'Property[$style] must be an object.',
			'Property[$events.click] must be an "onXxx" function.'
		]);
	});

	it('reports invalid tooltip content', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [],
			$tooltip: {content: 123}
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[$tooltip.content] must be a string or a page node.'
		]);
	});

	it('validates a page node used as tooltip content', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [],
			$tooltip: {content: {$nodeType: '$hx-button', text: ''}}
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex > $tooltip > $hx-button');
		expect(errors[0].message).toBe('Property[text] must be a non-empty string or a page node.');
	});

	it('reports invalid flex alignment options', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-x',
			$children: [],
			alignItems: 'middle',
			justifyContent: 'middle',
			alignContent: 'middle'
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[alignItems] must be one of normal, start, end, center, stretch, baseline.',
			'Property[justifyContent] must be one of normal, start, end, center, space-between, space-around, space-evenly.',
			'Property[alignContent] must be one of normal, start, end, center, stretch, space-between, space-around.'
		]);
	});

	it('reports invalid grid alignment options', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-grid',
			$children: [],
			justifyItems: 'middle',
			justifyContent: 'middle',
			alignItems: 'middle',
			alignContent: 'middle'
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[justifyItems] must be one of normal, start, end, center, stretch.',
			'Property[justifyContent] must be one of normal, start, end, center, stretch, space-between, space-around, space-evenly.',
			'Property[alignItems] must be one of normal, start, end, center, stretch, baseline.',
			'Property[alignContent] must be one of normal, start, end, center, stretch, space-between, space-around, space-evenly.'
		]);
	});

	it('reports an invalid button disabled value', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-button',
			text: 'Save',
			$disabled: 'yes'
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual(['Property[$disabled] must be a boolean.']);
	});

	it('accepts a model-bound label without text', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{$nodeType: '$hx-label', $field: 'user.name'}]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('accepts a page node as label text', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-label',
			text: {$nodeType: '$hx-button', text: 'Inner'}
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports an empty label text', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [{$nodeType: '$hx-label', text: ' '}]
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex[0] > $hx-label');
		expect(errors[0].message).toBe('Property[text] must be a non-empty string or a page node.');
	});

	it('reports an invalid label color', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-label',
			text: 'Name',
			color: 'yellow'
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[color] must be one of primary, success, warn, danger, info, waive.'
		]);
	});

	it('accepts every input readonly form', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [
				{$nodeType: '$hx-input', $model: {}, $field: 'a'},
				{$nodeType: '$hx-input', $model: {}, $field: 'b', $readonly: true},
				{$nodeType: '$hx-input', $model: {}, $field: 'c', $readonly: () => true},
				{$nodeType: '$hx-input', $model: {}, $field: 'd', $readonly: {on: 'locked', handle: () => true}}
			]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports a missing model binding on input', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [{$nodeType: '$hx-input'}]
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(2);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[$model] is required.',
			'Property[$field] is required.'
		]);
	});

	it('reports invalid input prefix entries and box groups', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [
				{$nodeType: '$hx-input', $model: {}, $field: 'a', prefix: [' ', {}]},
				{$nodeType: '$hx-input', $model: {}, $field: 'b', suffix: 'nope'},
				{$nodeType: '$hx-input', $model: {}, $field: 'c', $box: {$attrs: 'nope', $style: 3}}
			]
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[prefix[0]] must be a non-empty string, a page node or a React element.',
			'Property[prefix[1]] must be a non-empty string, a page node or a React element.',
			'Property[suffix] must be an array of content values.',
			'Property[$box.$attrs] must be an object.',
			'Property[$box.$style] must be an object.'
		]);
	});

	it('reports an invalid input type and readonly value', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [
				{$nodeType: '$hx-input', $model: {}, $field: 'a', type: 'number'},
				{$nodeType: '$hx-input', $model: {}, $field: 'b', $readonly: 'yes'}
			]
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[type] must be one of text, password.',
			'Property[$readonly] must be a boolean, a function of the model, or an object with "on" and "handle".'
		]);
	});

	it('accepts $check and the with-check wrapper options on input', () => {
		const handle = () => (void 0);
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [
				{
					$nodeType: '$hx-input',
					$model: {},
					$field: 'email',
					$check: {on: ['email', 'nick'], scopes: 'save', handle},
					alwaysKeepMessageDOM: true,
					$checkBox: {$attrs: {'data-testid': 'box'}, $style: {minWidth: '10px'}, $events: {onClick: handle}},
					$checkMsg: {$attrs: {'data-testid': 'msg'}}
				}
			]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports invalid $check and wrapper values', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [
				{$nodeType: '$hx-input', $model: {}, $field: 'a', $check: 'nope'},
				{$nodeType: '$hx-input', $model: {}, $field: 'b', $check: {handle: 'nope', on: 1, scopes: [1]}},
				{
					$nodeType: '$hx-input',
					$model: {},
					$field: 'c',
					$check: {handle: () => (void 0)},
					alwaysKeepMessageDOM: 'yes',
					$checkBox: {$attrs: 'nope', $events: {click: () => (void 0)}},
					$checkMsg: 'nope'
				}
			]
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[$check] must be an object.',
			'Property[$check.handle] must be a function.',
			'Property[$check.on] must be a string or an array of strings.',
			'Property[$check.scopes] must be a string or an array of strings.',
			'Property[alwaysKeepMessageDOM] must be a boolean.',
			'Property[$checkBox.$attrs] must be an object.',
			'Property[$checkBox.$events.click] must be an "onXxx" function.',
			'Property[$checkMsg] must be an object.'
		]);
	});

	it('ignores with-check wrapper options when $check is absent', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [{
				$nodeType: '$hx-input',
				$model: {},
				$field: 'a',
				alwaysKeepMessageDOM: 'yes',
				$checkBox: 'nope',
				$checkMsg: 'nope'
			}]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports unknown keys inside DOM groups', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			$children: [{
				$nodeType: '$hx-input',
				$model: {},
				$field: 'a',
				$box: {attrs: {id: 'legacy'}, style: {}}
			}]
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[$box.attrs] is not allowed; valid properties are $attrs, $style and $events.',
			'Property[$box.style] is not allowed; valid properties are $attrs, $style and $events.'
		]);
	});

	it('reports invalid grid columns', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-grid',
			columns: 10,
			$children: []
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual(['Property[columns] must be 12, 15, or 16.']);
	});

	it('reports invalid nested flex options', () => {
		const {valid, errors} = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$children: [{
				$nodeType: '$hx-flex',
				direction: 'diagonal',
				$children: [],
				gapX: 'huge',
				alignItems: 'middle',
				wrap: 'yes'
			}]
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[direction] must be "dir-x" or "dir-y".',
			'Property[gapX] must be one of none, xs, sm, md, lg, xl.',
			'Property[alignItems] must be one of normal, start, end, center, stretch, baseline.',
			'Property[wrap] must be a boolean.'
		]);
	});

	it('does not accept a non-object root', () => {
		const {valid, errors} = validatePage(null).result();
		expect(valid).toBe(false);
		expect(errors).toEqual([{path: 'root', message: 'Node must be an object.'}]);
	});
});
