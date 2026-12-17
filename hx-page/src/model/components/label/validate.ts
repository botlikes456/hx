import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	GAPS,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateReactiveProps,
	validateWithLabelProps
} from '../utils';
import type {LabelNode} from './types';

const LABEL_COLORS = new Set(['primary', 'success', 'warn', 'danger', 'info', 'waive']);
const LABEL_PADDING_X = new Set([...GAPS, 'text-indent']);

export const validateLabel: PageContentNodeValidator<LabelNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	// text is optional: a label bound to the model through $model/$field has none
	if (!HxPageRuntime.isAbsent(node.text)) {
		HxPageRuntime.validateContentValue(node.text, 'text', path, errors, childContext);
	}
	if (!HxPageRuntime.isAbsent(node.color) && !LABEL_COLORS.has(node.color as string)) {
		errors.error(path, `Property[color] must be one of ${[...LABEL_COLORS].join(', ')}.`);
	}
	validateBooleanProps(node, ['opaque', 'clickable', 'hoverable', 'hovered', 'active', 'valueUseI18N', 'indent'], path, errors);
	if (!HxPageRuntime.isAbsent(node.format) && typeof node.format !== 'string' && typeof node.format !== 'function') {
		errors.error(path, 'Property[format] must be a format code string or a function.');
	}
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors, LABEL_PADDING_X);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
