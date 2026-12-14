import {createElement, type ReactElement} from 'react';
import {HxButton} from '@hxbl/components';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ButtonNode} from './types';

export const renderButton: PageContentNodeRenderer<ButtonNode> = (node): ReactElement => {
	const {type, text, ...props} = node;
	void type;
	const content = typeof text === 'string' ? text : HxPageRuntime.renderNode(text);
	return createElement(HxButton, {...props, text: content});
};
