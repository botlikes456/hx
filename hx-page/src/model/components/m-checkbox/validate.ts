import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	DIRECTIONS,
	GAPS,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateFunctionProps,
	validateModelBinding,
	validateNumberProps,
	validateOptionsProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import {validateOptionContentProps} from '../utils';
import type {MCheckboxNode} from './types';

export const validateMCheckbox: PageContentNodeValidator<MCheckboxNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateOptionsProps(node, path, errors, childContext);
	validateEnumProp(node, 'direction', DIRECTIONS, path, errors);
	validateEnumProp(node, 'gapX', GAPS, path, errors);
	validateEnumProp(node, 'gapY', GAPS, path, errors);
	validateNumberProps(node, ['lanes', 'maxChecked'], path, errors);
	validateBooleanProps(node, ['enterToSwitchValue', 'spaceToSwitchValue'], path, errors);
	validateFunctionProps(node, ['toModel', 'fromModel'], path, errors);
	validateOptionContentProps(node, ['optionsOnLoadKey', 'noOptionsKey'], path, errors, childContext);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
