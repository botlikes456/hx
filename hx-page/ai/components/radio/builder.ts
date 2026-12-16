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
		notes: 'Uses $check through HxWithCheckRadio and $label through HxWithLabel; allowUnchecked permits clearing an already selected radio. text and $label are rendered through HxLabel with adapted radio state CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: row height 32px, padding-y 4px, padding-right 8px, 22px icon span, label padding-left 10px; ARIA span not native input; Enter toggles false by default, Space true; values default [true, false]; allowUnchecked defaults false.',
		examples: [
			'radio(\'Standard\', {$model: form, $field: \'shipping\'})',
			'radio({$model: form, $field: \'tier\', text: \'Gold\', values: [\'gold\', \'standard\'], allowUnchecked: true})',
			'radio(\'Priority\', {$model: form, $field: \'priority\', $label: \'Shipping tier\', $check: {handle: (_e, m) => m.priority ? undefined : \'Choose a tier\'}})'
		]
	}
};

registerNodeSpec(radioSpec);
