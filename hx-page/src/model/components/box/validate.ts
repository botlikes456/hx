import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateCommonProps, validateDomGroups, validateReactiveProps} from '../utils';
import type {BoxNode} from './types';

export const validateBox: PageContentNodeValidator<BoxNode> = (node, path, errors, context): void => {
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, childContext);
};
