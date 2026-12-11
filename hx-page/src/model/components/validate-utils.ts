import {HxPageRuntime, type PageContentNodeValidationErrors} from '../../runtime';

export const GAPS = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl']);
export const ALIGNS = new Set(['start', 'center', 'end', 'stretch']);

export const validateSpacingOptions = (node: object, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = node as Record<string, unknown>;
	if (!HxPageRuntime.isAbsent(record.gapX) && !GAPS.has(record.gapX as string)) {
		errors.error(path, `Property[gapX] must be one of ${[...GAPS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(record.gapY) && !GAPS.has(record.gapY as string)) {
		errors.error(path, `Property[gapY] must be one of ${[...GAPS].join(', ')}.`);
	}
	if (!HxPageRuntime.isAbsent(record.align) && !ALIGNS.has(record.align as string)) {
		errors.error(path, `Property[align] must be one of ${[...ALIGNS].join(', ')}.`);
	}
};
