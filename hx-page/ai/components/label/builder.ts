import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const labelSpec: NodeSpec = {
	type: '$hx-label',
	description: 'Label element: static text (i18n-aware with the "~key" syntax) or a value read from the model.',
	fields: composeFields(FIELDS, WITH_LABEL_FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['label'],
		call: 'label(text?, options?) — text may be omitted when the label is bound to the model through $model/$field; the options object may be omitted.',
		notes: 'DOM events go in the events group; onClick uses the (event, model, context) signature and is protected by the repeated-event (AEMT) guard. With $label or $labelTooltip the label renders through HxWithLabel. Scenario styling hooks are opt-in data-hx-* attributes passed through $attrs: data-hx-label-input-embed marks a label embedded in an input prefix/suffix, data-hx-label-input-prefix/-suffix add side padding and deduplicate spacing between adjacent text labels (do not use them on icon labels), and data-hx-label-svg-icon marks icon labels. Layout: inline-flex, min-height 32px, line-height 22px, padding-y 5px, ellipsis overflow; paddingX text-indent = 8px; opaque label stretches full width as a flex-column child; i18n keys start with ~ and literal tilde escapes as \\~; valueUseI18N defaults false for model values; many component text props wrap values in HxLabel, so pass strings there rather than label nodes.',
		examples: [
			'label(\'Order number\')',
			'label({$model: order, $field: \'no\'})',
			'label(\'Contact\', {$label: \'Section\', $labelTooltip: {content: \'Shown above the label\', icon: \'info\'}})',
			'label({$model: order, $field: \'createdAt\', format: \'df\', color: \'primary\', valueUseI18N: true})',
			'label(\'$\', {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-input-prefix\']})'
		]
	}
};

registerNodeSpec(labelSpec);
