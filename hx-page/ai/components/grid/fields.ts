// AI vocabulary fields of the $hx-grid node; hand-maintained, keep in sync with the Hx component props.
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	'custom': [
		{
			'name': 'columns',
			'type': 'HxGridColumns',
			'optional': true,
			'description': 'Column count; written by the grid.c12 / grid.c15 / grid.c16 factories, never by hand. The bare grid factory leaves it to HxGrid, which defaults to 12 columns.',
			'default': 12,
			'defaultConfig': 'configHxGrid.columns'
		},
		{
			'name': 'justifyItems',
			'type': 'HxGridJustifyItems',
			'optional': true,
			'description': 'Inline axis alignment of a grid item inside its own cell (CSS justify-items)',
			'default': 'normal',
			'defaultConfig': 'configHxGrid.justifyItems'
		},
		{
			'name': 'justifyContent',
			'type': 'HxGridJustifyContent',
			'optional': true,
			'description': 'Inline axis distribution of the grid tracks themselves (CSS justify-content)',
			'default': 'normal',
			'defaultConfig': 'configHxGrid.justifyContent'
		},
		{
			'name': 'alignItems',
			'type': 'HxGridAlignItems',
			'optional': true,
			'description': 'Block axis alignment of a grid item inside its own row (CSS align-items)',
			'default': 'normal',
			'defaultConfig': 'configHxGrid.alignItems'
		},
		{
			'name': 'alignContent',
			'type': 'HxGridAlignContent',
			'optional': true,
			'description': 'Block axis distribution of the grid rows, when the grid is taller than its rows (CSS align-content)',
			'default': 'normal',
			'defaultConfig': 'configHxGrid.alignContent'
		},
		{
			'name': 'gapX',
			'type': 'HxGap',
			'optional': true,
			'description': 'Horizontal gap size between grid columns',
			'default': 'md',
			'defaultConfig': 'configHxGrid.gapX'
		},
		{
			'name': 'gapY',
			'type': 'HxGap',
			'optional': true,
			'description': 'Vertical gap size between grid rows'
		}
	],
	'common': [
		'$visible',
		'$change',
		'minWidth',
		'width',
		'maxWidth',
		'minHeight',
		'height',
		'maxHeight',
		'paddingX',
		'paddingY',
		'paddingT',
		'paddingB',
		'marginX',
		'marginY',
		'marginT',
		'marginR',
		'marginB',
		'marginL',
		'border',
		'borderRadius',
		'fGrow',
		'fAlignSelf',
		'gRow',
		'gRows',
		'gCol',
		'gCols',
		'gJustifySelf',
		'gAlignSelf',
		'$model',
		'$field'
	],
	'base': 'HTMLAttributes<HTMLDivElement>'
};
