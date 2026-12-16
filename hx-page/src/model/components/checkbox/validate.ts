import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateBooleanProps,
	validateCommonProps,
	validateContentProp,
	validateDomGroups,
	validateModelBinding,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import type {CheckboxNode} from './types';

export const validateValuesPair = (values: unknown, path: string, errors: Parameters<PageContentNodeValidator<never>>[2]): boolean => {
	if (HxPageRuntime.isAbsent(values)) {
		return true;
	}
	if (!Array.isArray(values) || (values.length !== 2 && values.length !== 3)) {
		errors.error(path, 'Property[values] must be a two- or three-element array.');
		return false;
	}
	if (values.length === 3 && typeof values[2] !== 'function') {
		errors.error(path, 'Property[values[2]] must be a function.');
		return false;
	}
	return true;
};

export const validateCheckbox: PageContentNodeValidator<CheckboxNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateContentProp(node, 'text', path, errors, childContext);
	validateValuesPair(node.values, path, errors);
	validateBooleanProps(node, ['enterToSwitchValue', 'spaceToSwitchValue'], path, errors);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
