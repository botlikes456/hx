import type {NodeSpec} from '../../types';

const GAP_VALUES = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const ALIGN_ITEMS_VALUES = ['normal', 'start', 'end', 'center', 'stretch', 'baseline'] as const;
const JUSTIFY_CONTENT_VALUES = [
	'normal', 'start', 'end', 'center', 'space-between', 'space-around', 'space-evenly'
] as const;
const ALIGN_CONTENT_VALUES = ['normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around'] as const;
const DIRECTION_VALUES = ['dir-x', 'dir-y'] as const;

export const flexSpec: NodeSpec = {
	type: '$hx-flex',
	description: 'Flex container. Use flex.horizontal or flex.vertical for a nested layout group.',
	fields: [
		{
			name: 'direction',
			required: true,
			type: 'HxDirection',
			values: DIRECTION_VALUES,
			description: 'Layout direction, matching HxFlex: dir-x is horizontal, dir-y is vertical.'
		},
		{name: 'children', required: true, type: 'PageContentNode[]', description: 'Nodes placed along the direction.'},
		{
			name: 'gapX',
			required: false,
			type: 'HxGap',
			values: GAP_VALUES,
			description: 'Horizontal space between children.'
		},
		{
			name: 'gapY',
			required: false,
			type: 'HxGap',
			values: GAP_VALUES,
			description: 'Vertical space between children.'
		},
		{
			name: 'alignItems',
			required: false,
			type: 'HxFlexAlignItems',
			values: ALIGN_ITEMS_VALUES,
			description: 'Cross-axis alignment of the children.'
		},
		{
			name: 'justifyContent',
			required: false,
			type: 'HxFlexJustifyContent',
			values: JUSTIFY_CONTENT_VALUES,
			description: 'Main-axis distribution of the children.'
		},
		{
			name: 'alignContent',
			required: false,
			type: 'HxFlexAlignContent',
			values: ALIGN_CONTENT_VALUES,
			description: 'Cross-axis distribution of the wrapped lines.'
		},
		{name: 'wrap', required: false, type: 'boolean', description: 'Allow children to wrap onto multiple lines.'}
	]
};
