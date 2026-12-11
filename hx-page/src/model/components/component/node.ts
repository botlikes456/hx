import type {ElementType} from 'react';
import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderComponent} from './render.ts';
import type {ComponentNode} from './types';
import {validateComponent} from './validate.ts';

/** Create an arbitrary component node. */
export const component = (
	component: ElementType,
	props?: Readonly<Record<string, unknown>>,
	children?: readonly PageContentNode[]
): ComponentNode => {
	return {
		type: 'component',
		component,
		...(props ? {props} : {}),
		...(children ? {children} : {})
	};
};

HxPageRuntime.register('component', renderComponent, validateComponent);
