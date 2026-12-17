import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateValuesPair} from '../checkbox';
import {
	validateBooleanProps,
	validateCommonProps,
	validateContentProp,
	validateDomGroups,
	validateModelBinding,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import type {RadioNode} from './types';

export const validateRadio: PageContentNodeValidator<RadioNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateContentProp(node, 'text', path, errors, childContext);
	validateValuesPair(node.values, path, errors);
	validateBooleanProps(node, ['allowUnchecked', 'enterToSwitchValue', 'spaceToSwitchValue'], path, errors);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
