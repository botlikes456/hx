import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const separatorSpec: NodeSpec = {
	type: '$hx-separator',
	description: 'Visual divider between content sections, horizontal or vertical.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['separator'],
		call: 'separator(options?)',
		notes: 'A leaf node with no children. Spacing uses marginX/marginY; size controls line length or vertical height.',
		examples: [
			'separator()',
			'separator({direction: \'dir-y\', marginX: \'md\', size: \'lg\'})',
			'separator({color: \'primary\', marginY: \'md\', $attrs: {\'data-testid\': \'divider\'}})'
		]
	}
};

registerNodeSpec(separatorSpec);
