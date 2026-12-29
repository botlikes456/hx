import {HxPageRuntime, type PageContentNodeValidator} from '@hxbl/page';
import {
	validateBooleanProp,
	validateContentProp,
	validateDomProps,
	validateFunctionProp,
	validateNumberProp
} from '../utils/validate';
import type {AppHeaderNode} from './types';

export const validateAppHeader: PageContentNodeValidator<AppHeaderNode> = (node, path, errors, context) => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	const record = node as unknown as Record<string, unknown>;
	validateContentProp(node.brandIcon, 'brandIcon', path, errors, childContext);
	validateContentProp(node.brandText, 'brandText', path, errors, childContext);
	validateContentProp(node.content, 'content', path, errors, childContext);
	validateFunctionProp(record.home, 'home', path, errors);
	validateFunctionProp(record.signout, 'signout', path, errors);
	validateBooleanProp(record.sticky, 'sticky', path, errors);
	validateNumberProp(node.zIndex, 'zIndex', path, errors);
	validateDomProps(record, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
