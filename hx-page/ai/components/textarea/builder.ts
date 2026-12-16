import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const textareaSpec: NodeSpec = {
	type: '$hx-textarea',
	description: 'Multiline text input bound to the reactive model through $model/$field.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['textarea'],
		call: 'textarea(options) — $field is required; $model is required unless inherited from an ancestor container.',
		notes: 'With $check the textarea renders through HxWithCheckTextarea; with $label/$labelTooltip through HxWithLabel (composed together when both are set). The $box groups map to the wrapper div, and $checkBox is merged into it when validation is enabled.',
		examples: [
			'textarea({$model: form, $field: \'notes\'})',
			'textarea({$model: form, $field: \'description\', rows: 4, resize: \'dir-y\', charLimit: 200, placeholder: \'Describe the issue\'})',
			'textarea({$model: form, $field: \'notes\', $label: \'Notes\', $labelTooltip: {content: \'Optional\', icon: \'info\'}, $check: {handle: (_e, m) => m.notes ? undefined : \'Required\'}, $box: {$attrs: {\'data-testid\': \'notes-box\'}}})'
		]
	}
};

registerNodeSpec(textareaSpec);
