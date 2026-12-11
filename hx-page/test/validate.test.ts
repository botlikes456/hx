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
		expect(errors[0].message).toBe('Property[text] must be a non-empty string.');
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
			children: [{type: '$hx-flex', direction: 'diagonal', children: [], gapX: 'huge', align: 'middle', wrap: 'yes'}]
		}).result();
		expect(valid).toBe(false);
		expect(errors.map((error) => error.message)).toEqual([
			'Property[direction] must be "dir-x" or "dir-y".',
			'Property[gapX] must be one of none, xs, sm, md, lg, xl.',
			'Property[align] must be one of start, center, end, stretch.',
			'Property[wrap] must be a boolean.'
		]);
	});

	it('does not accept a non-object root', () => {
		const {valid, errors} = validatePage(null).result();
		expect(valid).toBe(false);
		expect(errors).toEqual([{path: 'root', message: 'Node must be an object.'}]);
	});
});
