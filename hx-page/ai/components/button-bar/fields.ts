import {field} from '../../field';
import type {NodeFields} from '../../types';
import {STD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('direction', 'HxDirection', 'Layout direction of the bar; defaults to HxFlex dir-x.'),
		field('wrap', 'boolean', 'Whether button groups wrap onto multiple lines.', {default: true, defaultConfig: 'configHxFlex.wrap'}),
		field('alignItems', 'HxFlexAlignItems', 'Cross-axis alignment of the bar content.'),
		field('alignContent', 'HxFlexAlignContent', 'Cross-axis alignment of wrapped bar lines.'),
		field('gapX', 'HxGap', 'Horizontal gap between buttons in each group.', {default: 'xs', defaultConfig: 'configHxButtonBar.gap'}),
		field('gapY', 'HxGap', 'Vertical gap between wrapped buttons.', {default: 'xs', defaultConfig: 'configHxButtonBar.gap'}),
		field('leading', 'ButtonBarContent', 'Leading button group: page content or an array of page content.'),
		field('tailing', 'ButtonBarContent', 'Tailing button group: page content or an array of page content.'),
		field('compact', 'boolean', 'Written by buttonBar.compact; renders HxCompactButtonBar with zero internal padding.')
	],
	common: STD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
