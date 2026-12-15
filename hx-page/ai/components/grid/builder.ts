import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const gridSpec: NodeSpec = {
	type: '$hx-grid',
	description: 'Grid container.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['grid', 'grid.c12', 'grid.c15', 'grid.c16'],
		call: 'factory(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'grid.c12 / c15 / c16 fix the column count; the bare factory leaves columns to HxGrid, which defaults to 12.',
		wraps: 'page.grid',
		examples: [
			'grid.c12([label(\'A\'), label(\'B\')])',
			'grid.c16({gapX: \'md\', gapY: \'sm\'}, [button(\'One\'), button(\'Two\'), button(\'Three\')])',
			'page.grid({justifyItems: \'center\', $style: {minHeight: \'100vh\'}}, [input({$model: form, $field: \'email\', placeholder: \'you@example.com\'})])'
		]
	}
};

registerNodeSpec(gridSpec);
