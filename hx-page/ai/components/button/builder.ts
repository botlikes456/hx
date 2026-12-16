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
		notes: 'DOM events go in the events group; onClick uses the (event, model, context) signature and is protected by the repeated-event (AEMT) guard. Static text passed as text is wrapped in HxLabel internally for i18n and button label styling; pass plain strings or ~i18n keys, not label(...) nodes. Layout: height 32px, paddingX 16px, vertical padding 4px, 1px border, radius 4px; inner label height 30px; uppercase defaults true (model-bound text ignores uppercase; set uppercase false for sentence case); icon buttons are 32px square with zero padding; data-hx-button-min-width sets min-width 100px.',
		examples: [
			'button(\'Save\')',
			'button(\'Delete\', {color: \'danger\', variant: \'outline\'})',
			'button(\'Save\', {$disabled: (m) => !m.valid, $events: {onClick: save}, $tooltip: \'Saves the current order\', $style: {minWidth: \'lg\'}})'
		]
	}
};

registerNodeSpec(buttonSpec);
