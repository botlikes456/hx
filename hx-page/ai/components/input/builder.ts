import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const inputSpec: NodeSpec = {
	type: '$hx-input',
	description: 'Text input: the value is always read from and written to the model through $model/$field.',
	// $field is always required; $model may be inherited from an ancestor flex/grid container
	fields: composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]).map((field) =>
		field.name === '$field' ? {...field, required: true, optional: (void 0)} : field
	),
	element: FIELDS.base,
	authoring: {
		factories: ['input', 'input.text', 'input.pwd', 'input.number', 'input.integer', 'input.datetime'],
		call: 'input(options) / input.text(options) / input.pwd(options), or input.number/integer/datetime(pattern, options) — $field is required and binds the value to the reactive model; $model is required unless inherited from an ancestor flex/grid container; format constructors take the pattern first.',
		notes: 'input.text / input.pwd write the text/password input type; the bare input constructor leaves it to HxInput. Format inputs use input.number(pattern, options), input.integer(pattern, options) or input.datetime(pattern, options); datetime patterns additionally accept valueFormat, defaultValue and charPlaceholderOnEmpty. $model can be omitted inside a flex/grid container that provides it (the model is inherited from the parent); set it only when the input needs a different model than the inherited one. DOM events go in the events group; handlers use the (event, model, context) signature and onClick is protected by the repeated-event (AEMT) guard. With $check the input renders through the pre-built HxWithCheckInput wrapper. With $label or $labelTooltip the input renders through HxWithLabel (wrapping HxWithCheckInput too when both are set). For embedded prefix/suffix adornments, wrap content in label(...) and set data-hx-label-input-embed plus data-hx-label-input-prefix/-suffix on text labels; icon labels use data-hx-label-input-embed plus data-hx-label-svg-icon without the prefix/suffix marker. These are opt-in styling hooks (see the scenario-specific-style-hooks pattern and styling-hooks reference topic). placeholder and $label are rendered through HxLabel with adapted placeholder/label CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout/behavior: input box height 32px, padding 8px X / 4px Y, 1px border, radius 4px; placeholder is an absolute HxLabel overlay hidden while disabled or readonly; empty input commits undefined (never empty string); emitChangeDelay defaults 150ms (model written silently immediately, change event delayed; external model changes within the delay can make event payload stale); emitChangeOnBlur writes silently and emits on blur/Enter; selectAll defaults true.',
		examples: [
			'input({$model: user, $field: \'name\'})',
			'input.text({$model: user, $field: \'name\', placeholder: \'Your name\'})',
			'input.pwd({$model: user, $field: \'password\', placeholder: \'At least 8 characters\'})',
			'input.number(\'@ngd8f2x\', {$model: user, $field: \'amount\'})',
			'input.datetime(\'@d/ymd :hns\', {$model: user, $field: \'createdAt\', valueFormat: \'y/m/dTh:n:s\'})',
			'input({$model: user, $field: \'price\', placeholder: \'0.00\', prefix: [label(\'$\', {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-input-prefix\']})], suffix: [label(\'USD\', {$attrs: [\'data-hx-label-input-embed\', \'data-hx-label-input-suffix\']})], $box: {$attrs: {\'data-testid\': \'price-box\'}}, $readonly: {on: \'locked\', handle: (_event, model) => model.locked}})',
			'input({$model: user, $field: \'email\', $label: \'Email\', $labelTooltip: {content: \'Required\', icon: \'required\'}, $check: {handle: (event, model) => model.email?.includes(\'@\') ? undefined : \'Email must contain @\'}})'
		]
	}
};

registerNodeSpec(inputSpec);
