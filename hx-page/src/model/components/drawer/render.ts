import {HxDrawer} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {DrawerNode} from './types';

export const renderDrawer: PageContentNodeRenderer<DrawerNode> = (node): ReactElement => {
	const {$children, ...props} = node;
	return createElement(
		HxDrawer,
		HxPageRuntime.buildReactProps(props) as never,
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
