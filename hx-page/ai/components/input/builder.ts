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
		factories: ['input', 'input.pwd'],
		call: 'input(options) / input.pwd(options) — $field is required and binds the value to the reactive model; $model is required unless inherited from an ancestor flex/grid container; there is no text argument.',
		notes: 'input.pwd writes the password input type; the bare input constructor leaves it to HxInput. $model can be omitted inside a flex/grid container that provides it (the model is inherited from the parent); set it only when the input needs a different model than the inherited one. DOM events go in the events group; handlers use the (event, model, context) signature and onClick is protected by the repeated-event (AEMT) guard. With $check the input renders through the pre-built HxWithCheckInput wrapper. With $label or $labelTooltip the input renders through HxWithLabel (wrapping HxWithCheckInput too when both are set).',
		examples: [
			'input({$model: user, $field: \'name\'})',
			'input.pwd({$model: user, $field: \'password\', placeholder: \'At least 8 characters\'})',
			'input({$model: user, $field: \'site\', placeholder: \'example.com\', prefix: [\'https://\'], suffix: [label(\'.com\')], $box: {$attrs: {\'data-testid\': \'site-box\'}}, $readonly: {on: \'locked\', handle: (_event, model) => model.locked}})',
			'input({$model: user, $field: \'email\', $label: \'Email\', $labelTooltip: {content: \'Required\', icon: \'required\'}, $check: {handle: (event, model) => model.email?.includes(\'@\') ? undefined : \'Email must contain @\'}})'
		]
	}
};

registerNodeSpec(inputSpec);
