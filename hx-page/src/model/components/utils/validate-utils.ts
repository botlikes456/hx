import {
	HxPageRuntime,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationErrors
} from '../../../runtime';

export const GAPS = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl']);
export const COLORS = new Set(['primary', 'success', 'warn', 'danger', 'info', 'waive']);
export const DIRECTIONS = new Set(['dir-x', 'dir-y']);

export const SIZES = new Set(['xs', 'sm', 'md', 'lg', 'xl']);
export const BORDER_RADII = GAPS;
export const FLEX_JUSTIFY_CONTENTS = new Set(['normal', 'start', 'end', 'center', 'space-between', 'space-around', 'space-evenly']);
export const FLEX_ALIGN_ITEMS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'baseline']);
export const FLEX_ALIGN_CONTENTS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around']);
export const GRID_COLUMNS = new Set([12, 15, 16]);
export const GRID_JUSTIFY_ITEMS = new Set(['normal', 'start', 'end', 'center', 'stretch']);
export const GRID_JUSTIFY_CONTENTS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly']);
export const GRID_ALIGN_ITEMS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'baseline']);
export const GRID_ALIGN_CONTENTS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly']);
export const TOOLTIP_POSITIONS = new Set([
	'top', 'top-left', 'top-right',
	'bottom', 'bottom-left', 'bottom-right',
	'left', 'left-top', 'left-bottom',
	'right', 'right-top', 'right-bottom'
]);
export const POPUP_POSITIONS = new Set(['top', 'bottom']);
export const POPUP_ALIGN_TO = new Set(['left', 'right']);
export const DAYS_OF_WEEK = new Set(['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']);
const PADDINGS = GAPS;
const MARGINS = GAPS;
const FLEX_CELL_ALIGN_SELFS = new Set(['auto', 'start', 'end', 'center', 'baseline', 'stretch']);
const GRID_CELL_JUSTIFY_SELFS = new Set(['stretch', 'start', 'end', 'center']);
const GRID_CELL_ALIGN_SELFS = new Set(['stretch', 'start', 'end', 'center']);
const SIZE_PROPS = ['minWidth', 'width', 'maxWidth', 'minHeight', 'height', 'maxHeight'] as const;
const PADDING_PROPS = ['paddingX', 'paddingY', 'paddingT', 'paddingB'] as const;
const MARGIN_PROPS = ['marginX', 'marginY', 'marginT', 'marginR', 'marginB', 'marginL'] as const;
const NUMBER_PROPS = ['flexGrow', 'gridRow', 'gridRowSpan', 'gridColumn', 'gridColumnSpan'] as const;

/** Whether a value is a usable React element type (tag, function component or exotic component). */
export const isReactComponentType = (value: unknown): boolean => {
	if (typeof value === 'string') {
		return value.trim().length > 0;
	}
	return typeof value === 'function'
		|| (HxPageRuntime.isObject(value) && '$$typeof' in value);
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

export const validateNumberProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && (typeof value !== 'number' || Number.isNaN(value))) {
			errors.error(path, `Property[${name}] must be a number.`);
		}
	});
};

export const validateStringProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && (typeof value !== 'string' || value.trim().length === 0)) {
			errors.error(path, `Property[${name}] must be a non-empty string.`);
		}
	});
};

export const validateArrayProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && !Array.isArray(value)) {
			errors.error(path, `Property[${name}] must be an array.`);
		}
	});
};

export const validateObjectProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const record = node as Record<string, unknown>;
	names.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && !HxPageRuntime.isObject(value)) {
			errors.error(path, `Property[${name}] must be an object.`);
		}
	});
};

export const validateEnumProp = (
	node: object,
	name: string,
	values: ReadonlySet<string | number>,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	const value = (node as Record<string, unknown>)[name];
	if (!HxPageRuntime.isAbsent(value) && !values.has(value as string | number)) {
		errors.error(path, `Property[${name}] must be one of ${[...values].join(', ')}.`);
	}
};

export const validateEnumProps = (
	node: object,
	names: readonly string[],
	values: ReadonlySet<string | number>,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	names.forEach((name) => validateEnumProp(node, name, values, path, errors));
};

/** Validate one optional content field: non-empty string, number, React element or page node. */
export const validateContentProp = (
	node: object,
	name: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const value = (node as Record<string, unknown>)[name];
	if (!HxPageRuntime.isAbsent(value)) {
		HxPageRuntime.validateContentValue(value, name, path, errors, context);
	}
};

