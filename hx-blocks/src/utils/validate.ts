import {HxPageRuntime, type PageContentNodeValidationContext, type PageContentNodeValidationErrors} from '@hxbl/page';

const isAbsent = (value: unknown): boolean => value == null;

export const validateContentProp = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (isAbsent(value)) {
		return;
	}
	HxPageRuntime.validateContentValue(value, property, path, errors, context);
};

export const validateFunctionProp = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (value != null && typeof value !== 'function') {
		errors.error(path, `Property[${property}] must be a function.`);
	}
};

export const validateBooleanProp = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (value != null && typeof value !== 'boolean') {
		errors.error(path, `Property[${property}] must be a boolean.`);
	}
};

export const validateNumberProp = (
	value: unknown,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (value != null && (typeof value !== 'number' || Number.isNaN(value))) {
		errors.error(path, `Property[${property}] must be a number.`);
	}
};

export const validateDomProps = (
	node: Record<string, unknown>,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (node.$attrs != null && typeof node.$attrs !== 'object') {
		errors.error(path, 'Property[$attrs] must be an object or an array of attribute names.');
	}
	if (node.$style != null && typeof node.$style !== 'object') {
		errors.error(path, 'Property[$style] must be an object.');
	}
	if (node.$events != null) {
		if (typeof node.$events !== 'object') {
			errors.error(path, 'Property[$events] must be an object.');
		} else {
			Object.entries(node.$events as Record<string, unknown>).forEach(([name, handler]) => {
				if (!/^on[A-Z]/.test(name) || typeof handler !== 'function') {
					errors.error(path, `Property[$events.${name}] must be an "onXxx" function.`);
				}
			});
		}
	}
};
