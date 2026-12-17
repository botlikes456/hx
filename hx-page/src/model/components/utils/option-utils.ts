import {
	HxPageRuntime,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationErrors
} from '../../../runtime';
import {renderContent} from './render-utils';
import {
	isStringOrStringList,
	POPUP_ALIGN_TO,
	POPUP_POSITIONS,
	validateBooleanProps,
	validateContentProp,
	validateEnumProp,
	validateFunctionProps,
	validateNumberProps
} from './validate-utils';

const ON_OPTIONS_CHANGE_STRINGS = new Set(['none', 'clear']);

/** Validate the `options` source field and its option entries. */
export const validateOptionsSource = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const options = (node as { options?: unknown }).options;
	if (HxPageRuntime.isAbsent(options)) {
		errors.error(path, 'Property[options] is required.');
		return;
	}
	if (typeof options === 'function') {
		return;
	}
	if (!Array.isArray(options)) {
		errors.error(path, 'Property[options] must be an array of option objects or a function.');
		return;
	}
	options.forEach((option: unknown, index: number) => {
		if (!HxPageRuntime.isObject(option)) {
			errors.error(path, `Property[options[${index}]] must be an object.`);
			return;
		}
		if (!('value' in option)) {
			errors.error(path, `Property[options[${index}].value] is required.`);
		}
		if (HxPageRuntime.isAbsent(option.label)) {
			errors.error(path, `Property[options[${index}].label] is required.`);
		} else if (typeof option.label === 'string') {
			if (option.label.trim().length === 0) {
				errors.error(path, `Property[options[${index}].label] must be a non-empty string, a page node or a React element.`);
			}
		} else if (typeof option.label !== 'number' && !HxPageRuntime.isReactNode(option.label) && !HxPageRuntime.isContentNode(option.label)) {
			errors.error(path, `Property[options[${index}].label] must be a non-empty string, a page node or a React element.`);
		} else if (HxPageRuntime.isContentNode(option.label)) {
			HxPageRuntime.validateNode(option.label, `${path} > options[${index}].label`, errors, context);
		}
		if (!HxPageRuntime.isAbsent(option.selectedLabel)) {
			if (HxPageRuntime.isContentNode(option.selectedLabel)) {
				HxPageRuntime.validateNode(option.selectedLabel, `${path} > options[${index}].selectedLabel`, errors, context);
			} else if (typeof option.selectedLabel === 'string' && option.selectedLabel.trim().length === 0) {
				errors.error(path, `Property[options[${index}].selectedLabel] must be a non-empty string, a page node or a React element.`);
			} else if (typeof option.selectedLabel !== 'number' && !HxPageRuntime.isReactNode(option.selectedLabel)) {
				errors.error(path, `Property[options[${index}].selectedLabel] must be a non-empty string, a page node or a React element.`);
			}
		}
	});
};

/** Validate the shared select-options props: options, optionsDependsOn and onOptionsChange. */
export const validateOptionsProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	validateOptionsSource(node, path, errors, context);
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.optionsDependsOn) && !isStringOrStringList(record.optionsDependsOn)) {
		errors.error(path, 'Property[optionsDependsOn] must be a string or an array of strings.');
	}
	const onOptionsChange = record.onOptionsChange;
	if (!HxPageRuntime.isAbsent(onOptionsChange)
		&& !(typeof onOptionsChange === 'string' && ON_OPTIONS_CHANGE_STRINGS.has(onOptionsChange))
		&& typeof onOptionsChange !== 'function') {
		errors.error(path, 'Property[onOptionsChange] must be "none", "clear" or a function.');
	}
};

/** Validate the popup placement and sizing props shared by select, date-time picker and actions. */
export const validatePopupProps = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	validateEnumProp(node, 'popupPosition', POPUP_POSITIONS, path, errors);
	validateEnumProp(node, 'popupAlignTo', POPUP_ALIGN_TO, path, errors);
	validateNumberProps(node, ['zIndex', 'gapToEdge', 'minPopupWidth', 'maxPopupHeight'], path, errors);
};

/** Validate the content fields of select-like nodes and option keys. */
export const validateOptionContentProps = (
	node: object,
	names: readonly string[],
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	names.forEach((name) => validateContentProp(node, name, path, errors, context));
};

/** Render the optional content fields of a node into a props fragment. */
export const renderContentFields = (node: object, names: readonly string[]): Record<string, unknown> => {
	const record = node as Record<string, unknown>;
	const rendered: Record<string, unknown> = {};
	names.forEach((name) => {
		const value = record[name];
		if (value !== (void 0)) {
			rendered[name] = renderContent(value);
		}
	});
	return rendered;
};

/** Validate the shared behavior fields of select and multi-select. */
export const validateSelectBehaviorProps = (
	node: object,
	path: string,
	errors: PageContentNodeValidationErrors,
	context: PageContentNodeValidationContext | undefined,
	contentNames: readonly string[]
): void => {
	validateBooleanProps(node, [
		'clearable', 'filter', 'sort', 'placeholder', 'showSelectedOnPopupOpen',
		'sameWidthAtMinimum', 'enterToOpenPopup', 'spaceToOpenPopup'
	], path, errors);
	validateNumberProps(node, ['filterWhenOptionExceed'], path, errors);
	validateFunctionProps(node, ['selectedLabel'], path, errors);
	validateOptionContentProps(node, ['downIcon', ...contentNames], path, errors, context);
	validatePopupProps(node, path, errors);
};
