import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const selectSpec: NodeSpec = {
	type: '$hx-select',
	description: 'Single-select dropdown with static, sync or async options, filtering, sorting and popup positioning.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['select'],
		call: 'select({options, $model?, $field, ...options}) — options and $field are required; $model may be inherited.',
		notes: 'Options labels accept page nodes; options functions receive ($model, context) and may return a promise. Supports popup behavior options, $check and $label.',
		examples: [
			'select({$model: form, $field: \'tier\', options: [{value: \'basic\', label: \'Basic\'}, {value: \'pro\', label: \'Pro\'}]})',
			'select({$model: form, $field: \'department\', options: loadDepartments, optionsDependsOn: \'company\', filter: true, sort: true, clearable: true})',
			'select({$model: form, $field: \'owner\', options: users, popupPosition: \'bottom\', popupAlignTo: \'right\', $label: \'Owner\', $check: {handle: (_e, m) => m.owner ? undefined : \'Required\'}})'
		]
	}
};

registerNodeSpec(selectSpec);
