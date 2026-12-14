import {
	HxPageRuntime,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {validateTooltip} from '../tooltip';
import {validateDomGroups} from '../utils';
import type {ButtonNode} from './types';

const BUTTON_VARIANTS = new Set(['solid', 'outline', 'ghost', 'link']);
const BUTTON_COLORS = new Set(['primary', 'success', 'warn', 'danger', 'info', 'waive']);

const validateText = (node: ButtonNode, path: string, errors: PageContentNodeValidationErrors): void => {
	if (typeof node.text === 'string') {
		if (node.text.trim().length === 0) {
			errors.error(path, 'Property[text] must be a non-empty string or a page node.');
		}
	} else if (HxPageRuntime.isObject(node.text)) {
		HxPageRuntime.validateNode(node.text, path, errors);
	} else {
		errors.error(path, 'Property[text] must be a non-empty string or a page node.');
	}
};

export const validateButton: PageContentNodeValidator<ButtonNode> = (node, path, errors): void => {
	validateText(node, path, errors);
	if (!HxPageRuntime.isAbsent(node.variant) && !BUTTON_VARIANTS.has(node.variant as string)) {
		errors.error(path, `Property[variant] must be one of ${[...BUTTON_VARIANTS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.color) && !BUTTON_COLORS.has(node.color as string)) {
		errors.error(path, `Property[color] must be one of ${[...BUTTON_COLORS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.$disabled) && typeof node.$disabled !== 'boolean') {
		errors.error(path, 'Property[$disabled] must be a boolean.');
	}
	validateDomGroups(node, path, errors);
	validateTooltip(node.tooltip, path, errors);
};
