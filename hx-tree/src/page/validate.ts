import {
	HxPageRuntime,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '@hxbl/page';
import type {TreeNode} from './types';

const SIZES = new Set(['xs', 'sm', 'md', 'lg', 'xl']);
const GAPS = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl']);
const FLEX_CELL_ALIGN_SELFS = new Set(['auto', 'start', 'end', 'center', 'baseline', 'stretch']);
const GRID_CELL_JUSTIFY_SELFS = new Set(['stretch', 'start', 'end', 'center']);
const GRID_CELL_ALIGN_SELFS = new Set(['stretch', 'start', 'end', 'center']);
const SIZE_PROPS = ['minWidth', 'width', 'maxWidth', 'minHeight', 'height', 'maxHeight'] as const;
const PADDING_PROPS = ['paddingX', 'paddingY', 'paddingT', 'paddingB'] as const;
const MARGIN_PROPS = ['marginX', 'marginY', 'marginT', 'marginR', 'marginB', 'marginL'] as const;
const NUMBER_PROPS = ['flexGrow', 'gridRow', 'gridRowSpan', 'gridColumn', 'gridColumnSpan'] as const;
const BOOLEAN_PROPS = ['strictCheck', 'searchable'] as const;
const FUNCTION_PROPS = ['getKey', 'render', 'leaf', 'expanded', 'disabled', 'filterTreeNode', 'loadData', 'fromModel', 'toModel', 'onNodeClick', 'onCheck'] as const;
const TOOLBAR_ACTIONS = new Set(['expand-collapse-all', 'none']);
const EVENT_NAME = /^on[A-Z]/;

const validateEnumProps = (
	node: object,
	names: readonly string[],
	values: ReadonlySet<string>,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && !values.has(value as string)) {
			errors.error(path, `Property[${name}] must be one of ${[...values].join(', ')}.`);
		}
	});
};

const validateBooleanProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'boolean') {
			errors.error(path, `Property[${name}] must be a boolean.`);
		}
	});
};

const validateFunctionProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'function') {
			errors.error(path, `Property[${name}] must be a function.`);
		}
	});
};

const validateCommonProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	validateEnumProps(record, SIZE_PROPS, SIZES, path, errors);
	validateEnumProps(record, PADDING_PROPS, GAPS, path, errors);
	validateEnumProps(record, MARGIN_PROPS, GAPS, path, errors);
	if (!HxPageRuntime.isAbsent(record.border) && typeof record.border !== 'boolean') {
		errors.error(path, 'Property[border] must be a boolean.');
	}
	validateEnumProps(record, ['borderRadius'], GAPS, path, errors);
	validateEnumProps(record, ['flexAlignSelf'], FLEX_CELL_ALIGN_SELFS, path, errors);
	validateEnumProps(record, ['gridJustifySelf'], GRID_CELL_JUSTIFY_SELFS, path, errors);
	validateEnumProps(record, ['gridAlignSelf'], GRID_CELL_ALIGN_SELFS, path, errors);
	NUMBER_PROPS.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'number') {
			errors.error(path, `Property[${name}] must be a number.`);
		}
	});
};

const isStringOrStringList = (value: unknown): boolean => {
	if (typeof value === 'string') {
		return true;
	}
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
};

const validateMonitorRule = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	withDefault: boolean
): void => {
	if (!HxPageRuntime.isObject(value)) {
		errors.error(path, `Property[${property}] must be an object with "on" and "handle".`);
		return;
	}
	if (!isStringOrStringList(value.on)) {
		errors.error(path, `Property[${property}.on] must be a string or an array of strings.`);
	}
	if (typeof value.handle !== 'function') {
		errors.error(path, `Property[${property}.handle] must be a function.`);
	}
	if (withDefault && !HxPageRuntime.isAbsent(value.default)
		&& typeof value.default !== 'boolean' && typeof value.default !== 'function') {
		errors.error(path, `Property[${property}.default] must be a boolean or a function of the model.`);
	}
};

const validateBooleanMonitorProp = (
	value: unknown,
	name: string,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (HxPageRuntime.isAbsent(value)) {
		return;
	}
	if (typeof value === 'boolean' || typeof value === 'function') {
		return;
	}
	if (HxPageRuntime.isObject(value)) {
		validateMonitorRule(value, name, path, errors, true);
		return;
	}
	errors.error(path, `Property[${name}] must be a boolean, a function of the model, or an object with "on" and "handle".`);
};

