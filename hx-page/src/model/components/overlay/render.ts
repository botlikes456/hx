import {HxOverlay} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {OverlayNode} from './types';

export const renderOverlay: PageContentNodeRenderer<OverlayNode> = (node): ReactElement => {
	const {$children, ...props} = node;
	return createElement(
		HxOverlay,
		HxPageRuntime.buildReactProps(props) as never,
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
