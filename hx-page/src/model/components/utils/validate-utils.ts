import {HxPageRuntime, type PageContentNodeValidationErrors} from '../../../runtime';

export const GAPS = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl']);

export const validateSpacingOptions = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.gapX) && !GAPS.has(record.gapX as string)) {
		errors.error(path, `Property[gapX] must be one of ${[...GAPS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(record.gapY) && !GAPS.has(record.gapY as string)) {
		errors.error(path, `Property[gapY] must be one of ${[...GAPS].join(', ')}.`);
	}
};

const EVENT_NAME = /^on[A-Z]/;

/**
 * Validate the shared `$attrs`, `$style` and `$events` groups of a node.
 * They are kept apart from component props so each group can be checked the
 * same way on every component.
 */
export const validateDomGroups = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.$attrs) && !HxPageRuntime.isObject(record.$attrs)) {
		errors.error(path, 'Property[$attrs] must be an object.');
	}
	if (!HxPageRuntime.isAbsent(record.$style) && !HxPageRuntime.isObject(record.$style)) {
		errors.error(path, 'Property[$style] must be an object.');
	}
	const events = record.$events;
	if (HxPageRuntime.isAbsent(events)) {
		return;
	}
	if (!HxPageRuntime.isObject(events)) {
		errors.error(path, 'Property[$events] must be an object.');
		return;
	}
	Object.entries(events).forEach(([name, handler]) => {
		if (!EVENT_NAME.test(name) || typeof handler !== 'function') {
			errors.error(path, `Property[$events.${name}] must be an "onXxx" function.`);
		}
	});
};
