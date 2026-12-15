import type {ElementType} from 'react';
import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderComponent} from './render';
import type {ComponentNode} from './types';
import {validateComponent} from './validate';

/** Create an arbitrary component node. */
export const component = (
	component: ElementType,
	props?: Readonly<Record<string, unknown>>,
	$children?: readonly PageContentOrReactNode[]
): ComponentNode => {
	return HxPageRuntime.buildContentNode<ComponentNode>('component', {props: props ?? {}}, {component}, $children);
};

HxPageRuntime.register('component', renderComponent, validateComponent);
