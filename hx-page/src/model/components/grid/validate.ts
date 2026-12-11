import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateSpacingOptions} from '../validate-utils';
import type {GridNode} from './types';

const GRID_COLUMNS = new Set([12, 15, 16]);

export const validateGrid: PageContentNodeValidator<GridNode> = (node, path, errors): void => {
	if (!HxPageRuntime.isAbsent(node.columns) && !GRID_COLUMNS.has(node.columns as number)) {
		errors.error(path, 'Property[columns] must be 12, 15, or 16.');
	}
	validateSpacingOptions(node, path, errors);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors);
};
