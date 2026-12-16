import {HxPageRuntime, type PageContentNodeValidationContext, type PageContentNodeValidationErrors, type PageContentNodeValidator} from '../../../runtime';
import {
	GAPS,
	validateBooleanProps,
	validateCommonProps,
	validateContentProp,
	validateDomGroups,
	validateEnumProp,
	validateFunctionProps,
	validateModelBinding,
	validateNumberProps,
	validateReactiveProps,
	validateWithCheckProps,
	validateWithLabelProps
} from '../utils';
import {validateOptionsSource} from '../utils';
import {TABLE_KEY_FIELDS, TABLE_CELL_PADDING_FIELDS, type TableNode} from './types';

const FOOTER_LAYOUTS = new Set(['page-start', 'page-end']);
const FUZZY_MODES = new Set(['none', 'change', 'enter', 'enter+blur']);
const FILTER_TYPES = new Set(['words', 'select', 'm-select', 'range']);
const SORT_METHODS = new Set(['asc', 'desc']);
const FILTER_METHODS = new Set(['match', 'not-match', 'between', 'not-between']);
const PAGINATION_LOADING = new Set(['none', 'start', 'end']);
const CELL_PLACEMENT_NAMES = ['row', 'col', 'rows', 'cols'] as const;

const validateDimension = (value: unknown, property: string, path: string, errors: PageContentNodeValidationErrors): void => {
	if (value === (void 0)) {
		return;
	}
	if (typeof value !== 'string' && (typeof value !== 'number' || Number.isNaN(value))) {
		errors.error(path, `Property[${property}] must be a string or a number.`);
	}
};

const validateCellPlacement = (cell: object, property: string, path: string, errors: PageContentNodeValidationErrors): void => {
	const record = cell as Record<string, unknown>;
	CELL_PLACEMENT_NAMES.forEach((name) => {
		const value = record[name];
		if (!HxPageRuntime.isAbsent(value) && (typeof value !== 'number' || Number.isNaN(value))) {
			errors.error(path, `Property[${property}.${name}] must be a number.`);
		}
	});
	if (!HxPageRuntime.isAbsent(record.indent) && !GAPS.has(record.indent as string)) {
		errors.error(path, `Property[${property}.indent] must be one of ${[...GAPS].join(', ')}.`);
	}
};

const validateCellContent = (
	cell: object,
	property: string,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const content = (cell as {content?: unknown}).content;
	if (!HxPageRuntime.isAbsent(content)) {
		if (Array.isArray(content)) {
			content.forEach((entry, index) => {
				HxPageRuntime.validateContentValue(entry, `${property}.content[${index}]`, path, errors, context);
			});
		} else {
			HxPageRuntime.validateContentValue(content, `${property}.content`, path, errors, context);
		}
	}
};

const validateHeaders = (
	node: TableNode,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (!Array.isArray(node.headers) || node.headers.length === 0) {
		errors.error(path, 'Property[headers] must be a non-empty array of header cells.');
		return;
	}
	node.headers.forEach((header, index) => {
		if (!HxPageRuntime.isObject(header)) {
			errors.error(path, `Property[headers[${index}]] must be an object.`);
			return;
		}
		const property = `headers[${index}]`;
		validateCellPlacement(header, property, path, errors);
		validateDimension(header.minWidth, `${property}.minWidth`, path, errors);
		validateDimension(header.width, `${property}.width`, path, errors);
		validateDimension(header.maxWidth, `${property}.maxWidth`, path, errors);
		if (!HxPageRuntime.isAbsent(header.title)) {
			if (HxPageRuntime.isContentNode(header.title)) {
				// HxTable renders header titles without the table model, so they cannot inherit it
				HxPageRuntime.validateNode(header.title, `${path} > ${property}.title`, errors);
			} else {
				HxPageRuntime.validateContentValue(header.title, `${property}.title`, path, errors);
			}
		}
	});
};

const validateColumns = (
	node: TableNode,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	const {columns} = node;
	if (typeof columns === 'function') {
		return;
	}
	if (!Array.isArray(columns) || columns.length === 0) {
		errors.error(path, 'Property[columns] must be a non-empty array of cells or a function.');
		return;
	}
	columns.forEach((entry, index) => {
		const property = `columns[${index}]`;
		if (Array.isArray(entry)) {
			if (entry.length === 0) {
				errors.error(path, `Property[${property}] must not be an empty group.`);
				return;
			}
			entry.forEach((cell, cellIndex) => {
				if (!HxPageRuntime.isObject(cell)) {
					errors.error(path, `Property[${property}[${cellIndex}]] must be an object.`);
					return;
				}
				validateCellPlacement(cell, `${property}[${cellIndex}]`, path, errors);
				validateCellContent(cell, `${property}[${cellIndex}]`, path, errors, context);
			});
			return;
		}
		if (!HxPageRuntime.isObject(entry)) {
			errors.error(path, `Property[${property}] must be an object or an array of cells.`);
			return;
		}
		validateCellPlacement(entry, property, path, errors);
		validateCellContent(entry, property, path, errors, context);
	});
};

