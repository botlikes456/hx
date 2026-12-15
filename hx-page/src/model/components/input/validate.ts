import {HxPageRuntime, type PageContentNodeValidationErrors, type PageContentNodeValidator} from '../../../runtime';
import {validateDomGroups} from '../utils';
import type {InputNode} from './types';

const INPUT_TYPES = new Set(['text', 'password']);

/** The prefix / suffix content lists. */
const validateContentList = (node: InputNode, name: 'prefix' | 'suffix', path: string, errors: PageContentNodeValidationErrors): void => {
	const list = node[name];
	if (HxPageRuntime.isAbsent(list)) {
		return;
	}
	if (!Array.isArray(list)) {
		errors.error(path, `Property[${name}] must be an array of content values.`);
		return;
	}
	list.forEach((entry: unknown, index: number) => {
		HxPageRuntime.validateContentValue(entry, `${name}[${index}]`, path, errors);
	});
};

/** `$readonly` mirrors `$disabled` but also accepts a function or a monitor object. */
const validateReadonly = (node: InputNode, path: string, errors: PageContentNodeValidationErrors): void => {
	const $readonly = node.$readonly;
	if (HxPageRuntime.isAbsent($readonly)) {
		return;
	}
	if (typeof $readonly === 'boolean' || typeof $readonly === 'function') {
		return;
	}
	if (HxPageRuntime.isObject($readonly) && 'on' in $readonly && 'handle' in $readonly) {
		return;
	}
	errors.error(path, 'Property[$readonly] must be a boolean, a function of the model, or an object with "on" and "handle".');
};

const isPathOrPathList = (value: unknown): boolean => {
	if (typeof value === 'string') {
		return true;
	}
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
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
		if (!HxPageRuntime.isAbsent($check.on) && !isPathOrPathList($check.on)) {
			errors.error(path, 'Property[$check.on] must be a string or an array of strings.');
		}
		if (!HxPageRuntime.isAbsent($check.scopes) && !isPathOrPathList($check.scopes)) {
			errors.error(path, 'Property[$check.scopes] must be a string or an array of strings.');
		}
	}
	if (!HxPageRuntime.isAbsent(alwaysKeepMessageDOM) && typeof alwaysKeepMessageDOM !== 'boolean') {
		errors.error(path, 'Property[alwaysKeepMessageDOM] must be a boolean.');
	}
	HxPageRuntime.validateDomGroup($checkBox, '$checkBox', path, errors);
	HxPageRuntime.validateDomGroup($checkMsg, '$checkMsg', path, errors);
};

export const validateInput: PageContentNodeValidator<InputNode> = (node, path, errors): void => {
	// an unbound input cannot render: HxInput requires the model binding
	if (HxPageRuntime.isAbsent(node.$model)) {
		errors.error(path, 'Property[$model] is required.');
	}
	if (HxPageRuntime.isAbsent(node.$field)) {
		errors.error(path, 'Property[$field] is required.');
	}
	if (!HxPageRuntime.isAbsent(node.type) && !INPUT_TYPES.has(node.type as string)) {
		errors.error(path, `Property[type] must be one of ${[...INPUT_TYPES].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.placeholder)) {
		HxPageRuntime.validateContentValue(node.placeholder, 'placeholder', path, errors);
	}
	validateContentList(node, 'prefix', path, errors);
	validateContentList(node, 'suffix', path, errors);
	HxPageRuntime.validateDomGroup(node.$box, '$box', path, errors);
	if (!HxPageRuntime.isAbsent(node.$disabled) && typeof node.$disabled !== 'boolean') {
		errors.error(path, 'Property[$disabled] must be a boolean.');
	}
	validateReadonly(node, path, errors);
	validateCheck(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors);
};
