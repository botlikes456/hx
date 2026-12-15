import {
	HxPageRuntime,
	type PageContentNodeValidationErrors,
	type PageContentNodeValidator
} from '../../../runtime';
import {validateTooltip} from '../tooltip';
import {validateDomGroups} from '../utils';
import type {LabelNode} from './types';

const LABEL_COLORS = new Set(['primary', 'success', 'warn', 'danger', 'info', 'waive']);

/** Text is optional: a label bound to the model through $model/$field has none. */
const validateText = (node: LabelNode, path: string, errors: PageContentNodeValidationErrors): void => {
	if (HxPageRuntime.isAbsent(node.text)) {
		return;
	}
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

export const validateLabel: PageContentNodeValidator<LabelNode> = (node, path, errors): void => {
	validateText(node, path, errors);
	if (!HxPageRuntime.isAbsent(node.color) && !LABEL_COLORS.has(node.color as string)) {
		errors.error(path, `Property[color] must be one of ${[...LABEL_COLORS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.$disabled) && typeof node.$disabled !== 'boolean') {
		errors.error(path, 'Property[$disabled] must be a boolean.');
	}
	validateDomGroups(node, path, errors);
	validateTooltip(node.tooltip, path, errors);
};
