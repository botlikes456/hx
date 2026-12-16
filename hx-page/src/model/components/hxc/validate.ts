import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	isReactComponentType,
	validateCommonProps,
	validateDomGroups,
	validateReactiveProps
} from '../utils';
import type {HxcNode} from './types';

export const validateHxc: PageContentNodeValidator<HxcNode> = (node, path, errors, context): void => {
	if (!isReactComponentType(node.component)) {
		errors.error(path, 'Property[component] must be a React component or tag name.');
	}
	if (!HxPageRuntime.isAbsent(node.props) && !HxPageRuntime.isObject(node.props)) {
		errors.error(path, 'Property[props] must be an object.');
	}
	validateReactiveProps(node, path, errors, ['$visible', '$disabled', '$readonly']);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, childContext);
};
