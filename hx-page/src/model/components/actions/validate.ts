import {
	HxPageRuntime,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {
	COLORS,
	FLEX_ALIGN_CONTENTS,
	FLEX_ALIGN_ITEMS,
	FLEX_JUSTIFY_CONTENTS,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateModelBinding,
	validatePopupProps,
	validateReactiveProps,
	validateSpacingOptions
} from '../utils';
import type {ActionsNode} from './types';

const ACTIONS_VARIANTS = new Set(['solid', 'outline', 'ghost']);

const validateActionContent = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (Array.isArray(value)) {
		if (value.length === 0) {
			errors.error(path, `Property[${property}] must not be an empty array.`);
			return;
		}
		value.forEach((entry, index) => {
			validateActionContent(entry, `${property}[${index}]`, path, errors, context);
		});
		return;
	}
	HxPageRuntime.validateContentValue(value, property, path, errors, context);
};

export const validateActions: PageContentNodeValidator<ActionsNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {modelRequired: false});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateEnumProp(node, 'color', COLORS, path, errors);
	validateEnumProp(node, 'variant', ACTIONS_VARIANTS, path, errors);
	validateEnumProp(node, 'justifyContent', FLEX_JUSTIFY_CONTENTS, path, errors);
	validateEnumProp(node, 'alignItems', FLEX_ALIGN_ITEMS, path, errors);
	validateEnumProp(node, 'alignContent', FLEX_ALIGN_CONTENTS, path, errors);
	validateSpacingOptions(node, path, errors);
	validatePopupProps(node, path, errors);
	if (HxPageRuntime.isAbsent(node.tailing)) {
		errors.error(path, 'Property[tailing] is required.');
	} else {
		validateActionContent(node.tailing, 'tailing', path, errors, childContext);
	}
	if (!HxPageRuntime.isAbsent(node.leading)) {
		validateActionContent(node.leading, 'leading', path, errors, childContext);
	}
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
