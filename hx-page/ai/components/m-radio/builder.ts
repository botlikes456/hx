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
		notes: 'Options may be a static array or a (possibly async) function; option labels accept page nodes. Supports direction/lanes layout (dir-x with lanes uses an internal CSS grid of that many columns for the generated options, not gridColumnSpan), $check and $label. optionsOnLoadKey, noOptionsKey, option label and $label are rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout: default direction dir-y; default gaps 8px X and 0 Y; each option is a 32px row; dir-x with lanes 1..10 uses an internal CSS grid of that many auto columns.',
		examples: [
			'mRadio({$model: form, $field: \'plan\', options: [{value: \'basic\', label: \'Basic\'}, {value: \'pro\', label: \'Pro\'}]})',
			'mRadio({$model: form, $field: \'size\', options: sizes, direction: \'dir-x\', lanes: 3, gapX: \'sm\'})',
			'mRadio({$model: form, $field: \'status\', options: statuses, $label: \'Status\', $check: {handle: (_e, m) => m.status ? undefined : \'Choose one\'}})'
		]
	}
};

registerNodeSpec(mRadioSpec);
