import {field} from '../../field';
import type {NodeFields} from '../../types';
import {STD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('collapsible', 'boolean', 'Whether the panel can be collapsed and expanded.', {default: false, defaultConfig: 'configHxPanel.collapsible'}),
		field('defaultCollapsed', 'boolean', 'Whether the panel starts collapsed when collapsible.', {default: false, defaultConfig: 'configHxPanel.defaultCollapsed'}),
		field('title', 'PageContentOrReactNode', 'Panel title shown in the header.'),
		field('headerJustifyContent', 'HxFlexJustifyContent', 'Main-axis alignment of the header.', {default: 'space-between', defaultConfig: 'configHxPanel.headerJustifyContent'}),
		field('headerAlignItems', 'HxFlexAlignItems', 'Cross-axis alignment of the header.', {default: 'start', defaultConfig: 'configHxPanel.headerAlignItems'}),
		field('headerAlignContent', 'HxFlexAlignContent', 'Cross-axis alignment of wrapped header lines.', {default: 'start', defaultConfig: 'configHxPanel.headerAlignContent'}),
		field('headerGapX', 'HxGap', 'Horizontal gap in the header.'),
		field('headerGapY', 'HxGap', 'Vertical gap in the header.'),
		field('headerPaddingX', 'HxPadding', 'Horizontal header padding.'),
		field('headerPaddingT', 'HxPadding', 'Top header padding.'),
		field('headerPaddingB', 'HxPadding', 'Bottom header padding.'),
		field('$header', '{$attrs?, $style?, $events?}', 'DOM groups of the panel header div; maps to $domHeader.'),
		field('bodyColumns', 'HxGridColumns', 'Number of grid columns in the panel body.', {default: 12, defaultConfig: 'configHxPanel.bodyColumns'}),
		field('bodyJustifyItems', 'HxGridJustifyItems', 'Inline-axis alignment of body grid items.', {default: 'normal', defaultConfig: 'configHxPanel.bodyJustifyItems'}),
		field('bodyJustifyContent', 'HxGridJustifyContent', 'Inline-axis distribution of body grid tracks.', {default: 'normal', defaultConfig: 'configHxPanel.bodyJustifyContent'}),
		field('bodyAlignItems', 'HxGridAlignItems', 'Block-axis alignment of body grid items.', {default: 'normal', defaultConfig: 'configHxPanel.bodyAlignItems'}),
		field('bodyAlignContent', 'HxGridAlignContent', 'Block-axis distribution of body grid rows.', {default: 'normal', defaultConfig: 'configHxPanel.bodyAlignContent'}),
		field('bodyGapX', 'HxGap', 'Horizontal gap between body grid columns.'),
		field('bodyGapY', 'HxGap', 'Vertical gap between body grid rows.'),
		field('bodyPaddingX', 'HxPadding', 'Horizontal body padding.'),
		field('bodyPaddingT', 'HxPadding', 'Top body padding.'),
		field('bodyPaddingB', 'HxPadding', 'Bottom body padding.'),
		field('$body', '{$attrs?, $style?, $events?}', 'DOM groups of the panel body grid; maps to $domBody.'),
		field('restoreScroll', 'boolean', 'Whether to restore the body scroll position when the panel expands.', {default: true, defaultConfig: 'configHxPanel.restoreScroll'})
	],
	common: STD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
