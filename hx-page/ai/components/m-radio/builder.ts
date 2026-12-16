import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const mRadioSpec: NodeSpec = {
	type: '$hx-m-radio',
	description: 'Multi-option radio group with static or dynamic option sources.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['mRadio'],
		call: 'mRadio({options, $model?, $field, ...options}) — options and $field are required; $model may be inherited.',
		notes: 'Options may be a static array or a (possibly async) function; option labels accept page nodes. Supports direction/lanes layout, $check and $label.',
		examples: [
			'mRadio({$model: form, $field: \'plan\', options: [{value: \'basic\', label: \'Basic\'}, {value: \'pro\', label: \'Pro\'}]})',
			'mRadio({$model: form, $field: \'size\', options: sizes, direction: \'dir-x\', lanes: 3, gapX: \'sm\'})',
			'mRadio({$model: form, $field: \'status\', options: statuses, $label: \'Status\', $check: {handle: (_e, m) => m.status ? undefined : \'Choose one\'}})'
		]
	}
};

registerNodeSpec(mRadioSpec);
