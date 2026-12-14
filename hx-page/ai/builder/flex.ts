import {CHILDREN_FIELD} from '../spec/common.ts';
import {GENERATED_FIELDS} from '../spec/flex.ts';
import {composeFields} from './std.ts';
import type {NodeSpec} from '../types.ts';

export const flexSpec: NodeSpec = {
	type: '$hx-flex',
	description: 'Flex container. Use flex.horizontal or flex.vertical for a nested layout group.',
	fields: composeFields(GENERATED_FIELDS, [CHILDREN_FIELD]),
	element: GENERATED_FIELDS.base,
	authoring: {
		factories: ['page.flex.vertical', 'page.flex.horizontal', 'page.flex', 'flex.vertical', 'flex.horizontal', 'flex'],
		call: 'factory(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'flex.horizontal sets direction dir-x, flex.vertical sets dir-y; the bare factory leaves direction to HxFlex, which defaults to dir-x.'
	}
};