const validateChangeProp = (
	value: unknown,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (HxPageRuntime.isAbsent(value)) {
		return;
	}
	if (Array.isArray(value)) {
		value.forEach((rule, index) => validateMonitorRule(rule, `$change[${index}]`, path, errors, false));
		return;
	}
	if (HxPageRuntime.isObject(value)) {
		validateMonitorRule(value, '$change', path, errors, false);
		return;
	}
	errors.error(path, 'Property[$change] must be an object with "on" and "handle", or an array of such objects.');
};

const validateReactiveProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.$model) && !HxPageRuntime.isObject(record.$model)) {
		errors.error(path, 'Property[$model] must be an object.');
	}
	if (!HxPageRuntime.isAbsent(record.$field) && typeof record.$field !== 'string') {
		errors.error(path, 'Property[$field] must be a string.');
	}
	validateBooleanMonitorProp(record.$visible, '$visible', path, errors);
	validateChangeProp(record.$change, path, errors);
};

const validateDomGroups = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.$attrs) && !HxPageRuntime.isObject(record.$attrs) && !Array.isArray(record.$attrs)) {
		errors.error(path, 'Property[$attrs] must be an object or an array of attribute names.');
	} else if (Array.isArray(record.$attrs)) {
		record.$attrs.forEach((name: unknown, index: number) => {
			if (typeof name !== 'string' || name.trim().length === 0) {
				errors.error(path, `Property[$attrs[${index}]] must be a non-empty string.`);
			}
		});
	}
	if (!HxPageRuntime.isAbsent(record.$style) && !HxPageRuntime.isObject(record.$style)) {
		errors.error(path, 'Property[$style] must be an object.');
	}
	const events = record.$events;
	if (HxPageRuntime.isAbsent(events)) {
		return;
	}
	if (!HxPageRuntime.isObject(events)) {
		errors.error(path, 'Property[$events] must be an object.');
		return;
	}
	Object.entries(events).forEach(([name, handler]) => {
		if (!EVENT_NAME.test(name) || typeof handler !== 'function') {
			errors.error(path, `Property[$events.${name}] must be an "onXxx" function.`);
		}
	});
};

export const validateTree: PageContentNodeValidator<TreeNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model)
		? {hasModel: true}
		: context;
	const hasModel = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model);
	if (!hasModel) {
		errors.error(path, 'Property[$model] is required.');
	}
	if (HxPageRuntime.isAbsent(node.$field)) {
		errors.error(path, 'Property[$field] is required.');
	}
	if (HxPageRuntime.isAbsent(node.getKey)) {
		errors.error(path, 'Property[getKey] is required.');
	}
	if (HxPageRuntime.isAbsent(node.render)) {
		errors.error(path, 'Property[render] is required.');
	}
	if (!HxPageRuntime.isAbsent(node.noDataKey)) {
		HxPageRuntime.validateContentValue(node.noDataKey, 'noDataKey', path, errors, childContext);
	}
	if (!HxPageRuntime.isAbsent(node.searchPlaceholderKey)
		&& (typeof node.searchPlaceholderKey !== 'string' || node.searchPlaceholderKey.trim().length === 0)) {
		errors.error(path, 'Property[searchPlaceholderKey] must be a non-empty string.');
	}
	if (!HxPageRuntime.isAbsent(node.toolbar)) {
		if (!Array.isArray(node.toolbar)) {
			errors.error(path, 'Property[toolbar] must be an array of toolbar actions.');
		} else {
			node.toolbar.forEach((action: unknown, index: number) => {
				if (typeof action !== 'string' || !TOOLBAR_ACTIONS.has(action)) {
					errors.error(path, `Property[toolbar[${index}]] must be one of ${[...TOOLBAR_ACTIONS].join(', ')}.`);
				}
			});
		}
	}
	if (!HxPageRuntime.isAbsent(node.scrollHeight)
		&& (typeof node.scrollHeight !== 'number' || !Number.isFinite(node.scrollHeight) || node.scrollHeight < 0)) {
		errors.error(path, 'Property[scrollHeight] must be a non-negative number.');
	}
	if (!HxPageRuntime.isAbsent(node.checkable)
		&& typeof node.checkable !== 'boolean' && typeof node.checkable !== 'function') {
		errors.error(path, 'Property[checkable] must be a boolean or a function.');
	}
	validateBooleanProps(node, BOOLEAN_PROPS, path, errors);
	validateFunctionProps(node, FUNCTION_PROPS, path, errors);
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
