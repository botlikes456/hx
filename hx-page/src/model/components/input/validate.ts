import {
	HxPageRuntime,
	type PageContentNodeValidationContext,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {
	isStringOrStringList,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateFunctionProps,
	validateReactiveProps,
	validateWithLabelProps
} from '../utils';
import type {InputNode} from './types';

const INPUT_TYPES = new Set(['text', 'password']);

/** The prefix / suffix content lists. */
const validateContentList = (node: InputNode, name: 'prefix' | 'suffix', path: string, errors: PageContentNodeValidationErrors, context?: PageContentNodeValidationContext): void => {
	const list = node[name];
	if (HxPageRuntime.isAbsent(list)) {
		return;
	}
	if (!Array.isArray(list)) {
		errors.error(path, `Property[${name}] must be an array of content values.`);
		return;
	}
	list.forEach((entry: unknown, index: number) => {
		HxPageRuntime.validateContentValue(entry, `${name}[${index}]`, path, errors, context);
	});
};

/** The with-check props of the pre-built `HxWithCheckInput` wrapper. */
const validateCheck = (node: InputNode, path: string, errors: PageContentNodeValidationErrors): void => {
	const {$check, alwaysKeepMessageDOM, $checkBox, $checkMsg} = node;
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
	HxPageRuntime.validateDomGroup($checkBox, '$checkBox', path, errors);
	HxPageRuntime.validateDomGroup($checkMsg, '$checkMsg', path, errors);
};

export const validateInput: PageContentNodeValidator<InputNode> = (node, path, errors, context): void => {
	// an unbound input cannot render: HxInput requires the model binding, either own or inherited
	if (HxPageRuntime.isAbsent(node.$model) && context?.hasModel !== true) {
		errors.error(path, 'Property[$model] is required.');
	}
	if (HxPageRuntime.isAbsent(node.$field)) {
		errors.error(path, 'Property[$field] is required.');
	}
	if (!HxPageRuntime.isAbsent(node.type) && !INPUT_TYPES.has(node.type as string)) {
		errors.error(path, `Property[type] must be one of ${[...INPUT_TYPES].join(', ')}.`);
	}
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	if (!HxPageRuntime.isAbsent(node.placeholder)) {
		HxPageRuntime.validateContentValue(node.placeholder, 'placeholder', path, errors, childContext);
	}
	validateContentList(node, 'prefix', path, errors, childContext);
	validateContentList(node, 'suffix', path, errors, childContext);
	HxPageRuntime.validateDomGroup(node.$box, '$box', path, errors);
	validateBooleanProps(node, ['selectAll', 'emitChangeOnBlur'], path, errors);
	if (!HxPageRuntime.isAbsent(node.emitChangeDelay) && typeof node.emitChangeDelay !== 'number') {
		errors.error(path, 'Property[emitChangeDelay] must be a number.');
	}
	validateFunctionProps(node, ['toModel', 'fromModel'], path, errors);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled', '$readonly']);
	validateCommonProps(node, path, errors);
	validateCheck(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
