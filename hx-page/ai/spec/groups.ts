// Shared common-field name groups so every node declares the exact shared Hx
// prop set its component accepts.

export const SIZE_FIELDS = ['minWidth', 'width', 'maxWidth', 'minHeight', 'height', 'maxHeight'] as const;
export const PADDING_FIELDS = ['paddingX', 'paddingY', 'paddingT', 'paddingB'] as const;
export const MARGIN_FIELDS = ['marginX', 'marginY', 'marginT', 'marginR', 'marginB', 'marginL'] as const;
export const BORDER_FIELDS = ['border', 'borderRadius'] as const;
export const CELL_FIELDS = ['flexGrow', 'flexAlignSelf', 'gridRow', 'gridRowSpan', 'gridColumn', 'gridColumnSpan', 'gridJustifySelf', 'gridAlignSelf'] as const;

export const STD_COMMON: readonly string[] = [
	'$visible', '$change', ...SIZE_FIELDS, ...PADDING_FIELDS, ...MARGIN_FIELDS, ...BORDER_FIELDS, ...CELL_FIELDS, '$model', '$field'
];

export const EDIT_COMMON: readonly string[] = [
	'$visible', '$change', '$disabled', ...SIZE_FIELDS, ...PADDING_FIELDS, ...MARGIN_FIELDS, ...BORDER_FIELDS, ...CELL_FIELDS, '$model', '$field'
];

export const EDIT_SINGLE_FIELD_READONLY_COMMON: readonly string[] = [
	'$visible', '$change', '$disabled', '$readonly', ...SIZE_FIELDS, ...PADDING_FIELDS, ...MARGIN_FIELDS, ...BORDER_FIELDS, ...CELL_FIELDS,
	'$model', '$field'
];

export const EDIT_SINGLE_FIELD_COMMON: readonly string[] = [
	'$visible', '$change', '$disabled', ...SIZE_FIELDS, ...PADDING_FIELDS, ...MARGIN_FIELDS, ...BORDER_FIELDS, ...CELL_FIELDS, '$model', '$field'
];

export const LABEL_COMMON: readonly string[] = [
	'$visible', '$change', '$disabled',
	'height', 'width', 'minWidth', 'maxWidth', 'minHeight', 'maxHeight',
	'paddingY', 'paddingT', 'paddingB',
	...MARGIN_FIELDS, 'border', ...CELL_FIELDS, '$model', '$field'
];

export const BADGE_COMMON: readonly string[] = [
	'$visible', '$change', '$disabled',
	'height', 'width', 'minWidth', 'maxWidth', 'minHeight', 'maxHeight',
	'paddingY', 'paddingT', 'paddingB',
	...MARGIN_FIELDS, 'border', ...CELL_FIELDS, '$model', '$field'
];

export const SEPARATOR_COMMON: readonly string[] = [
	'$visible', '$change', ...SIZE_FIELDS, ...PADDING_FIELDS, ...MARGIN_FIELDS, ...BORDER_FIELDS, ...CELL_FIELDS, '$model'
];

export const ACTIONS_COMMON: readonly string[] = [
	'$visible', '$change', '$disabled', ...SIZE_FIELDS, ...PADDING_FIELDS, ...MARGIN_FIELDS, ...BORDER_FIELDS, ...CELL_FIELDS, '$model'
];
