import {HxButton} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ButtonNode} from './types';

export const renderButton: PageContentNodeRenderer<ButtonNode> = (node): ReactElement => {
	const {text, ...props} = node;
	return createElement(HxButton, {
		...HxPageRuntime.buildReactProps(props),
		text: HxPageRuntime.renderContent(text)
	});
};
