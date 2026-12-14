import type {NodeSpec} from '../../types';

const GAP_VALUES = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const JUSTIFY_ITEMS_VALUES = ['normal', 'start', 'end', 'center', 'stretch'] as const;
const JUSTIFY_CONTENT_VALUES = [
	'normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly'
] as const;
const ALIGN_ITEMS_VALUES = ['normal', 'start', 'end', 'center', 'stretch', 'baseline'] as const;
const ALIGN_CONTENT_VALUES = [
	'normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly'
] as const;

export const gridSpec: NodeSpec = {
	type: '$hx-grid',
	description: 'Grid container.',
	fields: [
		{name: 'children', required: true, type: 'PageContentNode[]', description: 'Nodes placed in the grid.'},
		{
			name: 'columns',
			required: false,
			type: 'HxGridColumns',
			values: ['12', '15', '16'],
			description: 'Column count; defaults to 12.'
		},
		{name: 'gapX', required: false, type: 'HxGap', values: GAP_VALUES, description: 'Space between columns.'},
		{name: 'gapY', required: false, type: 'HxGap', values: GAP_VALUES, description: 'Space between rows.'},
		{
			name: 'justifyItems',
			required: false,
			type: 'HxGridJustifyItems',
			values: JUSTIFY_ITEMS_VALUES,
			description: 'Inline axis alignment of a grid item inside its own cell.'
		},
		{
			name: 'justifyContent',
			required: false,
			type: 'HxGridJustifyContent',
			values: JUSTIFY_CONTENT_VALUES,
			description: 'Inline axis distribution of the grid tracks.'
		},
		{
			name: 'alignItems',
			required: false,
			type: 'HxGridAlignItems',
			values: ALIGN_ITEMS_VALUES,
			description: 'Block axis alignment of a grid item inside its own row.'
		},
		{
			name: 'alignContent',
			required: false,
			type: 'HxGridAlignContent',
			values: ALIGN_CONTENT_VALUES,
			description: 'Block axis distribution of the grid rows.'
		}
	]
};
