import {HxPageRuntime, type PageContentNodeValidationErrors} from '../../../runtime';

export const GAPS = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl']);

const SIZES = new Set(['xs', 'sm', 'md', 'lg', 'xl']);
const PADDINGS = GAPS;
const MARGINS = GAPS;
const BORDER_RADII = GAPS;
const FLEX_CELL_ALIGN_SELFS = new Set(['auto', 'start', 'end', 'center', 'baseline', 'stretch']);
const GRID_CELL_JUSTIFY_SELFS = new Set(['stretch', 'start', 'end', 'center']);
const GRID_CELL_ALIGN_SELFS = new Set(['stretch', 'start', 'end', 'center']);
const SIZE_PROPS = ['minWidth', 'width', 'maxWidth', 'minHeight', 'height', 'maxHeight'] as const;
const PADDING_PROPS = ['paddingX', 'paddingY', 'paddingT', 'paddingB'] as const;
const MARGIN_PROPS = ['marginX', 'marginY', 'marginT', 'marginR', 'marginB', 'marginL'] as const;
const NUMBER_PROPS = ['fGrow', 'gRow', 'gRows', 'gCol', 'gCols'] as const;

const validateEnumProps = (
	record: Record<string, unknown>,
	names: readonly string[],
	values: ReadonlySet<string>,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && !values.has(value as string)) {
			errors.error(path, `Property[${name}] must be one of ${[...values].join(', ')}.`);
		}
	});
};

export const validateBooleanProps = (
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

export const validateFunctionProps = (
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

/** Validate the shared visual and cell-placement props of every component node. */
export const validateCommonProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	paddingXValues: ReadonlySet<string> = PADDINGS
): void => {
	const record = node as Record<string, unknown>;
	validateEnumProps(record, SIZE_PROPS, SIZES, path, errors);
	validateEnumProps(record, ['paddingX'], paddingXValues, path, errors);
	validateEnumProps(record, PADDING_PROPS.filter((name) => name !== 'paddingX'), PADDINGS, path, errors);
	validateEnumProps(record, MARGIN_PROPS, MARGINS, path, errors);
	if (!HxPageRuntime.isAbsent(record.border) && typeof record.border !== 'boolean') {
		errors.error(path, 'Property[border] must be a boolean.');
	}
	validateEnumProps(record, ['borderRadius'], BORDER_RADII, path, errors);
	validateEnumProps(record, ['fAlignSelf'], FLEX_CELL_ALIGN_SELFS, path, errors);
	validateEnumProps(record, ['gJustifySelf'], GRID_CELL_JUSTIFY_SELFS, path, errors);
	validateEnumProps(record, ['gAlignSelf'], GRID_CELL_ALIGN_SELFS, path, errors);
	NUMBER_PROPS.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'number') {
			errors.error(path, `Property[${name}] must be a number.`);
		}
	});
};

export const validateSpacingOptions = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.gapX) && !GAPS.has(record.gapX as string)) {
		errors.error(path, `Property[gapX] must be one of ${[...GAPS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(record.gapY) && !GAPS.has(record.gapY as string)) {
		errors.error(path, `Property[gapY] must be one of ${[...GAPS].join(', ')}.`);
	}
};

export const isStringOrStringList = (value: unknown): boolean => {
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
	if (withDefault && !HxPageRuntime.isAbsent(value.default) && typeof value.default !== 'boolean' && typeof value.default !== 'function') {
		errors.error(path, `Property[${property}.default] must be a boolean or a function of the model.`);
	}
};

/** Validate the boolean monitor forms accepted by `$visible`, `$disabled` and `$readonly`. */
const validateBooleanMonitorProp = (value: unknown, name: string, path: string, errors: PageContentNodeValidationErrors): void => {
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

/** Validate `$change`: one `{on, handle}` rule or an array of rules. */
export const validateChangeProp = (value: unknown, path: string, errors: PageContentNodeValidationErrors): void => {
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

/**
 * Validate the reactive state/change props of a node: `$visible` always,
 * `$change` always, and `$disabled` / `$readonly` when listed.
 */
export const validateReactiveProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	monitorProps: readonly ('$visible' | '$disabled' | '$readonly')[] = ['$visible']
): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.$model) && !HxPageRuntime.isObject(record.$model)) {
		errors.error(path, 'Property[$model] must be an object.');
	}
	if (!HxPageRuntime.isAbsent(record.$field) && typeof record.$field !== 'string') {
		errors.error(path, 'Property[$field] must be a string.');
	}
	monitorProps.forEach((name) => validateBooleanMonitorProp(record[name], name, path, errors));
	validateChangeProp(record.$change, path, errors);
};

const EVENT_NAME = /^on[A-Z]/;

/**
 * Validate the shared `$attrs`, `$style` and `$events` groups of a node.
 * They are kept apart from component props so each group can be checked the
 * same way on every component.
 */
export const validateDomGroups = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.$attrs) && !HxPageRuntime.isObject(record.$attrs)) {
		errors.error(path, 'Property[$attrs] must be an object.');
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
