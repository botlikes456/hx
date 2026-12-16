import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const mCheckboxSpec: NodeSpec = {
	type: '$hx-m-checkbox',
	description: 'Multi-option checkbox group with static or dynamic option sources.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['mCheckbox'],
		call: 'mCheckbox({options, $model?, $field, ...options}) — options and $field are required; $model may be inherited.',
		notes: 'Options may be a static array or a (possibly async) function; option labels accept page nodes and selected labels. Supports maxChecked, toModel/fromModel, $check and $label.',
		examples: [
			'mCheckbox({$model: form, $field: \'tags\', options: [{value: \'a\', label: \'Alpha\'}, {value: \'b\', label: \'Beta\'}]})',
			'mCheckbox({$model: form, $field: \'features\', options: loadFeatures, optionsDependsOn: \'plan\', direction: \'dir-x\', lanes: 2, gapX: \'sm\'})',
			'mCheckbox({$model: form, $field: \'roles\', options: roles, maxChecked: 3, $label: \'Roles\', $check: {handle: (_e, m) => m.roles?.length ? undefined : \'Choose one\'}})'
		]
	}
};

registerNodeSpec(mCheckboxSpec);
