import {HxPageRuntime, type PageContentNodeValidationErrors, type PageContentNodeValidator} from '../../../runtime';
import {
	SIZES,
	validateBooleanProps,
	validateDomGroups,
	validateEnumProp,
	validateNumberProps
} from '../utils';
import type {OverlayNode} from './types';

export const OVERLAY_ROLES = new Set([
	'alert', 'dialog', 'drawer-top', 'drawer-left', 'drawer-right', 'drawer-bottom',
	'toast-tl', 'toast-tr', 'toast-br', 'toast-bl'
]);

export const validateOverlayIdentity = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (HxPageRuntime.isAbsent(record.id)) {
		errors.error(path, 'Property[id] is required.');
	} else if (typeof record.id !== 'string' || record.id.trim().length === 0) {
		errors.error(path, 'Property[id] must be a non-empty string.');
	}
	if (!HxPageRuntime.isAbsent(record.$model) && !HxPageRuntime.isObject(record.$model)) {
		errors.error(path, 'Property[$model] must be an object.');
	}
};

export const validateOverlayDisplayProps = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	validateEnumProp(node, 'width', SIZES, path, errors);
	validateEnumProp(node, 'maxHeight', SIZES, path, errors);
	validateNumberProps(node, ['zIndex'], path, errors);
	validateBooleanProps(node, ['autoGrabFocus', 'hideOnClickBackdrop', 'hideOnEscape', 'tabTrap'], path, errors);
};

export const validateOverlayDom = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip((node as {readonly $tooltip?: unknown}).$tooltip, path, errors, {hasModel: true});
};

export const validateOverlay: PageContentNodeValidator<OverlayNode> = (node, path, errors): void => {
	validateOverlayIdentity(node, path, errors);
	if (HxPageRuntime.isAbsent(node.role)) {
		errors.error(path, 'Property[role] is required.');
	} else {
		validateEnumProp(node, 'role', OVERLAY_ROLES, path, errors);
	}
	validateOverlayDisplayProps(node, path, errors);
	validateOverlayDom(node, path, errors);
	HxPageRuntime.validateChildrenOfContainer(node, path, errors, {hasModel: true});
};
