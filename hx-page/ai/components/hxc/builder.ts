import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const hxcSpec: NodeSpec = {
	type: 'hxc',
	description: 'Generic HX component escape hatch: renders an HX React component with page shared props ($model/$field, HX common props, reactive state, DOM groups and tooltip). Prefer a dedicated semantic constructor when one exists.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['hxc'],
		call: 'hxc(component, options?, children?) — options flatten HX shared fields and component-specific props; shared fields are stored on the node and the rest under props. Use rc() for standard React components that do not use HX props.',
		notes: 'The component receives HX-style props: $model/$field, $visible/$change/$disabled/$readonly, HX common layout tokens, $attrs/$style/$events and rendered $tooltip; $children are rendered as page content. When $model is omitted, parent HX layout containers can provide it through their normal model propagation. Unlike rc(), this node understands HX shared props and validates them.',
		examples: [
			'hxc(HxInput, {$model: form, $field: \'name\', paddingX: \'sm\'})',
			'hxc(HxInput, {$model: form, $field: \'email\', selectAll: true, $attrs: {\'data-testid\': \'email-input\'}})',
			'hxc(HxBox, {$model: form, $field: \'profile\', border: true, borderRadius: \'md\', paddingX: \'md\'}, [input({$field: \'name\'})])'
		]
	}
};

registerNodeSpec(hxcSpec);
