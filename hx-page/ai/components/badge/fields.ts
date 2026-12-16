import {field} from '../../field';
import type {NodeFields} from '../../types';
import {BADGE_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('color', 'HxColor', 'Badge color theme from the design system palette.', {default: 'primary', defaultConfig: 'configHxBadge.color'}),
		field('variant', 'HxBadgeVariant', 'Badge visual style variant.', {default: 'solid', defaultConfig: 'configHxBadge.variant'}),
		field('size', 'HxBadgeSize', 'Badge size.', {default: 'sm', defaultConfig: 'configHxBadge.size'}),
		field('borderRadius', 'HxBadgeBorderRadius', 'Badge corner radius, including the round pill radius.', {default: 'round', defaultConfig: 'configHxBadge.borderRadius'}),
		field('paddingX', 'HxLabelPaddingX', 'Horizontal padding size, including text-indent for aligning with label indents.', {default: 'md', defaultConfig: 'configHxBadge.paddingX'}),
		field('clickable', 'boolean', 'Whether the badge is clickable.'),
		field('hoverable', 'boolean', 'Whether the badge is hoverable.'),
		field('hovered', 'boolean', 'Whether to force the hover state independent of the pointer.'),
		field('active', 'boolean', 'Whether the badge is active.'),
		field('valueUseI18N', 'boolean', 'Whether to run i18n translation on the value bound through $model/$field.', {default: false, defaultConfig: 'configHxBadge.valueUseI18N'}),
		field('format', 'HxFormats', 'Format type applied to the value; overrides i18n translation.'),
		field('indent', 'boolean', 'Whether to indent the content inline on both sides.'),
		field('text', 'PageContentOrReactNode', 'Badge text, a nested page node or a React node; the optional first constructor argument. When $model and $field are specified, the badge text comes from the model value at $field instead.')
	],
	common: BADGE_COMMON,
	base: 'HTMLAttributes<HTMLSpanElement>'
};
