import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const buttonSpec: NodeSpec = {
	type: '$hx-button',
	description: 'Button element.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['button'],
		call: 'button(text, options?) — text is a string or a page node; the options object may be omitted.',
		notes: 'DOM events go in the events group; onClick uses the (event, model, context) signature and is protected by the repeated-event (AEMT) guard.',
		examples: [
			'button(\'Save\')',
			'button(\'Delete\', {color: \'danger\', variant: \'outline\'})',
			'button(\'Save\', {$disabled: (m) => !m.valid, $events: {onClick: save}, $tooltip: \'Saves the current order\', $style: {minWidth: \'lg\'}})'
		]
	}
};

registerNodeSpec(buttonSpec);