/** Validate an optional content list field; every entry is a content value. */
export const validateContentListProp = (
	node: object,
	name: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const value = (node as Record<string, unknown>)[name];
	if (HxPageRuntime.isAbsent(value)) {
		return;
	}
	if (!Array.isArray(value)) {
		errors.error(path, `Property[${name}] must be an array of content values.`);
		return;
	}
	value.forEach((entry: unknown, index: number) => {
		HxPageRuntime.validateContentValue(entry, `${name}[${index}]`, path, errors, context);
	});
};

/** Validate a field that accepts a single content value or an array of content values. */
export const validateContentOrListProp = (
	node: object,
	name: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const value = (node as Record<string, unknown>)[name];
	if (HxPageRuntime.isAbsent(value)) {
		return;
	}
	if (Array.isArray(value)) {
		value.forEach((entry: unknown, index: number) => {
			HxPageRuntime.validateContentValue(entry, `${name}[${index}]`, path, errors, context);
		});
		return;
	}
	HxPageRuntime.validateContentValue(value, name, path, errors, context);
};

/** Validate a field that is either one of a fixed set of enum strings or page/React content. */
export const validateEnumOrContentValue = (
	value: unknown,
	name: string,
	values: ReadonlySet<string>,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (typeof value === 'string') {
		if (!values.has(value)) {
			errors.error(path, `Property[${name}] must be one of ${[...values].join(', ')}, a page node or a React element.`);
		}
		return;
	}
	HxPageRuntime.validateContentValue(value, name, path, errors, context);
};

/** Validate the shared visual and cell-placement props of every component node. */
export const validateCommonProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	paddingXValues: ReadonlySet<string> = PADDINGS,
	borderRadiusValues: ReadonlySet<string> = BORDER_RADII
): void => {
	const record = node as Record<string, unknown>;
	validateEnumProps(record, SIZE_PROPS, SIZES, path, errors);
	validateEnumProps(record, ['paddingX'], paddingXValues, path, errors);
	validateEnumProps(record, PADDING_PROPS.filter((name) => name !== 'paddingX'), PADDINGS, path, errors);
	validateEnumProps(record, MARGIN_PROPS, MARGINS, path, errors);
	if (!HxPageRuntime.isAbsent(record.border) && typeof record.border !== 'boolean') {
		errors.error(path, 'Property[border] must be a boolean.');
	}
	validateEnumProps(record, ['borderRadius'], borderRadiusValues, path, errors);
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

/** Validate an arbitrary field as a boolean, a model function or a boolean monitor. */
export const validateBooleanOrMonitorValue = (
	value: unknown,
	name: string,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	validateBooleanMonitorProp(value, name, path, errors);
};

/**
 * Validate model binding of a node that requires `$model` and maybe `$field`.
 * `context.hasModel` lets an ancestor container supply the model.
 */
export const validateModelBinding = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext,
	options: { readonly fieldRequired?: boolean; readonly modelRequired?: boolean } = {}
): void => {
	const record = node as Record<string, unknown>;
	const modelRequired = options.modelRequired !== false;
	if (modelRequired && HxPageRuntime.isAbsent(record.$model) && context?.hasModel !== true) {
		errors.error(path, 'Property[$model] is required.');
	}
	if (options.fieldRequired === true && HxPageRuntime.isAbsent(record.$field)) {
		errors.error(path, 'Property[$field] is required.');
	}
};

/** Validate the shared `$check` and wrapper DOM groups of a with-check composed node. */
export const validateWithCheckProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	options: { readonly hasBox?: boolean } = {}
): void => {
	const record = node as Record<string, unknown>;
	const {$check, alwaysKeepMessageDOM, $checkBox, $checkMsg} = record;
	if (HxPageRuntime.isAbsent($check)) {
		// without $check the wrapper is not rendered, so the other options are ignored
		return;
	}
	if (!HxPageRuntime.isObject($check)) {
		errors.error(path, 'Property[$check] must be an object.');
	} else {
		if (typeof $check.handle !== 'function') {
			errors.error(path, 'Property[$check.handle] must be a function.');
		}
		if (!HxPageRuntime.isAbsent($check.on) && !isStringOrStringList($check.on)) {
			errors.error(path, 'Property[$check.on] must be a string or an array of strings.');
		}
		if (!HxPageRuntime.isAbsent($check.scopes) && !isStringOrStringList($check.scopes)) {
			errors.error(path, 'Property[$check.scopes] must be a string or an array of strings.');
		}
	}
	if (!HxPageRuntime.isAbsent(alwaysKeepMessageDOM) && typeof alwaysKeepMessageDOM !== 'boolean') {
		errors.error(path, 'Property[alwaysKeepMessageDOM] must be a boolean.');
	}
	if (options.hasBox !== false) {
		HxPageRuntime.validateDomGroup($checkBox, '$checkBox', path, errors);
	}
	HxPageRuntime.validateDomGroup($checkMsg, '$checkMsg', path, errors);
};

