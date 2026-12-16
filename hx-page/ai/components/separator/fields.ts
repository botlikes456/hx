import {field} from '../../field';
import type {NodeFields} from '../../types';
import {SEPARATOR_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('direction', 'HxDirection', 'Separator orientation: dir-x horizontal or dir-y vertical.', {default: 'dir-x', defaultConfig: 'configHxSeparator.direction'}),
		field('color', 'HxColor', 'Separator line color from the design system palette.'),
		field('size', 'HxSize', 'Line length for a horizontal separator or height for a vertical one; thickness is fixed at 1px.')
	],
	common: SEPARATOR_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
