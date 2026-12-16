import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const labelSpec: NodeSpec = {
	type: '$hx-label',
	description: 'Label element: static text (i18n-aware with the "~key" syntax) or a value read from the model.',
	fields: composeFields(FIELDS, WITH_LABEL_FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['label'],
		call: 'label(text?, options?) — text may be omitted when the label is bound to the model through $model/$field; the options object may be omitted.',
		notes: 'DOM events go in the events group; onClick uses the (event, model, context) signature and is protected by the repeated-event (AEMT) guard. With $label or $labelTooltip the label renders through HxWithLabel.',
		examples: [
			'label(\'Order number\')',
			'label({$model: order, $field: \'no\'})',
			'label(\'Contact\', {$label: \'Section\', $labelTooltip: {content: \'Shown above the label\', icon: \'info\'}})',
			'label({$model: order, $field: \'createdAt\', format: \'df\', color: \'primary\', valueUseI18N: true})'
		]
	}
};

registerNodeSpec(labelSpec);
