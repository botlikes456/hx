import {HxTabs} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {TabsNode} from './types';

export const renderTabs: PageContentNodeRenderer<TabsNode> = (node): ReactElement => {
	const content = node.content.map((tab) => ({
		...tab,
		header: HxPageRuntime.renderContent(tab.header),
		body: HxPageRuntime.renderContent(tab.body)
	}));
	return createElement(HxTabs, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(node),
		content
	} as never);
};
