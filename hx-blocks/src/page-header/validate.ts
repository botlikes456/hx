import {HxPageRuntime, type PageContentNodeValidator} from '@hxbl/page';
import {
	validateContentProp,
	validateDomProps
} from '../utils/validate';
import type {PageHeaderNode} from './types';

export const validatePageHeader: PageContentNodeValidator<PageHeaderNode> = (node, path, errors, context) => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	const record = node as unknown as Record<string, unknown>;
	if (HxPageRuntime.isAbsent(node.title) || (typeof node.title === 'string' && node.title.trim().length === 0)) {
		errors.error(path, 'Property[title] is required and must be non-empty.');
	} else {
		validateContentProp(node.title, 'title', path, errors, childContext);
	}
	validateContentProp(node.description, 'description', path, errors, childContext);
	if (node.breadcrumb != null) {
		if (!Array.isArray(node.breadcrumb)) {
			errors.error(path, 'Property[breadcrumb] must be an array of $hx-label nodes.');
		} else {
			node.breadcrumb.forEach((crumb, index) => {
				if (crumb == null || (crumb as {$nodeType?: string}).$nodeType !== '$hx-label') {
					errors.error(path, `Property[breadcrumb[${index}]] must be a $hx-label node.`);
				} else {
					HxPageRuntime.validateNode(crumb, `${path} > $hx-label`, errors, childContext);
				}
			});
		}
	}
	if (node.actions != null) {
		if (!Array.isArray(node.actions)) {
			errors.error(path, 'Property[actions] must be an array of $hx-button nodes.');
		} else {
			node.actions.forEach((action, index) => {
				if (action == null || (action as {$nodeType?: string}).$nodeType !== '$hx-button') {
					errors.error(path, `Property[actions[${index}]] must be a $hx-button node.`);
				} else {
					HxPageRuntime.validateNode(action, `${path} > $hx-button`, errors, childContext);
				}
			});
		}
	}
	validateDomProps(record, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