const validatePagination = (
	pagination: unknown,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (HxPageRuntime.isAbsent(pagination)) {
		return;
	}
	if (!HxPageRuntime.isObject(pagination)) {
		errors.error(path, 'Property[pagination] must be an object.');
		return;
	}
	if (!HxPageRuntime.isAbsent(pagination.$model) && !HxPageRuntime.isObject(pagination.$model)) {
		errors.error(path, 'Property[pagination.$model] must be an object.');
	}
	if (!HxPageRuntime.isAbsent(pagination.$field) && typeof pagination.$field !== 'string') {
		errors.error(path, 'Property[pagination.$field] must be a string.');
	}
	if (!HxPageRuntime.isAbsent(pagination.allowedPageSizes)) {
		if (!Array.isArray(pagination.allowedPageSizes) || pagination.allowedPageSizes.length === 0
			|| pagination.allowedPageSizes.some((size) => typeof size !== 'number' || !Number.isFinite(size) || size <= 0)) {
			errors.error(path, 'Property[pagination.allowedPageSizes] must be a non-empty array of positive numbers.');
		}
	}
	if (!HxPageRuntime.isAbsent(pagination.showPageSize) && typeof pagination.showPageSize !== 'boolean') {
		errors.error(path, 'Property[pagination.showPageSize] must be a boolean.');
	}
	if (!HxPageRuntime.isAbsent(pagination.keepPageNumberWhenSizeChange) && typeof pagination.keepPageNumberWhenSizeChange !== 'boolean') {
		errors.error(path, 'Property[pagination.keepPageNumberWhenSizeChange] must be a boolean.');
	}
	if (!HxPageRuntime.isAbsent(pagination.loading) && !(typeof pagination.loading === 'string' && PAGINATION_LOADING.has(pagination.loading))) {
		errors.error(path, 'Property[pagination.loading] must be one of none, start, end.');
	}
	['read', 'write'].forEach((name) => {
		const value = pagination[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'function') {
			errors.error(path, `Property[pagination.${name}] must be a function.`);
		}
	});
	['ofTotalPagesKey', 'perPageKey', 'totalItemsKey1', 'totalItemsKey2', 'totalCommaKey'].forEach((name) => {
		const value = pagination[name];
		if (!HxPageRuntime.isAbsent(value)) {
			if (HxPageRuntime.isContentNode(value)) {
				HxPageRuntime.validateNode(value, `${path} > pagination.${name}`, errors, context);
			} else {
				HxPageRuntime.validateContentValue(value, `pagination.${name}`, path, errors, context);
			}
		}
	});
};

const validateButtons = (
	buttons: unknown,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (HxPageRuntime.isAbsent(buttons)) {
		return;
	}
	if (!HxPageRuntime.isObject(buttons)) {
		errors.error(path, 'Property[buttons] must be an object.');
		return;
	}
	if (!HxPageRuntime.isAbsent(buttons.addInlineRow)
		&& typeof buttons.addInlineRow !== 'boolean' && typeof buttons.addInlineRow !== 'function') {
		errors.error(path, 'Property[buttons.addInlineRow] must be a boolean or a function.');
	}
	['removeSelectedRows', 'removeRenderedRows', 'removeAllRows'].forEach((name) => {
		const value = buttons[name];
		if (!HxPageRuntime.isAbsent(value) && typeof value !== 'boolean') {
			errors.error(path, `Property[buttons.${name}] must be a boolean.`);
		}
	});
	['custom', 'addInlineRowKey', 'removeSelectedRowsKey', 'removeRenderedRowsKey', 'removeAllRowsKey'].forEach((name) => {
		const value = buttons[name];
		if (!HxPageRuntime.isAbsent(value)) {
			if (HxPageRuntime.isContentNode(value)) {
				HxPageRuntime.validateNode(value, `${path} > buttons.${name}`, errors, context);
			} else {
				HxPageRuntime.validateContentValue(value, `buttons.${name}`, path, errors, context);
			}
		}
	});
};

