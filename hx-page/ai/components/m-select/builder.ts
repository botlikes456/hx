import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const mSelectSpec: NodeSpec = {
	type: '$hx-m-select',
	description: 'Multi-select dropdown with static, sync or async options, filtering, sorting, compact display and label toggles.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['mSelect'],
		call: 'mSelect({options, $model?, $field, ...options}) — options and $field are required; $model may be inherited.',
		notes: 'The bound model value is an array (or transformed with toModel/fromModel). Options labels accept page nodes; supports $check and $label.',
		examples: [
			'mSelect({$model: form, $field: \'tags\', options: tags})',
			'mSelect({$model: form, $field: \'members\', options: loadMembers, optionsDependsOn: \'team\', compact: true, clearable: true, filter: true})',
			'mSelect({$model: form, $field: \'categories\', options: categories, $label: \'Categories\', $check: {handle: (_e, m) => m.categories?.length ? undefined : \'Choose one\'}})'
		]
	}
};

registerNodeSpec(mSelectSpec);
