import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const boxSpec: NodeSpec = {
	type: '$hx-box',
	description: 'Box container for grouping content with shared spacing, borders and model propagation.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['box'],
		call: 'box(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'The box passes its resolved model to direct child components (resolving $field first), so nested inputs may omit $model.',
		examples: [
			'box([label(\'Card content\')])',
			'box({border: true, borderRadius: \'md\', paddingX: \'md\', paddingY: \'sm\'}, [label(\'Card\')])',
			'box({border: true, paddingX: \'md\', $model: form, $field: \'profile\', $attrs: {\'data-testid\': \'profile-box\'}}, [input({$field: \'name\'}), input({$field: \'email\'})])'
		]
	}
};

registerNodeSpec(boxSpec);
