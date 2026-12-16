import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	COLORS,
	GAPS,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateReactiveProps,
	validateWithLabelProps
} from '../utils';
import {BADGE_BORDER_RADII, type BadgeNode} from './types';

const BADGE_VARIANTS = new Set(['solid', 'outline', 'dashed']);
const BADGE_SIZES = new Set(['sm', 'std']);
const LABEL_PADDING_X = new Set([...GAPS, 'text-indent']);

export const validateBadge: PageContentNodeValidator<BadgeNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	if (!HxPageRuntime.isAbsent(node.text)) {
		HxPageRuntime.validateContentValue(node.text, 'text', path, errors, childContext);
	}
	validateEnumProp(node, 'color', COLORS, path, errors);
	validateEnumProp(node, 'variant', BADGE_VARIANTS, path, errors);
	validateEnumProp(node, 'size', BADGE_SIZES, path, errors);
	validateEnumProp(node, 'borderRadius', BADGE_BORDER_RADII, path, errors);
	validateEnumProp(node, 'paddingX', LABEL_PADDING_X, path, errors);
	validateBooleanProps(node, ['clickable', 'hoverable', 'hovered', 'active', 'valueUseI18N', 'indent'], path, errors);
	if (!HxPageRuntime.isAbsent(node.format) && typeof node.format !== 'string' && typeof node.format !== 'function') {
		errors.error(path, 'Property[format] must be a format code string or a function.');
	}
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors, LABEL_PADDING_X, BADGE_BORDER_RADII);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
