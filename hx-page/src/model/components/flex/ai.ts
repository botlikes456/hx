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
			required: false,
			type: 'HxDirection',
			values: DIRECTION_VALUES,
			description: 'Layout direction. flex.horizontal sets dir-x, flex.vertical sets dir-y; the bare flex constructor leaves it to HxFlex, which defaults to dir-x.'
		},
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
		{name: 'wrap', required: false, type: 'boolean', description: 'Allow children to wrap onto multiple lines.'},
		{
			name: 'attrs',
			required: false,
			type: 'Record<string, unknown>',
			description: 'Pass-through DOM attributes, including data-* values; kept apart from component props.'
		},
		{
			name: 'style',
			required: false,
			type: 'CSSProperties',
			description: 'Inline CSS; kept apart from props and attributes.'
		},
		{
			name: 'events',
			required: false,
			type: 'Record<onXxx, HxSyntheticEventHandler>',
			description: 'DOM event handlers with the (event, model, context) signature; kept apart from props.'
		},
		{
			name: 'tooltip',
			required: false,
			type: 'string | PageContentNode | {content: string | PageContentNode, position?, showDelay?, hideDelay?}',
			description: 'Tooltip content and placement; content may be a page node. Kept apart from props.'
		},
		{name: 'children', required: true, type: 'PageContentNode[]', description: 'Nested nodes, written after the parent options.'}
	]
};
