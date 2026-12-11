import {createElement, type ReactElement} from 'react';
import {HxFlex} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {FlexNode} from './types';

export const renderFlex: PageContentNodeRenderer<FlexNode> = (node): ReactElement => {
	return createElement(
		HxFlex,
		{
			direction: node.direction,
			gapX: node.gapX,
			gapY: node.gapY,
			alignItems: node.align,
			wrap: node.wrap
		},
		...HxPageRuntime.renderChildren(node.children ?? [])
	);
};
