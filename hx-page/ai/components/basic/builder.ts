import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const basicSpec: NodeSpec = {
	type: '$hx-basic',
	description: 'Semantic basic element (HxMain, HxSection, HxDiv, HxSpan, HxP, lists, headings, ...) or HxFragment; carries the model to its children.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD], {tooltip: false}),
	element: FIELDS.base,
	authoring: {
		factories: ['basic'],
		call: 'basic(tag, options?, children?) — tag is one of the HxBasicTag values; options and children may be omitted.',
		notes: 'Basic elements do not support the HxCommonProps size/spacing tokens, grid placement props, $visible/$disabled or $tooltip; they only accept $model and the $attrs/$style/$events groups. $events handlers use the (event, model, context) signature. The "fragment" tag renders HxFragment and requires a model (own or inherited). Because basic cannot carry gridColumnSpan, wrap it in box/flex/grid when it sits in a grid. Layout: block/inline semantic elements with no flex/grid layout; as block children they take full width; wrap in box/flex/grid for layout or grid placement.',
		examples: [
			'basic(\'section\', [label(\'Details\')])',
			'basic(\'h2\', {$attrs: {className: \'title\'}}, [\'Order summary\'])',
			'basic(\'div\', {$model: form, $style: {display: \'flex\'}, $events: {onClick: (_e, model) => console.log(model)}}, [input({$field: \'name\'})])'
		]
	}
};

registerNodeSpec(basicSpec);
