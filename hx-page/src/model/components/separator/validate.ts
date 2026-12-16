import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	COLORS,
	DIRECTIONS,
	SIZES,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateReactiveProps
} from '../utils';
import type {SeparatorNode} from './types';

export const validateSeparator: PageContentNodeValidator<SeparatorNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateEnumProp(node, 'direction', DIRECTIONS, path, errors);
	validateEnumProp(node, 'color', COLORS, path, errors);
	validateEnumProp(node, 'size', SIZES, path, errors);
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
