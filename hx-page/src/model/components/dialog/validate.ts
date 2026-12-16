import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateOverlayDisplayProps, validateOverlayDom, validateOverlayIdentity} from '../overlay';
import type {DialogNode} from './types';

export const validateDialog: PageContentNodeValidator<DialogNode> = (node, path, errors): void => {
	validateOverlayIdentity(node, path, errors);
	validateOverlayDisplayProps(node, path, errors);
	validateOverlayDom(node, path, errors);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, {hasModel: true});
};
