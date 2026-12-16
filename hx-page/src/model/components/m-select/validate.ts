import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateFunctionProps,
	validateModelBinding,
	validateOptionsProps,
	validateReactiveProps,
	validateSelectBehaviorProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import type {MSelectNode} from './types';

export const validateMSelect: PageContentNodeValidator<MSelectNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateOptionsProps(node, path, errors, childContext);
	validateBooleanProps(node, ['compact'], path, errors);
	validateFunctionProps(node, ['toModel', 'fromModel'], path, errors);
	validateSelectBehaviorProps(node, path, errors, childContext, [
		'placeholderKey', 'filterPlaceholderKey', 'optionsOnLoadKey', 'noOptionsKey'
	]);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
