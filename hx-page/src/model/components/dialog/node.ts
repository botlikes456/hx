import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {withNamedOverlayFactory} from '../utils';
import {renderDialog} from './render';
import type {DialogFactory, DialogNode, DialogOptions} from './types';
import {validateDialog} from './validate';

const createDialog = (options: DialogOptions, $children?: readonly PageContentOrReactNode[]): DialogNode => {
	return HxPageRuntime.buildContentNode<DialogNode>('$hx-dialog', options, (void 0), $children ?? []);
};

/** Create a dialog overlay template; `dialog.<handle>(options, children?)` fixes the handle id to the property name. */
export const dialog: DialogFactory = withNamedOverlayFactory(
	createDialog,
	(handle, options, $children) => createDialog({...(options ?? {}), id: handle}, $children)
);

HxPageRuntime.register('$hx-dialog', renderDialog, validateDialog);
