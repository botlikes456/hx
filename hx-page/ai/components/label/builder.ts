import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {FIELDS} from './fields';
import type {NodeSpec} from '../../types';

export const labelSpec: NodeSpec = {
	type: '$hx-label',
	description: 'Label element: static text (i18n-aware with the "~key" syntax) or a value read from the model.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['label'],
		call: 'label(text?, options?) — text may be omitted when the label is bound to the model through $model/$field; the options object may be omitted.',
		notes: 'DOM events go in the events group; onClick uses the (event, model, context) signature and is protected by the repeated-event (AEMT) guard.',
		examples: [
			'label(\'Order number\')',
			'label({$model: order, $field: \'no\'})',
			'label({$model: order, $field: \'createdAt\', format: \'df\', color: \'primary\', valueUseI18N: true})'
		]
	}
};

registerNodeSpec(labelSpec);
