import {GENERATED_FIELDS} from '../spec/button.ts';
import {composeFields} from './std.ts';
import type {NodeSpec} from '../types.ts';

export const buttonSpec: NodeSpec = {
	type: '$hx-button',
	description: 'Button element.',
	fields: composeFields(GENERATED_FIELDS),
	element: GENERATED_FIELDS.base,
	authoring: {
		factories: ['button'],
		call: 'button(text, options?) — text is a string or a page node; the options object may be omitted.',
		notes: 'DOM events go in the events group; onClick uses the (event, model, context) signature and is protected by the repeated-event (AEMT) guard.'
	}
};
