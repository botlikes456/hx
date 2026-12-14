import {createElement, type ReactElement} from 'react';
import {HxButton} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {renderTooltip} from '../tooltip';
import type {ButtonNode} from './types';

export const renderButton: PageContentNodeRenderer<ButtonNode> = (node): ReactElement => {
	const {type, text, attrs, style, events, tooltip, ...props} = node;
	void type;
	const content = typeof text === 'string' ? text : HxPageRuntime.renderNode(text);
	return createElement(HxButton, {
		...props,
		...attrs,
		...events,
		...(style ? {style} : {}),
		...(tooltip == null ? {} : {tooltip: renderTooltip(tooltip)}),
		text: content
	});
};
