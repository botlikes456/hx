import {createElement, type ReactElement} from 'react';
import {HxFlex} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {FlexNode} from './types';

export const renderFlex: PageContentNodeRenderer<FlexNode> = (node): ReactElement => {
	const {type, direction, children, ...props} = node;
	void type;
	return createElement(
		HxFlex,
		{direction, ...props},
		...HxPageRuntime.renderChildren(children ?? [])
	);
};
