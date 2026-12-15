import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ComponentNode} from './types';

export const renderComponent: PageContentNodeRenderer<ComponentNode> = (node): ReactElement => {
	return createElement(node.component, {...node.props}, ...HxPageRuntime.renderChildren(node.$children ?? []));
};
