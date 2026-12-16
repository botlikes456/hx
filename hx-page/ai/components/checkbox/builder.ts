import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const checkboxSpec: NodeSpec = {
	type: '$hx-checkbox',
	description: 'Single checkbox bound to the reactive model through $model/$field.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['checkbox'],
		call: 'checkbox(text?, options?) — text may be supplied first; $field is required and $model may be inherited.',
		notes: 'Uses $check through HxWithCheckCheckbox and $label through HxWithLabel; supports custom checked/unchecked value tuples and keyboard toggles. text and $label are rendered through HxLabel with adapted checkbox state CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: row height 32px, padding-y 4px, padding-right 8px, 22px icon span, label padding-left 10px; ARIA span not native input; Enter toggles false by default, Space true; values default [true, false].',
		examples: [
			'checkbox(\'Accept terms\', {$model: form, $field: \'accepted\'})',
			'checkbox({$model: form, $field: \'newsletter\', text: \'Send me updates\', values: [\'Y\', \'N\'], spaceToSwitchValue: false})',
			'checkbox(\'Confirm\', {$model: form, $field: \'confirmed\', $label: \'Confirmation\', $check: {handle: (_e, m) => m.confirmed ? undefined : \'Required\'}})'
		]
	}
};

registerNodeSpec(checkboxSpec);
