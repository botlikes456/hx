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
		notes: 'The bound model value is an array (or transformed with toModel/fromModel). Options labels accept page nodes; supports $check and $label. placeholderKey, filterPlaceholderKey, optionsOnLoadKey, noOptionsKey, option label/selectedLabel and $label are rendered through HxLabel with adapted select/popup/placeholder CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: control height 32px; selected chips are 26px high with 8px horizontal padding and 4px radius, container vertical padding 2px, gaps 8px X / 4px Y; non-compact wraps chips, compact keeps one line and collapses overflow into +N; selected options sort top in compact popup; clearable defaults true; empty selection writes undefined.',
		examples: [
			'mSelect({$model: form, $field: \'tags\', options: tags})',
			'mSelect({$model: form, $field: \'members\', options: loadMembers, optionsDependsOn: \'team\', compact: true, clearable: true, filter: true})',
			'mSelect({$model: form, $field: \'categories\', options: categories, $label: \'Categories\', $check: {handle: (_e, m) => m.categories?.length ? undefined : \'Choose one\'}})'
		]
	}
};

registerNodeSpec(mSelectSpec);
