import {createElement, type ReactElement} from 'react';
import {HxLabel} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {renderTooltip} from '../tooltip';
import type {LabelNode} from './types';

export const renderLabel: PageContentNodeRenderer<LabelNode> = (node): ReactElement => {
	const {$nodeType, text, attrs, style, events, tooltip, ...props} = node;
	void $nodeType;
	const content = text == null ? (void 0) : typeof text === 'string' ? text : HxPageRuntime.renderNode(text);
	return createElement(HxLabel, {
		...props,
		...attrs,
		...events,
		...(style ? {style} : {}),
		...(tooltip == null ? {} : {tooltip: renderTooltip(tooltip)}),
		...(content == null ? {} : {text: content})
	});
};