const EVENT_NAME = /^on[A-Z]/;

/**
 * Validate the shared `$attrs`, `$style` and `$events` groups of a node.
 * They are kept apart from component props so each group can be checked the
 * same way on every component.
 */
export const validateDomGroups = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.$attrs) && !HxPageRuntime.isObject(record.$attrs) && !Array.isArray(record.$attrs)) {
		errors.error(path, 'Property[$attrs] must be an object or an array of attribute names.');
	} else if (Array.isArray(record.$attrs)) {
		record.$attrs.forEach((name: unknown, index: number) => {
			if (typeof name !== 'string' || name.trim().length === 0) {
				errors.error(path, `Property[$attrs[${index}]] must be a non-empty string.`);
			}
		});
	} else if (HxPageRuntime.isObject(record.$attrs) && !HxPageRuntime.isAbsent(record.$attrs.emptyValued)) {
		if (!Array.isArray(record.$attrs.emptyValued)) {
			errors.error(path, 'Property[$attrs.emptyValued] must be an array of attribute names.');
		} else {
			record.$attrs.emptyValued.forEach((name: unknown, index: number) => {
				if (typeof name !== 'string' || name.trim().length === 0) {
					errors.error(path, `Property[$attrs.emptyValued[${index}]] must be a non-empty string.`);
				}
			});
		}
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

const WITH_LABEL_ICONS = new Set(['required', 'info', 'question']);
const WITH_LABEL_TOOLTIP_KEYS = new Set(['content', 'icon', 'position', 'zIndex', 'showDelay', 'hideDelay']);
const WITH_LABEL_TOOLTIP_NUMBER_KEYS = ['zIndex', 'showDelay', 'hideDelay'] as const;

/**
 * Validate the shared with-label fields: `$label`, `$labelTooltip` and
 * `$labelBox`. Without `$label` and `$labelTooltip` the wrapper is not
 * rendered, so the other with-label options are ignored.
 */
export const validateWithLabelProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const record = node as Record<string, unknown>;
	const {$label, $labelTooltip, $labelBox} = record;
	if (HxPageRuntime.isAbsent($label) && HxPageRuntime.isAbsent($labelTooltip)) {
		return;
	}
	if (!HxPageRuntime.isAbsent($label)) {
		HxPageRuntime.validateContentValue($label, '$label', path, errors, context);
	}
	if (!HxPageRuntime.isAbsent($labelTooltip)) {
		if (!HxPageRuntime.isObject($labelTooltip)) {
			errors.error(path, 'Property[$labelTooltip] must be an object.');
		} else {
			if (HxPageRuntime.isAbsent($labelTooltip.content)) {
				errors.error(path, 'Property[$labelTooltip.content] is required.');
			} else {
				HxPageRuntime.validateContentValue($labelTooltip.content, '$labelTooltip.content', path, errors, context);
			}
			if (!HxPageRuntime.isAbsent($labelTooltip.icon)
				&& !(typeof $labelTooltip.icon === 'string' && WITH_LABEL_ICONS.has($labelTooltip.icon))) {
				HxPageRuntime.validateContentValue($labelTooltip.icon, '$labelTooltip.icon', path, errors, context);
			}
			Object.keys($labelTooltip).forEach((key) => {
				if (!WITH_LABEL_TOOLTIP_KEYS.has(key)) {
					errors.error(path, `Property[$labelTooltip.${key}] is not allowed; valid properties are content, icon, position, zIndex, showDelay and hideDelay.`);
				}
			});
			if (!HxPageRuntime.isAbsent($labelTooltip.position)
				&& !(typeof $labelTooltip.position === 'string' && TOOLTIP_POSITIONS.has($labelTooltip.position))) {
				errors.error(path, `Property[$labelTooltip.position] must be one of ${[...TOOLTIP_POSITIONS].join(', ')}.`);
			}
			WITH_LABEL_TOOLTIP_NUMBER_KEYS.forEach((name) => {
				if (!HxPageRuntime.isAbsent($labelTooltip[name]) && typeof $labelTooltip[name] !== 'number') {
					errors.error(path, `Property[$labelTooltip.${name}] must be a number.`);
				}
			});
		}
	}
	HxPageRuntime.validateDomGroup($labelBox, '$labelBox', path, errors);
};
