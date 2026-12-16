import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const formatInputSpec: NodeSpec = {
	type: '$hx-format-input',
	description: 'Formatted input for number, integer and datetime patterns, bound to the reactive model through $model/$field.',
	fields: markRequired(composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]), ['$field']),
	element: FIELDS.base,
	authoring: {
		factories: ['input.number', 'input.integer', 'input.datetime'],
		call: 'input.number(pattern, options), input.integer(pattern, options) or input.datetime(pattern, options) — the pattern is passed first and $field is required in options; $model may be inherited.',
		notes: 'The factory selects the pattern kind and its allowed options: number (@n...) and integer (@i...) accept the common input options; datetime (@d...) additionally accepts valueFormat, defaultValue and charPlaceholderOnEmpty, which are packed into HxFormatInput options. Parsed pattern objects are also accepted. $check and $label compose through HxWithCheckFormatInput and HxWithLabel. placeholder and $label are rendered through HxLabel with adapted placeholder/label CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout/behavior: inherits the 32px input box with absolute placeholder; empty commits undefined; emitChangeDelay defaults 150ms; there is no range validation (2024/13/40 passes through); datetime patterns emit the full valueFormat with missing parts from defaultValue or 0; number formatting truncates rather than rounds; unknown patterns downgrade to HxInput.',
		examples: [
			'input.number(\'@ngd8f2x\', {$model: form, $field: \'price\'})',
			'input.integer({type: \'integer\', min: 0, max: 120}, {$model: form, $field: \'age\', placeholder: \'Age\'})',
			'input.datetime(\'@d/ymd :hns\', {$model: form, $field: \'createdAt\', valueFormat: \'y/m/dTh:n:s\', charPlaceholderOnEmpty: true, $label: \'Created at\', $box: {$attrs: {\'data-testid\': \'created-box\'}}})'
		]
	}
};

registerNodeSpec(formatInputSpec);
