import {CHILDREN_FIELD} from '../spec/common.ts';
import {GENERATED_FIELDS} from '../spec/grid.ts';
import {composeFields} from './std.ts';
import type {NodeSpec} from '../types.ts';

export const gridSpec: NodeSpec = {
	type: '$hx-grid',
	description: 'Grid container.',
	fields: composeFields(GENERATED_FIELDS, [CHILDREN_FIELD]),
	element: GENERATED_FIELDS.base,
	authoring: {
		factories: ['page.grid', 'page.grid.c12', 'page.grid.c15', 'page.grid.c16', 'grid', 'grid.c12', 'grid.c15', 'grid.c16'],
		call: 'factory(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'grid.c12 / c15 / c16 fix the column count; the bare factory leaves columns to HxGrid, which defaults to 12.'
	}
};
