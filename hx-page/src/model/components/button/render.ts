import {createElement, type ReactElement} from 'react';
import {HxButton} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ButtonNode} from './types';

export const renderButton: PageContentNodeRenderer<ButtonNode> = (node): ReactElement => {
	const {text, ...props} = node;
	return createElement(HxButton, {
		...HxPageRuntime.buildReactProps(props),
		text: HxPageRuntime.renderNode(text)
	});
};
