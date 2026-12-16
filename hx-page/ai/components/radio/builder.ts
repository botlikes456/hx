import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const radioSpec: NodeSpec = {
	type: '$hx-radio',
	description: 'Single radio control bound to the reactive model through $model/$field.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['radio'],
		call: 'radio(text?, options?) — text may be supplied first; $field is required and $model may be inherited.',
		notes: 'Uses $check through HxWithCheckRadio and $label through HxWithLabel; allowUnchecked permits clearing an already selected radio.',
		examples: [
			'radio(\'Standard\', {$model: form, $field: \'shipping\'})',
			'radio({$model: form, $field: \'tier\', text: \'Gold\', values: [\'gold\', \'standard\'], allowUnchecked: true})',
			'radio(\'Priority\', {$model: form, $field: \'priority\', $label: \'Shipping tier\', $check: {handle: (_e, m) => m.priority ? undefined : \'Choose a tier\'}})'
		]
	}
};

registerNodeSpec(radioSpec);
