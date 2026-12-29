import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const iconSpec: NodeSpec = {
	type: '$hx-icon',
	description: 'One of the built-in SVG icon components, selected by preset name.',
	fields: composeFields(FIELDS, [], {domGroups: false, tooltip: false}),
	element: FIELDS.base,
	authoring: {
		factories: ['icon'],
		call: 'icon(name, options?) — name is one of the HxIconName presets.',
		notes: 'Icons accept margins, $style and $attrs (DOM attributes including data-*); they do not support HxCommonProps, $visible, tools or event handlers. Use icons as content inside buttons, labels or callouts.',
		examples: [
			'icon(\'info\')',
			'icon(\'caret-down\', {marginL: 4})',
			'icon(\'magnifying-glass\', {$style: {color: \'primary\'}, $attrs: {\'data-testid\': \'search-icon\'}})'
		]
	}
};

registerNodeSpec(iconSpec);
