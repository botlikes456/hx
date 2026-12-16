import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	FLEX_ALIGN_CONTENTS,
	FLEX_ALIGN_ITEMS,
	FLEX_JUSTIFY_CONTENTS,
	validateCommonProps,
	validateDomGroups,
	validateEnumOrContentValue,
	validateEnumProp,
	validateReactiveProps,
	validateSpacingOptions
} from '../utils';
import type {CalloutNode} from './types';

const CALLOUT_KINDS = new Set(['info', 'success', 'question', 'warn', 'error']);

export const validateCallout: PageContentNodeValidator<CalloutNode> = (node, path, errors, context): void => {
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	// kind is required and accepts a preset string, a page node or any React node
	validateEnumOrContentValue(node.kind, 'kind', CALLOUT_KINDS, path, errors, childContext);
	HxPageRuntime.validateContentValue(node.message, 'message', path, errors, childContext);
	validateEnumProp(node, 'justifyContent', FLEX_JUSTIFY_CONTENTS, path, errors);
	validateEnumProp(node, 'alignItems', FLEX_ALIGN_ITEMS, path, errors);
	validateEnumProp(node, 'alignContent', FLEX_ALIGN_CONTENTS, path, errors);
	validateSpacingOptions(node, path, errors);
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
