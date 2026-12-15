import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec/common';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const flexSpec: NodeSpec = {
	type: '$hx-flex',
	description: 'Flex container. Use flex.horizontal or flex.vertical for a nested layout group.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['flex', 'flex.horizontal', 'flex.vertical'],
		call: 'factory(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'flex.horizontal sets direction dir-x, flex.vertical sets dir-y; the bare factory leaves direction to HxFlex, which defaults to dir-x.',
		wraps: 'page.flex',
		examples: [
			'flex.vertical([button(\'Save\')])',
			'flex.horizontal({gapX: \'md\', alignItems: \'center\'}, [label(\'Name\'), input({$model: user, $field: \'name\'})])',
			'page.flex.vertical({gapY: \'md\', $attrs: {\'data-testid\': \'root\'}}, [flex.horizontal([label(\'Order\'), input({$model: user, $field: \'name\', placeholder: \'Type a name\'})]), button(\'Save\', {$events: {onClick: save}})])'
		]
	}
};

registerNodeSpec(flexSpec);
