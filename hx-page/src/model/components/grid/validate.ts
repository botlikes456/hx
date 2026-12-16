import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateCommonProps, validateDomGroups, validateReactiveProps, validateSpacingOptions} from '../utils';
import type {GridNode} from './types';

const GRID_COLUMNS = new Set([12, 15, 16]);
const JUSTIFY_ITEMS = new Set(['normal', 'start', 'end', 'center', 'stretch']);
const JUSTIFY_CONTENTS = new Set([
	'normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly'
]);
const ALIGN_ITEMS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'baseline']);
const ALIGN_CONTENTS = new Set([
	'normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly'
]);

export const validateGrid: PageContentNodeValidator<GridNode> = (node, path, errors, context): void => {
	if (!HxPageRuntime.isAbsent(node.columns) && !GRID_COLUMNS.has(node.columns as number)) {
		errors.error(path, 'Property[columns] must be 12, 15, or 16.');
	}
	validateSpacingOptions(node, path, errors);
	if (!HxPageRuntime.isAbsent(node.justifyItems) && !JUSTIFY_ITEMS.has(node.justifyItems)) {
		errors.error(path, `Property[justifyItems] must be one of ${[...JUSTIFY_ITEMS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.justifyContent) && !JUSTIFY_CONTENTS.has(node.justifyContent)) {
		errors.error(path, `Property[justifyContent] must be one of ${[...JUSTIFY_CONTENTS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.alignItems) && !ALIGN_ITEMS.has(node.alignItems)) {
		errors.error(path, `Property[alignItems] must be one of ${[...ALIGN_ITEMS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.alignContent) && !ALIGN_CONTENTS.has(node.alignContent)) {
		errors.error(path, `Property[alignContent] must be one of ${[...ALIGN_CONTENTS].join(', ')}.`);
	}
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	const childContext = {hasModel: context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model)};
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, childContext);
};
