import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	DAYS_OF_WEEK,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateModelBinding,
	validatePopupProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import {validateOptionContentProps} from '../utils';
import type {DateTimeLikeNode} from './types';

const FIRST_DAY_OF_WEEK = new Set(['sun', 'mon', 'default']);
const VALUE_SYNC_MODES = new Set(['default', 'immediate']);
const DATE_VALUE_KEYS = ['year', 'month', 'day', 'hour', 'minute', 'second'];

export const validateDateTime: PageContentNodeValidator<DateTimeLikeNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	const {displayFormat, availableParts, defaultValue, valueFormat, weekendDays, calendarLocale} = node;
	if (!HxPageRuntime.isAbsent(displayFormat)) {
		if (typeof displayFormat === 'string') {
			if (displayFormat.trim().length === 0) {
				errors.error(path, 'Property[displayFormat] must be a non-empty string or a function.');
			}
		} else if (typeof displayFormat !== 'function') {
			errors.error(path, 'Property[displayFormat] must be a non-empty string or a function.');
		}
	}
	if (!HxPageRuntime.isAbsent(availableParts) && typeof availableParts !== 'string') {
		errors.error(path, 'Property[availableParts] must be a string.');
	}
	if (!HxPageRuntime.isAbsent(valueFormat) && typeof valueFormat !== 'string') {
		errors.error(path, 'Property[valueFormat] must be a string.');
	}
	if (!HxPageRuntime.isAbsent(defaultValue)) {
		if (typeof defaultValue !== 'string') {
			if (!HxPageRuntime.isObject(defaultValue)) {
				errors.error(path, 'Property[defaultValue] must be a string or an object.');
			} else {
				DATE_VALUE_KEYS.forEach((key) => {
					const value = defaultValue[key];
					if (!HxPageRuntime.isAbsent(value) && typeof value !== 'number') {
						errors.error(path, `Property[defaultValue.${key}] must be a number.`);
					}
				});
			}
		}
	}
	validateEnumProp(node, 'firstDayOfWeek', FIRST_DAY_OF_WEEK, path, errors);
	validateEnumProp(node, 'valueSyncMode', VALUE_SYNC_MODES, path, errors);
	if (!HxPageRuntime.isAbsent(weekendDays)) {
		if (weekendDays !== 'default') {
			if (!Array.isArray(weekendDays) || weekendDays.some((day) => typeof day !== 'string' || !DAYS_OF_WEEK.has(day))) {
				errors.error(path, `Property[weekendDays] must be "default" or an array of ${[...DAYS_OF_WEEK].join(', ')}.`);
			}
		}
	}
	if (!HxPageRuntime.isAbsent(calendarLocale) && typeof calendarLocale !== 'string') {
		errors.error(path, 'Property[calendarLocale] must be a string.');
	}
	validateBooleanProps(node, ['enterToOpenPopup', 'spaceToOpenPopup', 'clearable', 'placeholder'], path, errors);
	validatePopupProps(node, path, errors);
	validateOptionContentProps(node, [
		'placeholderKey', 'calendarIcon', 'startOfDayKey', 'noonOfDayKey', 'endOfDayKey', 'todayKey', 'clearKey', 'confirmKey'
	], path, errors, childContext);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
