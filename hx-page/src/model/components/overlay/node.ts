import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {withNamedOverlayFactory} from '../utils';
import {renderOverlay} from './render';
import type {OverlayFactory, OverlayNode, OverlayOptions} from './types';
import {validateOverlay} from './validate';

const createOverlay = (options: OverlayOptions, $children?: readonly PageContentOrReactNode[]): OverlayNode => {
	return HxPageRuntime.buildContentNode<OverlayNode>('$hx-overlay', options, (void 0), $children ?? []);
};

/** Create a base overlay template node; `overlay.<handle>(options, children?)` fixes the handle id to the property name. */
export const overlay: OverlayFactory = withNamedOverlayFactory(
	createOverlay,
	(handle, options, $children) => createOverlay({...(options ?? {}) as OverlayOptions, id: handle}, $children)
);

HxPageRuntime.register('$hx-overlay', renderOverlay, validateOverlay);
