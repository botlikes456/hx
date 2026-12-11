import {createElement, type ReactElement} from 'react';
import {HxGrid} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {GridNode} from './types';

export const renderGrid: PageContentNodeRenderer<GridNode> = (node): ReactElement => {
	return createElement(
		HxGrid,
		{
			columns: node.columns,
			gapX: node.gapX,
			gapY: node.gapY,
			alignItems: node.align
		},
		...HxPageRuntime.renderChildren(node.children ?? [])
	);
};
