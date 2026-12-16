import type {
	HxExtTableProps,
	HxObject,
	HxTableButtonsProps,
	HxTableColumnCell,
	HxTableFilterColumn,
	HxTableGroupFullLineCell,
	HxTableHeaderCell,
	HxTableNestedCell,
	HxTablePaginationProps,
	HxTableSortColumn,
	OmittedTableHTMLProps
} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';
import type {PageSelectOptions} from '../types';

export const TABLE_KEY_FIELDS = [
	'noDataKey',
	'fuzzyPlaceholderKey',
	'noSortColumnKey',
	'addToSortKey',
	'noMoreSortColumnKey',
	'sortPopupConfirmKey',
	'sortPopupCancelKey',
	'sortPopupClearKey',
	'filterMatchKey',
	'filterNotMatchKey',
	'filterBetweenKey',
	'filterNotBetweenKey',
	'noFilterColumnKey',
	'filterMatchPlaceholderKey',
	'addToFilterKey',
	'noMoreFilterColumnKey',
	'filterPopupConfirmKey',
	'filterPopupCancelKey',
	'filterPopupClearKey',
	'clearCriteriaKey'
] as const;

export const TABLE_CELL_PADDING_FIELDS = ['rowIndexMinWidth', 'rowIndexMaxWidth', 'nestedRowOperatorWidth'] as const;

export interface PageTableHeaderCell extends Omit<HxTableHeaderCell, 'title'> {
	readonly title?: PageContentOrReactNode;
}

export interface PageTableColumnCell extends Omit<HxTableColumnCell, 'content'> {
	readonly content?: PageContentOrReactNode;
}

export interface PageTableNestedCell extends Omit<HxTableNestedCell, 'content'> {
	readonly content?: PageContentOrReactNode;
}

export interface PageTableGroupFullLineCell extends Omit<HxTableGroupFullLineCell, 'content'> {
	readonly content?: PageContentOrReactNode;
}

export type PageTableGroupCells = ReadonlyArray<PageTableColumnCell | PageTableGroupFullLineCell>;
export type PageTableColumnEntry = PageTableColumnCell | PageTableNestedCell | PageTableGroupCells;
export type PageTableColumnsFunc = (
	$model: HxObject<object>,
	array: Array<HxObject<object>>,
	row: HxObject<object>,
	rowIndex: number
) => ReadonlyArray<PageTableColumnEntry>;
export type PageTableColumns = ReadonlyArray<PageTableColumnEntry> | PageTableColumnsFunc;

export interface PageTablePaginationOptions extends Omit<HxTablePaginationProps<object>,
	| '$model'
	| 'ofTotalPagesKey' | 'perPageKey'
	| 'totalItemsKey1' | 'totalItemsKey2' | 'totalCommaKey'> {
	readonly $model?: HxObject<object>;
	readonly ofTotalPagesKey?: PageContentOrReactNode;
	readonly perPageKey?: PageContentOrReactNode;
	readonly totalItemsKey1?: PageContentOrReactNode;
	readonly totalItemsKey2?: PageContentOrReactNode;
	readonly totalCommaKey?: PageContentOrReactNode;
}

export interface PageTableButtonsOptions extends Omit<HxTableButtonsProps,
	| 'custom'
	| 'addInlineRowKey' | 'removeSelectedRowsKey' | 'removeRenderedRowsKey' | 'removeAllRowsKey'> {
	readonly custom?: PageContentOrReactNode;
	readonly addInlineRowKey?: PageContentOrReactNode;
	readonly removeSelectedRowsKey?: PageContentOrReactNode;
	readonly removeRenderedRowsKey?: PageContentOrReactNode;
	readonly removeAllRowsKey?: PageContentOrReactNode;
}

export type PageTableSortColumns = ReadonlyArray<Omit<HxTableSortColumn, 'text'> & {readonly text: PageContentOrReactNode}>;

export type PageTableFilterColumns = ReadonlyArray<Omit<HxTableFilterColumn, 'text' | 'options'> & {
	readonly text: PageContentOrReactNode;
	readonly options?: PageSelectOptions;
}>;

type TableOmittedFields =
	| 'tooltip' | 'headers' | 'columns' | 'pagination' | 'buttons' | 'sortColumns' | 'filterColumns'
	| '$model' | typeof TABLE_KEY_FIELDS[number];

type TableKeyFields = {readonly [K in typeof TABLE_KEY_FIELDS[number]]?: PageContentOrReactNode};

/** Table props with page content headers/cells/keys/options and optional model. */
export type TableProps =
	& StripDataAttrs<Omit<HxExtTableProps<object>, TableOmittedFields>>
	& {
	readonly $model?: HxObject<object>;
	readonly headers: ReadonlyArray<PageTableHeaderCell>;
	readonly columns: PageTableColumns;
	readonly pagination?: PageTablePaginationOptions;
	readonly buttons?: PageTableButtonsOptions;
	readonly sortColumns?: PageTableSortColumns;
	readonly filterColumns?: PageTableFilterColumns;
}
	& TableKeyFields
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a table constructor. */
export interface TableOptions
	extends TableProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedTableHTMLProps> {
}

/** Table element. */
export interface TableNode extends TableOptions, PageContentNode {
	readonly $nodeType: '$hx-table';
}

/** Creates a table node. */
export interface TableFactory {
	(options: TableOptions): TableNode;
}
