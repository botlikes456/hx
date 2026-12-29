import {HxPageRuntime, type PageContentNodeRenderer} from '@hxbl/page';
import {createElement, type ReactElement} from 'react';
import {HxPageHeader} from './component';
import type {PageHeaderNode} from './types';

const toComponentProps = (node: object): Record<string, unknown> => {
	const {text, ...rest} = node as Record<string, unknown>;
	const props = HxPageRuntime.buildReactProps<Record<string, unknown>>(rest);
	if (text === (void 0)) {
		return props;
	}
	return {...props, text: HxPageRuntime.renderContent(text as never)};
};

export const renderPageHeader: PageContentNodeRenderer<PageHeaderNode> = (node): ReactElement => {
	const {$nodeType: _nodeType, breadcrumb, title, description, actions, ...props} = node;
	void _nodeType;
	return createElement(HxPageHeader, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(props),
		breadcrumb: breadcrumb?.map(toComponentProps),
		title: HxPageRuntime.renderContent(title),
		description: HxPageRuntime.renderContent(description),
		actions: actions?.map(toComponentProps)
	} as never);
};
