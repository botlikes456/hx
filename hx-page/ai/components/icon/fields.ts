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
		field('$attrs', 'PageContentNodeAttrs', 'Pass-through DOM attributes of the svg element, including data-*; supports the object form with emptyValued and the string-array flag shorthand.')
	],
	common: [],
	base: 'SvgIconProps'
};
