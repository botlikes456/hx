import {HxActions} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ActionsNode} from './types';

export const renderActions: PageContentNodeRenderer<ActionsNode> = (node): ReactElement => {
	const {leading, tailing, ...props} = node;
	return createElement(HxActions, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(props),
		leading: HxPageRuntime.renderContent(leading as never),
		tailing: HxPageRuntime.renderContent(tailing as never)
	} as never);
};
