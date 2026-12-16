import type {ElementType} from 'react';
import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderRc} from './render';
import type {RcFactory, RcNode} from './types';
import {validateRc} from './validate';

/** Create an arbitrary standard React component node. */
export const rc: RcFactory = (
	component: ElementType,
	props?: Readonly<Record<string, unknown>>,
	$children?: readonly PageContentOrReactNode[]
): RcNode => {
	return HxPageRuntime.buildContentNode<RcNode>('rc', {props: props ?? {}}, {component}, $children);
};

HxPageRuntime.register('rc', renderRc, validateRc);
