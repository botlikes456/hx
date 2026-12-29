import {HxPageRuntime, type PageContentNodeRenderer} from '@hxbl/page';
import {createElement, type ReactElement} from 'react';
import {HxAppHeader} from './component';
import type {AppHeaderNode} from './types';

export const renderAppHeader: PageContentNodeRenderer<AppHeaderNode> = (node): ReactElement => {
	const {$nodeType: _nodeType, brandIcon, brandText, home, content, signout, sticky, zIndex, ...props} = node;
	void _nodeType;
	return createElement(HxAppHeader, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(props),
		brandIcon: HxPageRuntime.renderContent(brandIcon),
		brandText: HxPageRuntime.renderContent(brandText),
		home,
		content: HxPageRuntime.renderContent(content),
		signout,
		sticky,
		zIndex
	} as never);
};
