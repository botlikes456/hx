import {HxPanel} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {PanelNode} from './types';

export const renderPanel: PageContentNodeRenderer<PanelNode> = (node): ReactElement => {
	const {title, $header, $body, $children, ...props} = node;
	return createElement(
		HxPanel,
		{
			...HxPageRuntime.buildReactProps<Record<string, unknown>>(props),
			...(title == null ? {} : {title: HxPageRuntime.renderContent(title)}),
			...($header == null ? {} : {$domHeader: HxPageRuntime.buildDomGroup($header)}),
			...($body == null ? {} : {$domBody: HxPageRuntime.buildDomGroup($body)})
		} as never,
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
