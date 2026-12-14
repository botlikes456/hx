import {createElement, type ReactElement} from 'react';
import {HxGrid} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {GridNode} from './types';

export const renderGrid: PageContentNodeRenderer<GridNode> = (node): ReactElement => {
	const {type, children, ...props} = node;
	void type;
	return createElement(
		HxGrid,
		props,
		...HxPageRuntime.renderChildren(children ?? [])
	);
};
