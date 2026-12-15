import {isValidElement} from 'react';
import {
	HxPageRuntime,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {validateTooltip} from '../tooltip';
import {validateDomGroups} from '../utils';
import type {InputNode} from './types';

const INPUT_TYPES = new Set(['text', 'password']);
const CONTENT_MESSAGE = ' must be a non-empty string, a page node or a React element.';

/** One content value: a non-empty string, a page node or a React element. */
const validateContentValue = (value: unknown, property: string, path: string, errors: PageContentNodeValidationErrors): void => {
	if (typeof value === 'string') {
		if (value.trim().length === 0) {
			errors.error(path, `Property[${property}]${CONTENT_MESSAGE}`);
		}
		return;
	}
	if (typeof value === 'number' || isValidElement(value)) {
		return;
	}
	if (HxPageRuntime.isPageNode(value)) {
		HxPageRuntime.validateNode(value, path, errors);
		return;
	}
	errors.error(path, `Property[${property}]${CONTENT_MESSAGE}`);
};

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
		validateContentValue(entry, `${name}[${index}]`, path, errors);
	});
};

/** The `$box` wrapper DOM groups. */
const validateBox = (node: InputNode, path: string, errors: PageContentNodeValidationErrors): void => {
	const $box = node.$box;
	if (HxPageRuntime.isAbsent($box)) {
		return;
	}
	if (!HxPageRuntime.isObject($box)) {
		errors.error(path, 'Property[$box] must be an object.');
		return;
	}
	if (!HxPageRuntime.isAbsent($box.attrs) && !HxPageRuntime.isObject($box.attrs)) {
		errors.error(path, 'Property[$box.attrs] must be an object.');
	}
	if (!HxPageRuntime.isAbsent($box.style) && !HxPageRuntime.isObject($box.style)) {
		errors.error(path, 'Property[$box.style] must be an object.');
	}
	const handlers = $box.events;
	if (HxPageRuntime.isAbsent(handlers)) {
		return;
	}
	if (!HxPageRuntime.isObject(handlers)) {
		errors.error(path, 'Property[$box.events] must be an object.');
		return;
	}
	Object.entries(handlers).forEach(([name, handler]) => {
		if (!/^on[A-Z]/.test(name) || typeof handler !== 'function') {
			errors.error(path, `Property[$box.events.${name}] must be an "onXxx" function.`);
		}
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
		validateContentValue(node.placeholder, 'placeholder', path, errors);
	}
	validateContentList(node, 'prefix', path, errors);
	validateContentList(node, 'suffix', path, errors);
	validateBox(node, path, errors);
	if (!HxPageRuntime.isAbsent(node.$disabled) && typeof node.$disabled !== 'boolean') {
		errors.error(path, 'Property[$disabled] must be a boolean.');
	}
	validateReadonly(node, path, errors);
	validateDomGroups(node, path, errors);
	validateTooltip(node.tooltip, path, errors);
};
