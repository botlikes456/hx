import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {STD_COMMON} from '../../spec';

const keyFields = (names: ReadonlyArray<[string, string, string | undefined]>) => names.map(([name, description, defaultKey]) => {
	return field(name, 'PageContentOrReactNode', description, defaultKey == null ? {} : {default: defaultKey});
});

export const FIELDS: NodeFields = {
	custom: [
		field('columnGridLines', 'boolean', 'Show column grid lines.', {default: false, defaultConfig: 'configHxTable.columnGridLines'}),
		field('rowGridLines', 'boolean', 'Show row grid lines.', {default: false, defaultConfig: 'configHxTable.rowGridLines'}),
		field('stripeRow', 'boolean', 'Show alternating stripe row backgrounds.', {default: true, defaultConfig: 'configHxTable.stripeRow'}),
		field('scrollHeight', 'number', 'Maximum scrollable body height in pixels, footer excluded.'),
		requiredField('headers', 'PageTableHeaderCell[]', 'Header cells forming a matrix; title accepts page content and width/minWidth/maxWidth/indent/row/col/rows/cols configure layout.'),
		requiredField('columns', 'PageTableColumnEntry[] | PageTableColumnsFunc', 'Body column cells or a row function returning cells/groups; cell content accepts page content.'),
		field('fixedStartColumns', 'number', 'Number of fixed columns at the start.'),
		field('fixedEndColumns', 'number', 'Number of fixed columns at the end.'),
		field('rowIndex', 'boolean', 'Whether to show a row index column.', {default: false, defaultConfig: 'configHxTable.rowIndex'}),
		field('rowIndexMinWidth', 'number', 'Minimum row index column width in pixels.', {default: 40, defaultConfig: 'configHxTable.rowIndexMinWidth'}),
		field('rowIndexMaxWidth', 'number', 'Maximum row index column width in pixels.', {default: 48, defaultConfig: 'configHxTable.rowIndexMaxWidth'}),
		field('nestedRow', 'boolean', 'Whether rows have nested expandable content.'),
		field('nestedRowOperatorWidth', 'number', 'Width of the nested row operator column in pixels.', {default: 32, defaultConfig: 'configHxTable.nestedRowOperatorWidth'}),
		field('nestedRowHover', 'boolean', 'Whether to render nested row hover state.', {default: false, defaultConfig: 'configHxTable.nestedRowHover'}),
		field('nestedRowIndependentHover', 'boolean', 'Whether nested row hover is independent from standard cells.', {default: true, defaultConfig: 'configHxTable.nestedRowIndependentHover'}),
		field('pagination', 'PageTablePaginationOptions', 'Footer pagination configuration; nested $model defaults to the table model and keys accept page content.'),
		field('buttons', 'PageTableButtonsOptions', 'Footer buttons configuration: addInlineRow, removeSelectedRows, removeRenderedRows, removeAllRows, custom and key labels accept page content.'),
		field('acrossPagesRemoveQueue', 'boolean', 'Whether the remove queue spans pages or only the current page.', {default: true, defaultConfig: 'configHxTable.acrossPagesRemoveQueue'}),
		field('footerLayout', 'HxTableFooterLayout', 'Footer layout: page-start or page-end.', {default: 'page-end', defaultConfig: 'configHxTable.footerLayout'}),
		field('sortColumns', 'PageTableSortColumns', 'Sortable column definitions; text accepts page content and defaultMethod is asc or desc.'),
		field('filterColumns', 'PageTableFilterColumns', 'Filterable column definitions with type words/select/m-select/range, page content text and select options.'),
		field('fuzzyFilter', 'HxTableFuzzyFilterMode', 'Global fuzzy filter mode: none, change, enter or enter+blur.', {default: 'none', defaultConfig: 'configHxTable.fuzzyFilter'}),
		field('onCriteriaChanged', 'HxTableOnCriteriaChanged', 'Async hook for pagination/sort/filter/fuzzy/props criteria changes; rejection rolls back.'),
		field('renderPrepare', 'HxTableDataRenderPreparer', 'Prepare rendered rows for client-side filtering/sorting/pagination or server-side post-processing.'),
		field('renderAsForm', 'boolean', 'Treat an object model value as a single form-like row.'),
		field('ignoreHeaders', 'boolean', 'Hide the header while keeping the headers prop for layout.'),
		field('sortPopupZIndex', 'number', 'Z-index base for sort popup layers.'),
		field('sortPopupGapToEdge', 'number', 'Minimum gap for sort popup layers.'),
		field('filterPopupZIndex', 'number', 'Z-index base for filter popup layers.'),
		field('filterPopupGapToEdge', 'number', 'Minimum gap for filter popup layers.'),
		...keyFields([
			['noDataKey', 'Text shown when there are no rows.', '~HxCommon.TableNoData'],
			['fuzzyPlaceholderKey', 'Placeholder of the fuzzy filter input.', '~HxCommon.TableFuzzyPlaceholder'],
			['noSortColumnKey', 'Text shown when no sort column is available.', '~HxCommon.TableNoSortColumn'],
			['addToSortKey', 'Label of the add-sort-column control.', '~HxCommon.TableAddToSort'],
			['noMoreSortColumnKey', 'Text shown when all sort columns are added.', '~HxCommon.TableNoMoreSortColumn'],
			['sortPopupConfirmKey', 'Sort popup confirm label.', '~HxCommon.ApplyButton'],
			['sortPopupCancelKey', 'Sort popup cancel label.', '~HxCommon.DiscardButton'],
			['sortPopupClearKey', 'Sort popup clear label.', '~HxCommon.ClearButton'],
			['filterMatchKey', 'Filter match operator label.', '~HxCommon.TableFilterMatch'],
			['filterNotMatchKey', 'Filter not-match operator label.', '~HxCommon.TableFilterNotMatch'],
			['filterBetweenKey', 'Filter between operator label.', '~HxCommon.TableFilterBetween'],
			['filterNotBetweenKey', 'Filter not-between operator label.', '~HxCommon.TableFilterNotBetween'],
			['noFilterColumnKey', 'Text shown when no filter column is available.', '~HxCommon.TableNoFilterColumn'],
			['filterMatchPlaceholderKey', 'Filter value placeholder.', '~HxCommon.TableFilterMatchPlaceholder'],
			['addToFilterKey', 'Label of the add-filter-column control.', '~HxCommon.TableAddToFilter'],
			['noMoreFilterColumnKey', 'Text shown when all filter columns are added.', '~HxCommon.TableNoMoreFilterColumn'],
			['filterPopupConfirmKey', 'Filter popup confirm label.', '~HxCommon.ApplyButton'],
			['filterPopupCancelKey', 'Filter popup cancel label.', '~HxCommon.DiscardButton'],
			['filterPopupClearKey', 'Filter popup clear label.', '~HxCommon.ClearButton'],
			['clearCriteriaKey', 'Label of the clear-criteria button (fuzzy excluded).', '~HxCommon.TableClearCriteria']
		])
	],
	common: STD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
