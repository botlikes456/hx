import {createElement, type ReactElement} from 'react';
import {HxGrid} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {GridNode} from './types';

export const renderGrid: PageContentNodeRenderer<GridNode> = (node): ReactElement => {
	const {$children, ...props} = node;
	return createElement(
		HxGrid,
		{
			...HxPageRuntime.buildReactProps(props)
		},
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
