import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {RcNode} from './types';

export const renderRc: PageContentNodeRenderer<RcNode> = (node): ReactElement => {
	return createElement(node.component, {...node.props}, ...HxPageRuntime.renderChildren(node.$children ?? []));
};
