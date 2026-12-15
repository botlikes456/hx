import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';

export const componentSpec: NodeSpec = {
	type: 'component',
	description: 'Advanced escape hatch for a component without a dedicated constructor.',
	fields: [
		{name: 'component', required: true, type: 'ElementType', description: 'React component or tag name.'},
		{name: 'props', optional: true, type: 'object', description: 'Props passed to the component.'},
		{name: '$children', optional: true, type: 'PageContentOrReactNode[]', description: 'Nested page nodes.'}
	],
	authoring: {
		factories: ['component'],
		call: 'component(component, props?, children?) — prefer a semantic constructor when one exists.',
		examples: [
			'component(\'span\', {children: \'Plain text\'})',
			'component(SomeReactComponent, {title: \'Details\'}, [button(\'Inner\')])'
		]
	}
};

registerNodeSpec(componentSpec);
