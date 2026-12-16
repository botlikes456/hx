import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {HxcNode} from './types';

export const renderHxc: PageContentNodeRenderer<HxcNode> = (node): ReactElement => {
	const {$children, component, props, ...shared} = node;
	return createElement(
		component,
		{
			...(props ?? {}),
			...HxPageRuntime.buildReactProps(shared)
		},
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
