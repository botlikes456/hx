import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateBooleanProps,
	validateCommonProps,
	validateContentProp,
	validateDomGroups,
	validateEnumProp,
	validateModelBinding,
	validateNumberProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import type {TextareaNode} from './types';

const RESIZE_VALUES = new Set(['none', 'both', 'dir-x', 'dir-y']);

export const validateTextarea: PageContentNodeValidator<TextareaNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateContentProp(node, 'placeholder', path, errors, childContext);
	validateEnumProp(node, 'resize', RESIZE_VALUES, path, errors);
	validateBooleanProps(node, ['selectAll', 'emitChangeOnBlur'], path, errors);
	validateNumberProps(node, ['rows', 'charLimit', 'emitChangeDelay'], path, errors);
	if (!HxPageRuntime.isAbsent(node.autoRows) && typeof node.autoRows !== 'boolean' && typeof node.autoRows !== 'number') {
		errors.error(path, 'Property[autoRows] must be a boolean or a number.');
	}
	HxPageRuntime.validateDomGroup(node.$box, '$box', path, errors);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled', '$readonly']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
