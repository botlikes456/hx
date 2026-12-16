import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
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
		notes: 'flex.horizontal sets direction dir-x, flex.vertical sets dir-y; the bare factory leaves direction to HxFlex, which defaults to dir-x. Children are flex items placed with flexGrow/flexAlignSelf and gapX/gapY; grid placement props on children do nothing. A flex node itself can take gridColumnSpan when it is a direct child of an HxGrid. Layout: direction defaults dir-x, wrap defaults true (set wrap false for single-line rows), alignItems normal stretches items, default gapX 24px and gapY 0; gapX tokens xs..xl are 8/16/24/32/40px while gapY are 4/8/12/16/20px; children use flexGrow/flexAlignSelf; use paddingT/paddingB because paddingY is shadowed.',
		wraps: 'page.flex',
		examples: [
			'flex.vertical([button(\'Save\')])',
			'flex.horizontal({gapX: \'md\', alignItems: \'center\'}, [label(\'Name\'), input({$model: user, $field: \'name\'})])',
			'page.flex.vertical({gapY: \'md\', $attrs: {\'data-testid\': \'root\'}}, [flex.horizontal([label(\'Order\'), input({$model: user, $field: \'name\', placeholder: \'Type a name\'})]), button(\'Save\', {$events: {onClick: save}})])'
		]
	}
};

registerNodeSpec(flexSpec);
