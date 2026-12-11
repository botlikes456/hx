import type {NodeSpec} from '../../types';

export const componentSpec: NodeSpec = {
	type: 'component',
	description: 'Advanced escape hatch for a component without a dedicated constructor.',
	fields: [
		{name: 'component', required: true, type: 'ElementType', description: 'React component or tag name.'},
		{name: 'props', required: false, type: 'object', description: 'Props passed to the component.'},
		{name: 'children', required: false, type: 'PageContentNode[]', description: 'Nested page nodes.'}
	]
};
