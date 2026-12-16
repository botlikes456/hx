import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	DIRECTIONS,
	GAPS,
	validateBooleanProps,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateModelBinding,
	validateNumberProps,
	validateOptionsProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import {validateOptionContentProps} from '../utils';
import type {MRadioNode} from './types';

export const validateMRadio: PageContentNodeValidator<MRadioNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateOptionsProps(node, path, errors, childContext);
	validateEnumProp(node, 'direction', DIRECTIONS, path, errors);
	validateEnumProp(node, 'gapX', GAPS, path, errors);
	validateEnumProp(node, 'gapY', GAPS, path, errors);
	validateNumberProps(node, ['lanes'], path, errors);
	validateBooleanProps(node, ['enterToSwitchValue', 'spaceToSwitchValue'], path, errors);
	validateOptionContentProps(node, ['optionsOnLoadKey', 'noOptionsKey'], path, errors, childContext);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
