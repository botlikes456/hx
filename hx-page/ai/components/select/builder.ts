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
		notes: 'Options labels accept page nodes; options functions receive ($model, context) and may return a promise. Supports popup behavior options, $check and $label. placeholderKey, filterPlaceholderKey, optionsOnLoadKey, noOptionsKey, option label/selectedLabel and $label are rendered through HxLabel with adapted select/popup/placeholder CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: control height 32px padding 8px X / 4px Y; popup is at least trigger width (sameWidthAtMinimum true), maxPopupHeight 258px (8 rows*32+2 border), filter auto-enables at option count >= 8 (config min 8); filter is client-side on loaded labels and survives option reloads; selected label truncates with ellipsis; clear button shows only with a value; popup has no focus trap.',
		examples: [
			'select({$model: form, $field: \'tier\', options: [{value: \'basic\', label: \'Basic\'}, {value: \'pro\', label: \'Pro\'}]})',
			'select({$model: form, $field: \'department\', options: loadDepartments, optionsDependsOn: \'company\', filter: true, sort: true, clearable: true})',
			'select({$model: form, $field: \'owner\', options: users, popupPosition: \'bottom\', popupAlignTo: \'right\', $label: \'Owner\', $check: {handle: (_e, m) => m.owner ? undefined : \'Required\'}})'
		]
	}
};

registerNodeSpec(selectSpec);