const validateSortColumns = (
	sortColumns: unknown,
	path: string,
	errors: PageContentNodeValidationErrors
): void => {
	if (HxPageRuntime.isAbsent(sortColumns)) {
		return;
	}
	if (!Array.isArray(sortColumns)) {
		errors.error(path, 'Property[sortColumns] must be an array.');
		return;
	}
	sortColumns.forEach((column: unknown, index: number) => {
		const property = `sortColumns[${index}]`;
		if (!HxPageRuntime.isObject(column)) {
			errors.error(path, `Property[${property}] must be an object.`);
			return;
		}
		if (typeof column.key !== 'string' || column.key.trim().length === 0) {
			errors.error(path, `Property[${property}.key] must be a non-empty string.`);
		}
		if (!HxPageRuntime.isAbsent(column.defaultMethod)
			&& !(typeof column.defaultMethod === 'string' && SORT_METHODS.has(column.defaultMethod))) {
			errors.error(path, `Property[${property}.defaultMethod] must be one of asc, desc.`);
		}
		if (HxPageRuntime.isAbsent(column.text)) {
			errors.error(path, `Property[${property}.text] must be a non-empty string, a page node or a React element.`);
		} else if (HxPageRuntime.isContentNode(column.text)) {
			// HxTable renders sort labels without the table model, so they cannot inherit it
			HxPageRuntime.validateNode(column.text, `${path} > ${property}.text`, errors);
		} else {
			HxPageRuntime.validateContentValue(column.text, `${property}.text`, path, errors);
		}
	});
};

const validateFilterColumns = (
	filterColumns: unknown,
	path: string,
	errors: PageContentNodeValidationErrors,
	context?: PageContentNodeValidationContext
): void => {
	if (HxPageRuntime.isAbsent(filterColumns)) {
		return;
	}
	if (!Array.isArray(filterColumns)) {
		errors.error(path, 'Property[filterColumns] must be an array.');
		return;
	}
	filterColumns.forEach((column: unknown, index: number) => {
		const property = `filterColumns[${index}]`;
		if (!HxPageRuntime.isObject(column)) {
			errors.error(path, `Property[${property}] must be an object.`);
			return;
		}
		if (typeof column.key !== 'string' || column.key.trim().length === 0) {
			errors.error(path, `Property[${property}.key] must be a non-empty string.`);
		}
		if (typeof column.type !== 'string' || !FILTER_TYPES.has(column.type)) {
			errors.error(path, `Property[${property}.type] must be one of words, select, m-select, range.`);
		}
		if (!HxPageRuntime.isAbsent(column.defaultMethod)
			&& !(typeof column.defaultMethod === 'string' && FILTER_METHODS.has(column.defaultMethod))) {
			errors.error(path, `Property[${property}.defaultMethod] must be one of match, not-match, between, not-between.`);
		}
		if (HxPageRuntime.isAbsent(column.text)) {
			errors.error(path, `Property[${property}.text] must be a non-empty string, a page node or a React element.`);
		} else if (HxPageRuntime.isContentNode(column.text)) {
			// HxTable renders filter labels without the table model, so they cannot inherit it
			HxPageRuntime.validateNode(column.text, `${path} > ${property}.text`, errors);
		} else {
			HxPageRuntime.validateContentValue(column.text, `${property}.text`, path, errors);
		}
		if (!HxPageRuntime.isAbsent(column.options)) {
			validateOptionsSource(column, `${path} > ${property}`, errors, context);
		}
	});
};

export const validateTable: PageContentNodeValidator<TableNode> = (node, path, errors, context): void => {
	validateModelBinding(node, path, errors, context, {fieldRequired: true});
	const childContext = context?.hasModel === true || !HxPageRuntime.isAbsent(node.$model) ? {hasModel: true} : context;
	validateHeaders(node, path, errors);
	validateColumns(node, path, errors, childContext);
	validateBooleanProps(node, [
		'columnGridLines', 'rowGridLines', 'stripeRow', 'rowIndex', 'nestedRow',
		'nestedRowHover', 'nestedRowIndependentHover', 'acrossPagesRemoveQueue',
		'renderAsForm', 'ignoreHeaders'
	], path, errors);
	validateNumberProps(node, [
		'scrollHeight', 'fixedStartColumns', 'fixedEndColumns',
		...TABLE_CELL_PADDING_FIELDS,
		'sortPopupZIndex', 'sortPopupGapToEdge', 'filterPopupZIndex', 'filterPopupGapToEdge'
	], path, errors);
	validateEnumProp(node, 'footerLayout', FOOTER_LAYOUTS, path, errors);
	validateEnumProp(node, 'fuzzyFilter', FUZZY_MODES, path, errors);
	validatePagination(node.pagination, path, errors, childContext);
	validateButtons(node.buttons, path, errors, childContext);
	validateSortColumns(node.sortColumns, path, errors);
	validateFilterColumns(node.filterColumns, path, errors, childContext);
	validateFunctionProps(node, ['onCriteriaChanged', 'renderPrepare'], path, errors);
	(TABLE_KEY_FIELDS as readonly string[]).forEach((name) => validateContentProp(node, name, path, errors, childContext));
	validateReactiveProps(node, path, errors);
	validateCommonProps(node, path, errors);
	validateWithCheckProps(node, path, errors);
	validateWithLabelProps(node, path, errors, childContext);
	validateDomGroups(node, path, errors);
	HxPageRuntime.validateTooltip(node.$tooltip, path, errors, childContext);
	void validateCellPlacement;
};
