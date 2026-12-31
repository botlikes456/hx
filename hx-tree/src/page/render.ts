import {HxPageRuntime} from '@hxbl/page';
import {createElement, type ReactElement, type ReactNode} from 'react';
import {HxTree, type HxTreeNode} from '../components/tree';
import type {TreeNode} from './types';

export const renderTree = <D extends HxTreeNode = HxTreeNode>(node: TreeNode<D>): ReactElement => {
	const {noDataKey, render, ...rest} = node;
	const renderContent = (data: HxTreeNode): ReactNode => {
		return HxPageRuntime.renderContent(render(data as D));
	};
	return createElement(HxTree, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(rest),
		...(noDataKey == null ? {} : {noDataKey: HxPageRuntime.renderContent(noDataKey)}),
		render: renderContent
	} as never);
};
