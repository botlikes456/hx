import {
	HxFormatInputDateTimePatternParser,
	HxFormatInputIntegerPatternParser,
	HxFormatInputNumberPatternParser
} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateBooleanProps,
	validateCommonProps,
	validateContentListProp,
	validateContentProp,
	validateDomGroups,
	validateFunctionProps,
	validateModelBinding,
	validateNumberProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import type {FormatInputNode} from './types';

type FormatPatternType = 'number' | 'integer' | 'datetime';

const PATTERN_TYPES = new Set<FormatPatternType>(['number', 'integer', 'datetime']);

const validateParsedNumberPattern = (pattern: Record<string, unknown>, path: string, errors: Parameters<PageContentNodeValidator<FormatInputNode>>[2]): void => {
	(['unsigned', 'grouping', 'fixedFraction', 'forceEn'] as const).forEach((name) => {
		if (!HxPageRuntime.isAbsent(pattern[name]) && typeof pattern[name] !== 'boolean') {
			errors.error(path, `Property[pattern.${name}] must be a boolean.`);
		}
	});
	(['maxIntegerDigits', 'maxFractionDigits'] as const).forEach((name) => {
		if (!HxPageRuntime.isAbsent(pattern[name]) && (typeof pattern[name] !== 'number' || !Number.isFinite(pattern[name] as number))) {
			errors.error(path, `Property[pattern.${name}] must be a number.`);
		}
	});
};

const validateParsedIntegerPattern = (pattern: Record<string, unknown>, path: string, errors: Parameters<PageContentNodeValidator<FormatInputNode>>[2]): void => {
	(['min', 'max'] as const).forEach((name) => {
		const value = pattern[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'bigint'
			&& (typeof value !== 'number' || !Number.isFinite(value))) {
			errors.error(path, `Property[pattern.${name}] must be a number or a bigint.`);
		}
	});
	if (!HxPageRuntime.isAbsent(pattern.padZero) && typeof pattern.padZero !== 'boolean') {
		errors.error(path, 'Property[pattern.padZero] must be a boolean.');
	}
};

const validateParsedDateTimePattern = (pattern: Record<string, unknown>, path: string, errors: Parameters<PageContentNodeValidator<FormatInputNode>>[2]): void => {
	(['year', 'month', 'day', 'hour', 'minute', 'second'] as const).forEach((name) => {
		if (!HxPageRuntime.isAbsent(pattern[name]) && (typeof pattern[name] !== 'number' || !Number.isFinite(pattern[name] as number))) {
			errors.error(path, `Property[pattern.${name}] must be a number.`);
		}
	});
	if (!HxPageRuntime.isAbsent(pattern.groupSeparator) && typeof pattern.groupSeparator !== 'boolean') {
		errors.error(path, 'Property[pattern.groupSeparator] must be a boolean.');
	}
	(['dateSeparator', 'timeSeparator'] as const).forEach((name) => {
		if (!HxPageRuntime.isAbsent(pattern[name]) && typeof pattern[name] !== 'string') {
			errors.error(path, `Property[pattern.${name}] must be a string.`);
		}
	});
};

const validateStringPattern = (pattern: string, path: string, errors: Parameters<PageContentNodeValidator<FormatInputNode>>[2]): FormatPatternType | undefined => {
	if (pattern.trim().length === 0) {
		errors.error(path, 'Property[pattern] must be a pattern string or a parsed pattern object.');
		return (void 0);
	}
	if (pattern.startsWith('@n')) {
		if (HxFormatInputNumberPatternParser.parse(pattern) === false) {
			errors.error(path, 'Property[pattern] must be a valid number pattern (@n...).');
			return (void 0);
		}
		return 'number';
	}
	if (pattern.startsWith('@i')) {
		if (HxFormatInputIntegerPatternParser.parse(pattern) === false) {
			errors.error(path, 'Property[pattern] must be a valid integer pattern (@i...).');
			return (void 0);
		}
		return 'integer';
	}
	if (pattern.startsWith('@d')) {
		if (HxFormatInputDateTimePatternParser.parse(pattern) === false) {
			errors.error(path, 'Property[pattern] must be a valid datetime pattern (@d...).');
			return (void 0);
		}
		return 'datetime';
	}
	errors.error(path, 'Property[pattern] must be a number (@n...), integer (@i...) or datetime (@d...) pattern string, or a parsed pattern object.');
	return (void 0);
};

const validatePattern = (node: FormatInputNode, path: string, errors: Parameters<PageContentNodeValidator<FormatInputNode>>[2]): FormatPatternType | undefined => {
	const {pattern} = node;
	if (HxPageRuntime.isAbsent(pattern)) {
		errors.error(path, 'Property[pattern] is required.');
		return (void 0);
	}
	if (typeof pattern === 'string') {
		return validateStringPattern(pattern, path, errors);
	}
	if (!HxPageRuntime.isObject(pattern)) {
		errors.error(path, 'Property[pattern] must be a pattern string or a parsed pattern object.');
		return (void 0);
	}
	if (typeof pattern.type !== 'string' || !PATTERN_TYPES.has(pattern.type as FormatPatternType)) {
		errors.error(path, 'Property[pattern.type] must be one of number, integer, datetime.');
		return (void 0);
	}
	const kind = pattern.type as FormatPatternType;
	const record = pattern as unknown as Record<string, unknown>;
	if (kind === 'number') {
		validateParsedNumberPattern(record, path, errors);
	} else if (kind === 'integer') {
		validateParsedIntegerPattern(record, path, errors);
	} else {
		validateParsedDateTimePattern(record, path, errors);
	}
	return kind;
};

export const validateFormatInput: PageContentNodeValidator<FormatInputNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	const kind = validatePattern(node, path, errors);
	const hasDatetimeOptions = !HxPageRuntime.isAbsent(node.valueFormat)
		|| !HxPageRuntime.isAbsent(node.defaultValue)
		|| !HxPageRuntime.isAbsent(node.charPlaceholderOnEmpty);
	if (kind != null && kind !== 'datetime' && hasDatetimeOptions) {
		['valueFormat', 'defaultValue', 'charPlaceholderOnEmpty'].forEach((name) => {
			if (!HxPageRuntime.isAbsent((node as unknown as Record<string, unknown>)[name])) {
				errors.error(path, `Property[${name}] is only available for datetime format patterns.`);
			}
		});
	}
	if (!HxPageRuntime.isAbsent(node.valueFormat) && typeof node.valueFormat !== 'string') {
		errors.error(path, 'Property[valueFormat] must be a string.');
	}
	if (!HxPageRuntime.isAbsent(node.defaultValue)
		&& typeof node.defaultValue !== 'string' && !HxPageRuntime.isObject(node.defaultValue)) {
		errors.error(path, 'Property[defaultValue] must be a string or an object.');
	}
	if (!HxPageRuntime.isAbsent(node.charPlaceholderOnEmpty) && typeof node.charPlaceholderOnEmpty !== 'boolean') {
		errors.error(path, 'Property[charPlaceholderOnEmpty] must be a boolean.');
	}
	validateContentProp(node, 'placeholder', path, errors, childContext);
	validateContentListProp(node, 'prefix', path, errors, childContext);
	validateContentListProp(node, 'suffix', path, errors, childContext);
	HxPageRuntime.validateDomGroup(node.$box, '$box', path, errors);
	validateBooleanProps(node, ['selectAll', 'emitChangeOnBlur'], path, errors);
	validateNumberProps(node, ['emitChangeDelay'], path, errors);
	validateFunctionProps(node, ['toModel', 'fromModel'], path, errors);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled', '$readonly']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
