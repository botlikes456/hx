import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateEnumProp} from '../utils';
import {validateOverlayDisplayProps, validateOverlayDom, validateOverlayIdentity} from '../overlay';
import type {DrawerNode} from './types';

const DRAWER_POSITIONS = new Set(['top', 'right', 'bottom', 'left']);

export const validateDrawer: PageContentNodeValidator<DrawerNode> = (node, path, errors): void => {
	validateOverlayIdentity(node, path, errors);
	validateEnumProp(node, 'position', DRAWER_POSITIONS, path, errors);
	validateOverlayDisplayProps(node, path, errors);
	validateOverlayDom(node, path, errors);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, {hasModel: true});
};
