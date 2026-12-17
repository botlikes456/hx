import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const optionsLabelSpec: NodeSpec = {
	type: '$hx-options-label',
	description: 'Label that renders the display text of the option selected in the model (or a list of selected options).',
	fields: markRequired(composeFields(FIELDS, WITH_LABEL_FIELDS), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['optionsLabel'],
		call: 'optionsLabel({options, $model?, $field, ...options}) — options and $field are required; $model may be inherited.',
		notes: 'Reads the value at $field and maps it through the option labels (or selectedLabel); handles loading, empty, not-found and array values. Supports $label wrapping. optionsOnLoadKey, noOptionsKey, optionNotFoundKey and option label/selectedLabel are rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes.',
		examples: [
			'optionsLabel({$model: form, $field: \'tier\', options: tiers})',
			'optionsLabel({$model: form, $field: \'tags\', options: loadTags, optionsDependsOn: \'tenant\', optionNotFoundKey: \'Unknown tag\'})',
			'optionsLabel({$model: form, $field: \'status\', options: statuses, $label: \'Current status\', optionNotFoundKey: \'Unknown status\'})'
		]
	}
};

registerNodeSpec(optionsLabelSpec);
