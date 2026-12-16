import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	FLEX_ALIGN_CONTENTS,
	FLEX_ALIGN_ITEMS,
	FLEX_JUSTIFY_CONTENTS,
	GAPS,
	GRID_ALIGN_CONTENTS,
	GRID_ALIGN_ITEMS,
	GRID_COLUMNS,
	GRID_JUSTIFY_CONTENTS,
	GRID_JUSTIFY_ITEMS,
	validateBooleanProps,
	validateCommonProps,
	validateContentProp,
	validateDomGroups,
	validateEnumProp,
	validateModelBinding,
	validateReactiveProps
} from '../utils';
import type {PanelNode} from './types';

export const validatePanel: PageContentNodeValidator<PanelNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {modelRequired: false});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateContentProp(node, 'title', path, errors, childContext);
	validateBooleanProps(node, ['collapsible', 'defaultCollapsed', 'restoreScroll'], path, errors);
	validateEnumProp(node, 'headerJustifyContent', FLEX_JUSTIFY_CONTENTS, path, errors);
	validateEnumProp(node, 'headerAlignItems', FLEX_ALIGN_ITEMS, path, errors);
	validateEnumProp(node, 'headerAlignContent', FLEX_ALIGN_CONTENTS, path, errors);
	validateEnumProp(node, 'headerGapX', GAPS, path, errors);
	validateEnumProp(node, 'headerGapY', GAPS, path, errors);
	validateEnumProp(node, 'headerPaddingX', GAPS, path, errors);
	validateEnumProp(node, 'headerPaddingT', GAPS, path, errors);
	validateEnumProp(node, 'headerPaddingB', GAPS, path, errors);
	validateEnumProp(node, 'bodyColumns', GRID_COLUMNS, path, errors);
	validateEnumProp(node, 'bodyJustifyItems', GRID_JUSTIFY_ITEMS, path, errors);
	validateEnumProp(node, 'bodyJustifyContent', GRID_JUSTIFY_CONTENTS, path, errors);
	validateEnumProp(node, 'bodyAlignItems', GRID_ALIGN_ITEMS, path, errors);
	validateEnumProp(node, 'bodyAlignContent', GRID_ALIGN_CONTENTS, path, errors);
	validateEnumProp(node, 'bodyGapX', GAPS, path, errors);
	validateEnumProp(node, 'bodyGapY', GAPS, path, errors);
	validateEnumProp(node, 'bodyPaddingX', GAPS, path, errors);
	validateEnumProp(node, 'bodyPaddingT', GAPS, path, errors);
	validateEnumProp(node, 'bodyPaddingB', GAPS, path, errors);
	HxPageRuntime.validateDomGroup(node.$header, '$header', path, errors);
	HxPageRuntime.validateDomGroup(node.$body, '$body', path, errors);
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, childContext);
};
