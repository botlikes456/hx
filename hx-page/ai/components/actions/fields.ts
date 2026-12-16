import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {ACTIONS_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('color', 'HxColor', 'Color scheme of the trigger button(s).', {default: 'primary', defaultConfig: 'configHxActions.color'}),
		field('variant', 'HxActionsVariant', 'Variant of the trigger button(s); link is not supported.', {default: 'solid', defaultConfig: 'configHxActions.variant'}),
		field('leading', 'PageActionsContent', 'Leading trigger: string, page node/React element (HxLabel/HxButton), or action group(s). Defaults to an icon-only menu trigger.'),
		requiredField('tailing', 'PageActionsContent', 'Tailing popup actions: action button(s), action group or nested groups with dividers.'),
		field('popupPosition', 'HxPopupPosition', 'Popup placement: top or bottom.', {values: ['top', 'bottom']}),
		field('popupAlignTo', 'HxPopupAlignTo', 'Popup alignment relative to the trigger: left or right.', {values: ['left', 'right']}),
		field('zIndex', 'number', 'Z-index of the popup layer.'),
		field('gapToEdge', 'number', 'Minimum gap in pixels between the popup and the viewport edge.'),
		field('justifyContent', 'HxFlexJustifyContent', 'Main-axis alignment of the actions flex container.'),
		field('alignItems', 'HxFlexAlignItems', 'Cross-axis alignment of the actions flex container.'),
		field('alignContent', 'HxFlexAlignContent', 'Cross-axis alignment of wrapped actions lines.'),
		field('gapX', 'HxGap', 'Horizontal gap token of the actions flex container.'),
		field('gapY', 'HxGap', 'Vertical gap token of the actions flex container.')
	],
	common: ACTIONS_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
