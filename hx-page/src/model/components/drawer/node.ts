import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {withNamedOverlayFactory} from '../utils';
import {renderDrawer} from './render';
import type {DrawerFactory, DrawerNode, DrawerOptions} from './types';
import {validateDrawer} from './validate';

const createDrawer = (options: DrawerOptions, $children?: readonly PageContentOrReactNode[]): DrawerNode => {
	return HxPageRuntime.buildContentNode<DrawerNode>('$hx-drawer', options, (void 0), $children ?? []);
};

/** Create a drawer overlay template; `drawer.<handle>(options, children?)` fixes the handle id to the property name. */
export const drawer: DrawerFactory = withNamedOverlayFactory(
	createDrawer,
	(handle, options, $children) => createDrawer({...(options ?? {}), id: handle}, $children)
);

HxPageRuntime.register('$hx-drawer', renderDrawer, validateDrawer);
