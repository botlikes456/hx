import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateBooleanProps, validateCommonProps, validateDomGroups, validateReactiveProps} from '../utils';
import type {ButtonNode} from './types';

const BUTTON_VARIANTS = new Set(['solid', 'outline', 'ghost', 'link']);
const BUTTON_COLORS = new Set(['primary', 'success', 'warn', 'danger', 'info', 'waive']);

export const validateButton: PageContentNodeValidator<ButtonNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	HxPageRuntime.validateContentValue(node.text, 'text', path, errors, childContext);
	if (!HxPageRuntime.isAbsent(node.variant) && !BUTTON_VARIANTS.has(node.variant as string)) {
		errors.error(path, `Property[variant] must be one of ${[...BUTTON_VARIANTS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.color) && !BUTTON_COLORS.has(node.color as string)) {
		errors.error(path, `Property[color] must be one of ${[...BUTTON_COLORS].join(', ')}.`);
	}
	validateBooleanProps(node, ['uppercase', 'valueUseI18N'], path, errors);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
