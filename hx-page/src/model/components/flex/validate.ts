import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {validateCommonProps, validateDomGroups, validateReactiveProps, validateSpacingOptions} from '../utils';
import type {FlexNode} from './types';

const DIRECTIONS = new Set(['dir-x', 'dir-y']);
const JUSTIFY_CONTENTS = new Set(['normal', 'start', 'end', 'center', 'space-between', 'space-around', 'space-evenly']);
const ALIGN_ITEMS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'baseline']);
const ALIGN_CONTENTS = new Set(['normal', 'start', 'end', 'center', 'stretch', 'space-between', 'space-around']);

export const validateFlex: PageContentNodeValidator<FlexNode> = (node, path, errors, context): void => {
	if (!HxPageRuntime.isAbsent(node.direction) && !DIRECTIONS.has(node.direction)) {
		errors.error(path, 'Property[direction] must be "dir-x" or "dir-y".');
	}
	validateSpacingOptions(node, path, errors);
	if (!HxPageRuntime.isAbsent(node.alignItems) && !ALIGN_ITEMS.has(node.alignItems)) {
		errors.error(path, `Property[alignItems] must be one of ${[...ALIGN_ITEMS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.justifyContent) && !JUSTIFY_CONTENTS.has(node.justifyContent)) {
		errors.error(path, `Property[justifyContent] must be one of ${[...JUSTIFY_CONTENTS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.alignContent) && !ALIGN_CONTENTS.has(node.alignContent)) {
		errors.error(path, `Property[alignContent] must be one of ${[...ALIGN_CONTENTS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(node.wrap) && typeof node.wrap !== 'boolean') {
		errors.error(path, 'Property[wrap] must be a boolean.');
	}
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	const childContext = {hasModel: context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model)};
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, childContext);
};
