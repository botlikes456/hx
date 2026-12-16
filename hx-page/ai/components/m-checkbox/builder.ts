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
		notes: 'Options may be a static array or a (possibly async) function; option labels accept page nodes and selected labels. Supports maxChecked, toModel/fromModel, $check and $label. direction dir-x with lanes lays options out in an internal CSS grid of that many columns; options are generated, not page children, so gridColumnSpan does not apply to them. optionsOnLoadKey, noOptionsKey, option label and $label are rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout: default direction dir-y; default gaps 8px X and 0 Y; each option is a 32px row; dir-x with lanes 1..10 uses an internal CSS grid of that many auto columns.',
		examples: [
			'mCheckbox({$model: form, $field: \'tags\', options: [{value: \'a\', label: \'Alpha\'}, {value: \'b\', label: \'Beta\'}]})',
			'mCheckbox({$model: form, $field: \'features\', options: loadFeatures, optionsDependsOn: \'plan\', direction: \'dir-x\', lanes: 2, gapX: \'sm\'})',
			'mCheckbox({$model: form, $field: \'roles\', options: roles, maxChecked: 3, $label: \'Roles\', $check: {handle: (_e, m) => m.roles?.length ? undefined : \'Choose one\'}})'
		]
	}
};

registerNodeSpec(mCheckboxSpec);
