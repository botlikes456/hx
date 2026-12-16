import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('name', 'HxIconName', 'Icon preset name, written by icon(name, options?).'),
		field('marginT', 'number', 'Top margin in pixels, applied as data-hx-margin-t.'),
		field('marginR', 'number', 'Right margin in pixels, applied as data-hx-margin-r.'),
		field('marginB', 'number', 'Bottom margin in pixels, applied as data-hx-margin-b.'),
		field('marginL', 'number', 'Left margin in pixels, applied as data-hx-margin-l.'),
		field('$style', 'CSSProperties', 'Inline CSS of the svg element.'),
		field('$attrs', '{[data-hx-*]: string | number | boolean | bigint}', 'Pass-through data-hx-* attributes of the svg element; icon components ignore other attributes.')
	],
	common: [],
	base: 'SvgIconProps'
};
