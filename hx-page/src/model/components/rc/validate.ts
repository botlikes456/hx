import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {isReactComponentType} from '../utils';
import type {RcNode} from './types';

export const validateRc: PageContentNodeValidator<RcNode> = (node, path, errors): void => {
	if (!isReactComponentType(node.component)) {
		errors.error(path, 'Property[component] must be a React component or tag name.');
	}
	if (!HxPageRuntime.isAbsent(node.props) && !HxPageRuntime.isObject(node.props)) {
		errors.error(path, 'Property[props] must be an object.');
	}
	HxPageRuntime.validateChildrenOfContainer(node, path, errors);
};
