import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderPanel} from './render';
import type {PanelFactory, PanelNode, PanelOptions} from './types';
import {validatePanel} from './validate';

const createPanel = (
	first?: PanelOptions | readonly PageContentOrReactNode[],
	$children?: readonly PageContentOrReactNode[]
): PanelNode => {
	if (HxPageRuntime.isChildrenNodes(first)) {
		return HxPageRuntime.buildContentNode<PanelNode>('$hx-panel', {}, (void 0), first);
	}
	return HxPageRuntime.buildContentNode<PanelNode>('$hx-panel', first ?? {}, (void 0), $children ?? []);
};

/** Create a panel; options and/or children may be omitted. */
export const panel: PanelFactory = createPanel as PanelFactory;

HxPageRuntime.register('$hx-panel', renderPanel, validatePanel);
