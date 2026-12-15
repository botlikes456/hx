import {createElement, type ReactElement, type ReactNode} from 'react';
import {HxInput} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {renderTooltip} from '../tooltip';
import type {PageContentOrReactNode} from '../../../runtime';
import type {InputNode} from './types';

/** Page nodes render into elements; every other React node passes through. */
const renderContent = (value: PageContentOrReactNode): ReactNode => {
	return HxPageRuntime.isPageNode(value) ? HxPageRuntime.renderNode(value) : value;
};

export const renderInput: PageContentNodeRenderer<InputNode> = (node): ReactElement => {
	const {$nodeType, type, $box, placeholder, prefix, suffix, attrs, style, events, tooltip, ...props} = node;
	void $nodeType;
	return createElement(HxInput, {
		...props,
		...(placeholder == null ? {} : {placeholder: renderContent(placeholder)}),
		...(prefix == null ? {} : {prefix: prefix.map(renderContent)}),
		...(suffix == null ? {} : {suffix: suffix.map(renderContent)}),
		...($box == null ? {} : {$domInputBox: {
			...$box.attrs,
			...($box.style == null ? {} : {style: $box.style}),
			...($box.events ?? {})
		}}),
		...attrs,
		...events,
		...(type == null ? {} : {type}),
		...(style ? {style} : {}),
		...(tooltip == null ? {} : {tooltip: renderTooltip(tooltip)})
	});
};
