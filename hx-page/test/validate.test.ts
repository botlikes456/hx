import {describe, expect, it} from 'vitest';
import {validatePage} from '../src';

describe('validatePage', () => {
	it('accepts a valid flex page', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [
				{type: '$hx-button', text: 'Save'},
				{type: '$hx-flex', direction: 'dir-x', children: [{type: '$hx-button', text: 'New'}]}
			]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('accepts a flex page without a direction', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			children: [{type: '$hx-button', text: 'Save'}]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('accepts a valid grid page', () => {
		const {valid, errors} = validatePage({
			type: '$hx-grid',
			columns: 12,
			children: [{type: '$hx-button', text: 'Save'}]
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports a missing button text with a path', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: '$hx-button'}]
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex[0] > $hx-button');
		expect(errors[0].message).toBe('Property[text] must be a non-empty string or a page node.');
	});

	it('accepts a page node as button text', () => {
		const {valid, errors} = validatePage({
			type: '$hx-button',
			text: {type: '$hx-button', text: 'Inner'}
		}).result();
		expect(valid).toBe(true);
		expect(errors).toEqual([]);
	});

	it('reports unknown node types', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{type: 'card'}]
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex[0] > card');
		expect(errors[0].message).toBe('Unknown node type "card".');
	});

	it('reports invalid flex options', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'diagonal',
			children: [],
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
			type: '$hx-flex',
			direction: 'dir-y',
			children: [],
			attrs: 'nope',
			style: 'nope',
			events: {click: () => (void 0)}
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[attrs] must be an object.',
			'Property[style] must be an object.',
			'Property[events.click] must be an "onXxx" function.'
		]);
	});

	it('reports invalid tooltip content', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [],
			tooltip: {content: 123}
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[tooltip.content] must be a string or a page node.'
		]);
	});

	it('validates a page node used as tooltip content', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [],
			tooltip: {content: {type: '$hx-button', text: ''}}
		}).result();
		expect(valid).toBe(false);
		expect(errors).toHaveLength(1);
		expect(errors[0].path).toBe('$hx-flex > tooltip > $hx-button');
		expect(errors[0].message).toBe('Property[text] must be a non-empty string or a page node.');
	});

	it('reports invalid flex alignment options', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-x',
			children: [],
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
			type: '$hx-grid',
			children: [],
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
			type: '$hx-button',
			text: 'Save',
			$disabled: 'yes'
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual(['Property[$disabled] must be a boolean.']);
	});

	it('reports invalid grid columns', () => {
		const {valid, errors} = validatePage({
			type: '$hx-grid',
			columns: 10,
			children: []
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual(['Property[columns] must be 12, 15, or 16.']);
	});

	it('reports invalid nested flex options', () => {
		const {valid, errors} = validatePage({
			type: '$hx-flex',
			direction: 'dir-y',
			children: [{
				type: '$hx-flex',
				direction: 'diagonal',
				children: [],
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
