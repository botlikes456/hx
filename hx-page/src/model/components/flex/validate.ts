import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateSpacingOptions} from '../validate-utils';
import type {FlexNode} from './types';

const DIRECTIONS = new Set(['dir-x', 'dir-y']);

export const validateFlex: PageContentNodeValidator<FlexNode> = (node, path, errors): void => {
	if (!DIRECTIONS.has(node.direction)) {
		errors.error(path, 'Property[direction] must be "dir-x" or "dir-y".');
	}
	validateSpacingOptions(node, path, errors);
	if (!HxPageRuntime.isAbsent(node.wrap) && typeof node.wrap !== 'boolean') {
		errors.error(path, 'Property[wrap] must be a boolean.');
	}
	HxPageRuntime.validateChildrenOfContainer(node, path, errors);
};
