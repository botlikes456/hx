import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateContentProp,
	validateEnumOrContentValue,
	validateEnumProp,
	validateFunctionProps
} from '../utils';
import {
	validateOverlayDisplayProps,
	validateOverlayDom,
	validateOverlayIdentity
} from '../overlay';
import type {AlertNode} from './types';

const ALERT_VARIANTS = new Set(['info', 'success', 'warn', 'error', 'question']);
const ALERT_KINDS = new Set(['info', 'success', 'question', 'warn', 'error']);

export const validateAlert: PageContentNodeValidator<AlertNode> = (node, path, errors): void => {
	validateOverlayIdentity(node, path, errors);
	validateOverlayDisplayProps(node, path, errors);
	validateOverlayDom(node, path, errors);
	validateEnumProp(node, 'variant', ALERT_VARIANTS, path, errors);
	const record = node as unknown as Record<string, unknown>;
	if (node.variant == null) {
		if (HxPageRuntime.isAbsent(node.kind)) {
			errors.error(path, 'Property[kind] is required.');
		} else {
			validateEnumOrContentValue(node.kind, 'kind', ALERT_KINDS, path, errors, {hasModel: true});
		}
		validateContentProp(node, 'leadingFooter', path, errors, {hasModel: true});
		validateContentProp(node, 'tailingFooter', path, errors, {hasModel: true});
	} else {
		(['kind', 'leadingFooter', 'tailingFooter'] as const).forEach((name) => {
			if (!HxPageRuntime.isAbsent(record[name])) {
				errors.error(path, `Property[${name}] is not allowed for preset alert variants.`);
			}
		});
	}
	if (HxPageRuntime.isAbsent(node.message)) {
		errors.error(path, 'Property[message] must be a non-empty string, a page node or a React element.');
	} else {
		HxPageRuntime.validateContentValue(node.message, 'message', path, errors, {hasModel: true});
	}
	validateFunctionProps(node, ['confirm', 'yes', 'no'], path, errors);
	if (node.variant === 'question' && typeof node.yes !== 'function') {
		errors.error(path, 'Property[yes] must be a function.');
	}
};
