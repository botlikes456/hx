import {HxDialog} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {DialogNode} from './types';

export const renderDialog: PageContentNodeRenderer<DialogNode> = (node): ReactElement => {
	const {$children, ...props} = node;
	return createElement(
		HxDialog,
		HxPageRuntime.buildReactProps(props) as never,
		...HxPageRuntime.renderChildren($children ?? [])
	);
};
