import {HxBox} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {BoxNode} from './types';

export const renderBox: PageContentNodeRenderer<BoxNode> = (node): ReactElement => {
	const {$children, ...props} = node;
	return createElement(
		HxBox,
		HxPageRuntime.buildReactProps(props),
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
