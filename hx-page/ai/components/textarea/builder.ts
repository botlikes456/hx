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
		notes: 'With $check the textarea renders through HxWithCheckTextarea; with $label/$labelTooltip through HxWithLabel (composed together when both are set). The $box groups map to the wrapper div, and $checkBox is merged into it when validation is enabled. placeholder and $label are rendered through HxLabel with adapted placeholder/label CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: wrapper CSS grid 1fr auto; default rows 5 (min-height border*2 + vertical padding*2 + 22px*rows, about 120px for 5 rows), resize none, selectAll true, emitChangeDelay 150ms; autoRows takes effect only when the numeric cap is greater than rows; placeholder is an overlay shown even disabled/readonly while empty; charLimit is display-only and hidden when disabled/readonly.',
		examples: [
			'textarea({$model: form, $field: \'notes\'})',
			'textarea({$model: form, $field: \'description\', rows: 4, resize: \'dir-y\', charLimit: 200, placeholder: \'Describe the issue\'})',
			'textarea({$model: form, $field: \'notes\', $label: \'Notes\', $labelTooltip: {content: \'Optional\', icon: \'info\'}, $check: {handle: (_e, m) => m.notes ? undefined : \'Required\'}, $box: {$attrs: {\'data-testid\': \'notes-box\'}}})'
		]
	}
};

registerNodeSpec(textareaSpec);
