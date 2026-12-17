import {HxTable, HxWithCheckWithSingleFieldOptions, HxWithCheckWithSupplyOn} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {
	hasWithLabel,
	renderContentFields,
	renderSelectOptions,
	withCheckProps,
	withLabelComponent,
	withLabelProps
} from '../utils';
import {
	type PageTableButtonsOptions,
	type PageTableColumnEntry,
	type PageTablePaginationOptions,
	TABLE_KEY_FIELDS,
	type TableNode
} from './types';

const HxWithCheckTable = HxWithCheckWithSupplyOn(
	HxTable as never,
	HxWithCheckWithSingleFieldOptions
) as unknown as typeof HxTable;
const HxWithLabelTable = withLabelComponent(HxTable);
const HxWithLabelCheckedTable = withLabelComponent(HxWithCheckTable);

interface CellLike {
	readonly content?: unknown;
}

const renderCellEntry = (entry: unknown): unknown => {
	if (Array.isArray(entry)) {
		return entry.map(renderCellEntry);
	}
	if (HxPageRuntime.isObject(entry) && 'content' in entry) {
		const cell = entry as CellLike & Record<string, unknown>;
		return {...cell, content: HxPageRuntime.renderContent(cell.content as never)};
	}
	return entry;
};

const renderColumns = (columns: TableNode['columns']): unknown => {
	if (typeof columns === 'function') {
		return (...args: Parameters<typeof columns>) => {
			const result = columns(...args) as ReadonlyArray<PageTableColumnEntry>;
			return result.map(renderCellEntry);
		};
	}
	return columns.map(renderCellEntry);
};

const renderPagination = (pagination: PageTablePaginationOptions | undefined): unknown => {
	if (pagination == null) {
		return (void 0);
	}
	return {
		...pagination,
		...renderContentFields(pagination, ['ofTotalPagesKey', 'perPageKey', 'totalItemsKey1', 'totalItemsKey2', 'totalCommaKey'])
	};
};

const renderButtons = (buttons: PageTableButtonsOptions | undefined): unknown => {
	if (buttons == null) {
		return (void 0);
	}
	return {
		...buttons,
		...renderContentFields(buttons, [
			'custom', 'addInlineRowKey', 'removeSelectedRowsKey', 'removeRenderedRowsKey', 'removeAllRowsKey'
		])
	};
};

export const renderTable: PageContentNodeRenderer<TableNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxTable = withCheck ? HxWithCheckTable : HxTable;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedTable : HxWithLabelTable;
	}
	const headers = node.headers.map((header) => ({
		...header,
		...(header.title == null ? {} : {title: HxPageRuntime.renderContent(header.title)})
	}));
	const sortColumns = node.sortColumns?.map((column) => ({
		...column,
		text: HxPageRuntime.renderContent(column.text)
	}));
	const filterColumns = node.filterColumns?.map((column) => ({
		...column,
		text: HxPageRuntime.renderContent(column.text),
		...(column.options == null ? {} : {options: renderSelectOptions(column.options)})
	}));
	return createElement(component as typeof HxTable, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(node),
		...withLabelProps(node),
		...withCheckProps(node),
		headers,
		columns: renderColumns(node.columns),
		...(node.pagination == null ? {} : {pagination: renderPagination(node.pagination)}),
		...(node.buttons == null ? {} : {buttons: renderButtons(node.buttons)}),
		...(sortColumns == null ? {} : {sortColumns}),
		...(filterColumns == null ? {} : {filterColumns}),
		...renderContentFields(node, TABLE_KEY_FIELDS)
	} as never);
};
