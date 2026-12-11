import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import type {ButtonNode} from './types';

const BUTTON_VARIANTS = new Set(['solid', 'outline', 'ghost', 'link']);
const BUTTON_COLORS = new Set(['primary', 'success', 'warn', 'danger', 'info', 'waive']);

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;

export const validateButton: PageContentNodeValidator<ButtonNode> = (node, path, errors): void => {
	if (!isText(node.text)) {
		errors.error(path, 'Property[text] must be a non-empty string.');
	}
	if (!HxPageRuntime.isAbsent(node.variant) && !BUTTON_VARIANTS.has(node.variant as string)) {
		errors.error(path, `Property[variant] must be one of ${[...BUTTON_VARIANTS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.color) && !BUTTON_COLORS.has(node.color as string)) {
		errors.error(path, `Property[color] must be one of ${[...BUTTON_COLORS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.disabled) && typeof node.disabled !== 'boolean') {
		errors.error(path, 'Property[disabled] must be a boolean.');
	}
	if (!HxPageRuntime.isAbsent(node.onPress) && typeof node.onPress !== 'function') {
		errors.error(path, 'Property[onPress] must be a function.');
	}
};
