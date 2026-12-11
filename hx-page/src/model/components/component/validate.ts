import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import type {ComponentNode} from './types';

export const validateComponent: PageContentNodeValidator<ComponentNode> = (node, path, errors): void => {
	if (typeof node.component !== 'string' && typeof node.component !== 'function') {
		errors.error(path, 'Component must be a React component or tag name.');
	}
	if (!HxPageRuntime.isAbsent(node.props) && !HxPageRuntime.isObject(node.props)) {
		errors.error(path, 'Props must be an object.');
	}
	HxPageRuntime.validateChildrenOfContainer(node, path, errors);
};
