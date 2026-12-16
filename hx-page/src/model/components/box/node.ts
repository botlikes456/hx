import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderBox} from './render';
import type {BoxFactory, BoxNode, BoxOptions} from './types';
import {validateBox} from './validate';

const createBox: BoxFactory = (
	first?: BoxOptions | readonly PageContentOrReactNode[],
	$children?: readonly PageContentOrReactNode[]
): BoxNode => {
	if (HxPageRuntime.isChildrenNodes(first)) {
		return HxPageRuntime.buildContentNode<BoxNode>('$hx-box', {}, (void 0), first);
	}
	return HxPageRuntime.buildContentNode<BoxNode>('$hx-box', first ?? {}, (void 0), $children ?? []);
};

/** Create a box container; the options object and/or children may be omitted. */
export const box: BoxFactory = createBox as BoxFactory;

HxPageRuntime.register('$hx-box', renderBox, validateBox);
