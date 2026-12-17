import {
	HxPageRuntime,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {
	GAPS,
	validateBooleanOrMonitorValue,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateReactiveProps
} from '../utils';
import type {TabsNode} from './types';

const CONTAINER_TYPES = new Set(['grid', 'flex', 'block']);

const validateTabContentValue = (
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

export const validateTabs: PageContentNodeValidator<TabsNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	if (!Array.isArray(node.content) || node.content.length === 0) {
		errors.error(path, 'Property[content] must be a non-empty array of tab descriptors.');
	} else {
		node.content.forEach((tab, index) => {
			if (!HxPageRuntime.isObject(tab)) {
				errors.error(path, `Property[content[${index}]] must be an object.`);
				return;
			}
			if (!HxPageRuntime.isAbsent(tab.mark) && typeof tab.mark !== 'string') {
				errors.error(path, `Property[content[${index}].mark] must be a string.`);
			}
			if (!HxPageRuntime.isAbsent(tab.defaultActive) && typeof tab.defaultActive !== 'boolean') {
				errors.error(path, `Property[content[${index}].defaultActive] must be a boolean.`);
			}
			if (!HxPageRuntime.isAbsent(tab.header)) {
				validateTabContentValue(tab.header, `content[${index}].header`, path, errors, childContext);
			}
			if (!HxPageRuntime.isAbsent(tab.body)) {
				validateTabContentValue(tab.body, `content[${index}].body`, path, errors, childContext);
			}
			validateBooleanOrMonitorValue(tab.$visible, `content[${index}].$visible`, path, errors);
			validateBooleanOrMonitorValue(tab.$disabled, `content[${index}].$disabled`, path, errors);
		});
	}
	validateEnumProp(node, 'contentContainerType', CONTAINER_TYPES, path, errors);
	validateEnumProp(node, 'contentPaddingX', GAPS, path, errors);
	validateEnumProp(node, 'contentPaddingT', GAPS, path, errors);
	validateEnumProp(node, 'contentPaddingB', GAPS, path, errors);
	validateBooleanProps(node, ['restoreScroll'], path, errors);
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
