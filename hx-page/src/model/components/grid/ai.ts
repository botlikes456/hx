import type {NodeSpec} from '../../types';

const GAP_VALUES = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const ALIGN_VALUES = ['start', 'center', 'end', 'stretch'] as const;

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
			name: 'align',
			required: false,
			type: 'Align',
			values: ALIGN_VALUES,
			description: 'Cross-axis alignment of the children.'
		}
	]
};
