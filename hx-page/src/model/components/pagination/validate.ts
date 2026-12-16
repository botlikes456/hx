import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	FLEX_ALIGN_CONTENTS,
	validateBooleanProps,
	validateCommonProps,
	validateContentProp,
	validateDomGroups,
	validateEnumProp,
	validateFunctionProps,
	validateModelBinding,
	validateReactiveProps,
	validateSpacingOptions
} from '../utils';
import type {PaginationNode} from './types';

const LOADING_POSITIONS = new Set(['none', 'start', 'end']);
const KEY_NAMES = ['ofTotalPagesKey', 'perPageKey', 'totalItemsKey1', 'totalItemsKey2', 'totalCommaKey'] as const;

export const validatePagination: PageContentNodeValidator<PaginationNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: false});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	if (!HxPageRuntime.isAbsent(node.allowedPageSizes)) {
		if (!Array.isArray(node.allowedPageSizes) || node.allowedPageSizes.length === 0
			|| node.allowedPageSizes.some((size) => typeof size !== 'number' || !Number.isFinite(size) || size <= 0)) {
			errors.error(path, 'Property[allowedPageSizes] must be a non-empty array of positive numbers.');
		}
	}
	validateBooleanProps(node, ['showPageSize'], path, errors);
	validateEnumProp(node, 'loading', LOADING_POSITIONS, path, errors);
	validateEnumProp(node, 'alignContent', FLEX_ALIGN_CONTENTS, path, errors);
	validateSpacingOptions(node, path, errors);
	validateFunctionProps(node, ['read', 'write', 'onPageNumberChange', 'onPageSizeChange', 'onPageChanged'], path, errors);
	KEY_NAMES.forEach((name) => validateContentProp(node, name, path, errors, childContext));
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
