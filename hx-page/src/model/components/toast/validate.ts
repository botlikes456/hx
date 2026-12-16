import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	validateContentProp,
	validateEnumOrContentValue,
	validateEnumProp,
	validateFunctionProps,
	validateNumberProps
} from '../utils';
import {validateOverlayDom, validateOverlayIdentity} from '../overlay';
import type {ToastNode} from './types';

const TOAST_VARIANTS = new Set(['info', 'success', 'question', 'warn', 'error']);
const TOAST_TYPES = new Set(['info', 'success', 'question', 'warn', 'error']);
const TOAST_POSITIONS = new Set(['top-left', 'top-right', 'bottom-left', 'bottom-right']);

export const validateToast: PageContentNodeValidator<ToastNode> = (node, path, errors): void => {
	validateOverlayIdentity(node, path, errors);
	validateEnumProp(node, 'variant', TOAST_VARIANTS, path, errors);
	validateEnumProp(node, 'position', TOAST_POSITIONS, path, errors);
	validateNumberProps(node, ['zIndex'], path, errors);
	if (HxPageRuntime.isAbsent(node.message)) {
		errors.error(path, 'Property[message] must be a non-empty string, a page node or a React element.');
	} else {
		HxPageRuntime.validateContentValue(node.message, 'message', path, errors, {hasModel: true});
	}
	const record = node as unknown as Record<string, unknown>;
	if (node.variant == null) {
		if (HxPageRuntime.isAbsent(node.type)) {
			errors.error(path, 'Property[type] must be a non-empty string, a page node or a React element.');
		} else {
			validateEnumOrContentValue(node.type, 'type', TOAST_TYPES, path, errors, {hasModel: true});
		}
		validateContentProp(node, 'leadingFooter', path, errors, {hasModel: true});
		validateContentProp(node, 'tailingFooter', path, errors, {hasModel: true});
	} else {
		(['type', 'leadingFooter', 'tailingFooter'] as const).forEach((name) => {
			if (!HxPageRuntime.isAbsent(record[name])) {
				errors.error(path, `Property[${name}] is not allowed for preset toast variants.`);
			}
		});
	}
	if (!HxPageRuntime.isAbsent(node.dismissDelay)
		&& typeof node.dismissDelay !== 'boolean'
		&& (typeof node.dismissDelay !== 'number' || !Number.isFinite(node.dismissDelay))) {
		errors.error(path, 'Property[dismissDelay] must be a boolean or a finite number.');
	}
	validateFunctionProps(node, ['onDismissed'], path, errors);
	validateOverlayDom(node, path, errors);
};
