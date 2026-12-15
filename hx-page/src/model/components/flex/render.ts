import {createElement, type ReactElement} from 'react';
import {HxFlex} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {renderTooltip} from '../tooltip';
import type {FlexNode} from './types';

export const renderFlex: PageContentNodeRenderer<FlexNode> = (node): ReactElement => {
	const {$nodeType, direction, children, attrs, style, events, tooltip, ...props} = node;
	void $nodeType;
	return createElement(
		HxFlex,
		{
			...(direction == null ? {} : {direction}),
			...props,
			...attrs,
			...events,
			...(style ? {style} : {}),
			...(tooltip == null ? {} : {tooltip: renderTooltip(tooltip)})
		},
		...HxPageRuntime.renderChildren(children ?? [])
	);
};
