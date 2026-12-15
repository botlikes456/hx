import {HxFlex} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {FlexNode} from './types';

export const renderFlex: PageContentNodeRenderer<FlexNode> = (node): ReactElement => {
	const {direction, $children, ...props} = node;
	return createElement(
		HxFlex,
		{
			...HxPageRuntime.buildReactProps(props),
			...(direction == null ? {} : {direction})
		},
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
