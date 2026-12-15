import {composeFields} from '../../builder/std';
import {CHILDREN_FIELD} from '../../spec';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const gridSpec: NodeSpec = {
	type: '$hx-grid',
	description: 'Grid container.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['page.grid', 'page.grid.c12', 'page.grid.c15', 'page.grid.c16', 'grid', 'grid.c12', 'grid.c15', 'grid.c16'],
		call: 'factory(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'grid.c12 / c15 / c16 fix the column count; the bare factory leaves columns to HxGrid, which defaults to 12.'
	}
};

registerNodeSpec(gridSpec);
