// AI vocabulary fields of the $hx-flex node; hand-maintained, keep in sync with the Hx component props.
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		{
			name: 'direction',
			type: 'HxDirection',
			optional: true,
			description: 'Container direction; written by the flex.horizontal / flex.vertical factories, never by hand. The bare flex factory leaves it to HxFlex, which defaults to dir-x.',
			default: 'dir-x',
			defaultConfig: 'configHxFlex.direction'
		},
		{
			name: 'wrap',
			type: 'boolean',
			optional: true,
			description: 'Whether child items wrap onto multiple lines',
			default: true,
			defaultConfig: 'configHxFlex.wrap'
		},
		{
			name: 'justifyContent',
			type: 'HxFlexJustifyContent',
			optional: true,
			description: 'Main axis alignment of the child items',
			default: 'normal',
			defaultConfig: 'configHxFlex.justifyContent'
		},
		{
			name: 'alignItems',
			type: 'HxFlexAlignItems',
			optional: true,
			description: 'Cross axis alignment of the child items within a line',
			default: 'normal',
			defaultConfig: 'configHxFlex.alignItems'
		},
		{
			name: 'alignContent',
			type: 'HxFlexAlignContent',
			optional: true,
			description: 'Cross axis alignment of the wrapped lines',
			default: 'normal',
			defaultConfig: 'configHxFlex.alignContent'
		},
		{
			name: 'gapX',
			type: 'HxGap',
			optional: true,
			description: 'Horizontal gap size between child items (column-gap; tokens xs..xl = 8/16/24/32/40px; maps to data-hx-cell-gap-x and --hx-cell-gap-x-this)',
			default: 'md',
			defaultConfig: 'configHxFlex.gapX'
		},
		{
			name: 'gapY',
			type: 'HxGap',
			optional: true,
			description: 'Vertical gap size between rows/child items (row-gap; tokens xs..xl = 4/8/12/16/20px; maps to data-hx-cell-gap-y and --hx-cell-gap-y-this)',
			default: 'none',
			defaultConfig: 'configHxFlex.gapY'
		}
	],
	common: [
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
		'flexGrow',
		'flexAlignSelf',
		'gridRow',
		'gridRowSpan',
		'gridColumn',
		'gridColumnSpan',
		'gridJustifySelf',
		'gridAlignSelf',
		'$model',
		'$field'
	],
	base: 'HTMLAttributes<HTMLDivElement>'
};
