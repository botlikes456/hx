import {HxLabel} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {LabelNode} from './types';

export const renderLabel: PageContentNodeRenderer<LabelNode> = (node): ReactElement => {
	const {text, ...props} = node;
	const content = text == null ? (void 0) : HxPageRuntime.renderNode(text);
	return createElement(HxLabel, {
		...HxPageRuntime.buildReactProps(props),
		...(content == null ? {} : {text: content})
	});
};
