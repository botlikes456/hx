import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const panelSpec: NodeSpec = {
	type: '$hx-panel',
	description: 'Collapsible panel with a flexible header and a grid body that propagates the model to its children.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['panel'],
		call: 'panel(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'Children are rendered in the body HxGrid and inherit the panel model. Header/body DOM groups are written as $header and $body.',
		examples: [
			'panel({title: \'Summary\'}, [label(\'Content\')])',
			'panel({title: \'Details\', collapsible: true, defaultCollapsed: true, border: true, bodyColumns: 12, bodyGapX: \'md\'}, [input({$field: \'name\'})])',
			'panel({title: label(\'Contact\'), $model: form, $field: \'contact\', $header: {$attrs: {\'data-testid\': \'contact-header\'}}, $body: {$style: {padding: \'sm\'}}}, [input({$field: \'email\'})])'
		]
	}
};

registerNodeSpec(panelSpec);
