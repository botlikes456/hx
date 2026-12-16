import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const inputSpec: NodeSpec = {
	type: '$hx-input',
	description: 'Text input: the value is always read from and written to the model through $model/$field.',
	// the shared $model/$field descriptions stay optional, but an input cannot render without them
	fields: composeFields(FIELDS, WITH_CHECK_FIELDS).map((field) =>
		field.name === '$model' || field.name === '$field' ? {...field, required: true, optional: (void 0)} : field
	),
	element: FIELDS.base,
	authoring: {
		factories: ['input', 'input.pwd'],
		call: 'input(options) / input.pwd(options) — $model and $field are required and bind the value to the reactive model; there is no text argument.',
		notes: 'input.pwd writes the password input type; the bare input constructor leaves it to HxInput. DOM events go in the events group; handlers use the (event, model, context) signature and onClick is protected by the repeated-event (AEMT) guard. With $check the input renders through the pre-built HxWithCheckInput wrapper.',
		examples: [
			'input({$model: user, $field: \'name\'})',
			'input.pwd({$model: user, $field: \'password\', placeholder: \'At least 8 characters\'})',
			'input({$model: user, $field: \'site\', placeholder: \'example.com\', prefix: [\'https://\'], suffix: [label(\'.com\')], $box: {$attrs: {\'data-testid\': \'site-box\'}}, $readonly: {on: \'locked\', handle: (_event, model) => model.locked}})',
			'input({$model: user, $field: \'email\', $check: {handle: (event, model) => model.email?.includes(\'@\') ? undefined : \'Email must contain @\'}})'
		]
	}
};

registerNodeSpec(inputSpec);
