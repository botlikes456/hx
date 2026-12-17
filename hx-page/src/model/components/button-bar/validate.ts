import {
	HxPageRuntime,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {
	DIRECTIONS,
	FLEX_ALIGN_CONTENTS,
	FLEX_ALIGN_ITEMS,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateReactiveProps,
	validateSpacingOptions
} from '../utils';
import type {ButtonBarNode} from './types';

const validateButtonBarContent = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (Array.isArray(value)) {
		value.forEach((entry, index) => {
			HxPageRuntime.validateContentValue(entry, `${property}[${index}]`, path, errors, context);
		});
		return;
	}
	HxPageRuntime.validateContentValue(value, property, path, errors, context);
};

export const validateButtonBar: PageContentNodeValidator<ButtonBarNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateEnumProp(node, 'direction', DIRECTIONS, path, errors);
	validateEnumProp(node, 'alignItems', FLEX_ALIGN_ITEMS, path, errors);
	validateEnumProp(node, 'alignContent', FLEX_ALIGN_CONTENTS, path, errors);
	validateSpacingOptions(node, path, errors);
	validateBooleanProps(node, ['wrap', 'compact'], path, errors);
	if (!HxPageRuntime.isAbsent(node.leading)) {
		validateButtonBarContent(node.leading, 'leading', path, errors, childContext);
	}
	if (!HxPageRuntime.isAbsent(node.tailing)) {
		validateButtonBarContent(node.tailing, 'tailing', path, errors, childContext);
	}
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
