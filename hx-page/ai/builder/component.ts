import type {NodeSpec} from '../types.ts';

export const componentSpec: NodeSpec = {
	type: 'component',
	description: 'Advanced escape hatch for a component without a dedicated constructor.',
	fields: [
		{name: 'component', required: true, type: 'ElementType', description: 'React component or tag name.'},
		{name: 'props', required: false, type: 'object', description: 'Props passed to the component.'},
		{name: 'children', required: false, type: 'PageContentNode[]', description: 'Nested page nodes.'}
	],
	authoring: {
		factories: ['component'],
		call: 'component(component, props?, children?) — prefer a semantic constructor when one exists.'
	}
};
