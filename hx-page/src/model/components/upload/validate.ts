import {HxPageRuntime, type PageContentNodeValidator} from '../../../runtime';
import {
	COLORS,
	validateCommonProps,
	validateDomGroups,
	validateEnumProp,
	validateFunctionProps,
	validateModelBinding,
	validateNumberProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import {validateOptionContentProps} from '../utils';
import type {UploadNode} from './types';

const UPLOAD_VARIANTS = new Set(['solid', 'outline', 'ghost', 'link', 'dnd', 'gallery']);
const CAPTURE_VALUES = new Set(['environment', 'user']);

export const validateUpload: PageContentNodeValidator<UploadNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	if (!HxPageRuntime.isAbsent((node as unknown as Record<string, unknown>).$checkBox)) {
		errors.error(path, 'Property[$checkBox] is not supported by upload nodes.');
	}
	validateEnumProp(node, 'color', COLORS, path, errors);
	validateEnumProp(node, 'variant', UPLOAD_VARIANTS, path, errors);
	validateNumberProps(node, ['maxFileCount', 'maxFileSize'], path, errors);
	if (!HxPageRuntime.isAbsent(node.accept)) {
		const accept = node.accept as unknown;
		if (typeof accept !== 'string' && !(Array.isArray(accept) && accept.every((entry) => typeof entry === 'string'))) {
			errors.error(path, 'Property[accept] must be a string or an array of strings.');
		}
	}
	if (!HxPageRuntime.isAbsent(node.capture)
		&& typeof node.capture !== 'boolean'
		&& !(typeof node.capture === 'string' && CAPTURE_VALUES.has(node.capture))) {
		errors.error(path, 'Property[capture] must be a boolean, "environment" or "user".');
	}
	if (typeof node.upload !== 'function') {
		errors.error(path, 'Property[upload] must be a function.');
	}
	if (typeof node.download !== 'function') {
		errors.error(path, 'Property[download] must be a function.');
	}
	validateFunctionProps(node, ['read', 'write', 'preview', 'thumbnail'], path, errors);
	validateOptionContentProps(node, ['buttonUploadKey', 'galleryUploadKey', 'dndUploadKey', 'dndDescKey'], path, errors, childContext);
	validateReactiveProps(node, path, errors, ['$visible', '$disabled']);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors, {hasBox: false});
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
};
