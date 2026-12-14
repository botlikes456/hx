import type {ReactNode} from 'react';
import type {HxTooltipProps} from '@hxbl/components';
import {
	HxPageRuntime,
	type PageContentNode,
	type PageContentNodeTooltipOptions,
	type PageContentNodeValidationErrors
} from '../../../runtime';

const isPageNode = (value: object): value is PageContentNode => 'type' in value;

/** Convert a page tooltip into the value an Hx component consumes. */
export const renderTooltip = (tooltip: PageContentNodeTooltipOptions | undefined): ReactNode | HxTooltipProps => {
	if (tooltip == null || typeof tooltip === 'string') {
		return tooltip;
	}
	if (isPageNode(tooltip)) {
		return {content: HxPageRuntime.renderNode(tooltip)};
	}
	return {
		...tooltip,
		content: typeof tooltip.content === 'string' ? tooltip.content : HxPageRuntime.renderNode(tooltip.content)
	};
};

/** Validate a page tooltip without throwing. */
export const validateTooltip = (tooltip: unknown, path: string, errors: PageContentNodeValidationErrors): void => {
	if (HxPageRuntime.isAbsent(tooltip) || typeof tooltip === 'string') {
		return;
	}
	if (!HxPageRuntime.isObject(tooltip)) {
		errors.error(path, 'Property[tooltip] must be a string or an object.');
		return;
	}
	if (isPageNode(tooltip)) {
		HxPageRuntime.validateNode(tooltip, `${path} > tooltip`, errors);
		return;
	}
	const content = tooltip.content;
	if (HxPageRuntime.isAbsent(content)) {
		errors.error(path, 'Property[tooltip.content] is required.');
		return;
	}
	if (typeof content === 'string') {
		return;
	}
	if (!HxPageRuntime.isObject(content)) {
		errors.error(path, 'Property[tooltip.content] must be a string or a page node.');
		return;
	}
	HxPageRuntime.validateNode(content, `${path} > tooltip`, errors);
};
