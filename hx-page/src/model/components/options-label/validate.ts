import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateCommonProps,
	validateDomGroups,
	validateModelBinding,
	validateOptionsProps,
	validateReactiveProps,
	validateWithLabelProps
} from '../utils';
import {validateOptionContentProps} from '../utils';
import type {OptionsLabelNode} from './types';

export const validateOptionsLabel: PageContentNodeValidator<OptionsLabelNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateOptionsProps(node, path, errors, childContext);
	validateOptionContentProps(node, ['optionsOnLoadKey', 'noOptionsKey', 'optionNotFoundKey'], path, errors, childContext);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
