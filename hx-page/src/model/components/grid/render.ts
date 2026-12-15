import {createElement, type ReactElement} from 'react';
import {HxGrid} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {renderTooltip} from '../tooltip';
import type {GridNode} from './types';

export const renderGrid: PageContentNodeRenderer<GridNode> = (node): ReactElement => {
	const {$nodeType, children, attrs, style, events, tooltip, ...props} = node;
	void $nodeType;
	return createElement(
		HxGrid,
		{
			...props,
			...attrs,
			...events,
			...(style ? {style} : {}),
			...(tooltip == null ? {} : {tooltip: renderTooltip(tooltip)})
		},
		...HxPageRuntime.renderChildren(children ?? [])
	);
};
