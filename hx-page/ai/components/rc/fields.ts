import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';

export const FIELDS = [
	{name: 'component', required: true, type: 'ElementType', description: 'Standard React component or tag name.'},
	{name: 'props', optional: true, type: 'object', description: 'Props passed to the component.'},
	{name: '$children', optional: true, type: 'PageContentOrReactNode[]', description: 'Nested page nodes.'}
];

export const rcSpec: NodeSpec = {
	type: 'rc',
	description: 'Advanced escape hatch for a standard React component or tag without HX prop handling.',
	fields: FIELDS,
	authoring: {
		factories: ['rc'],
		call: 'rc(component, props?, children?) — use hxc() for HX components; prefer a semantic constructor when one exists.',
		notes: 'rc is the advanced escape hatch for standard React components and native tags only. It passes props through as-is and renders children as page content (positional React children); it does NOT resolve HX props: $model/$field/$visible/$disabled/$readonly, HX common size/spacing/cell props, $attrs/$style/$events and $tooltip are not lifted or applied. Use hxc() for HX components that follow HX prop conventions, and prefer semantic page constructors whenever they exist.',
		examples: [
			'rc(\'span\', {children: \'Plain text\'})',
			'rc(SomeReactComponent, {title: \'Details\'}, [button(\'Inner\')])'
		]
	}
};

registerNodeSpec(rcSpec);
