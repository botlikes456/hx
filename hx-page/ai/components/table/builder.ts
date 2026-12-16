import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const tableSpec: NodeSpec = {
	type: '$hx-table',
	description: 'Data table with header/body layout, optional row index, nested rows, selection, sorting, filtering, fuzzy search, pagination and footer buttons.',
	fields: markRequired(
		composeFields(FIELDS, [...WITH_CHECK_FIELDS, ...WITH_LABEL_FIELDS]),
		['$field', 'headers', 'columns']
	),
	element: FIELDS.base,
	authoring: {
		factories: ['table'],
		call: 'table({headers, columns, $model?, $field, ...options}) — headers, columns and $field are required; $model may be inherited.',
		notes: 'The model value at $field is the row array; cell content page nodes receive each row as their $model. Headers/cells/options/keys accept page content. Client-side rendering combines renderPrepare with pagination; server-side swaps rows with onCriteriaChanged. Supports $check and $label. HxTable content is an internal CSS grid driven by header widths and its footer is an internal auto 1fr auto grid; gridColumnSpan/gridRowSpan on cell content does not position table cells — merge cells with col/row/cols/rows on header/column entries. In an outer HxGrid, set gridColumnSpan on the table node itself. Headers, sort/filter texts, fuzzy/filter placeholders, no-data/popup/action/pagination/button *Key props and nested pagination *Key props are rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. buttons.custom and columns[].content are direct content slots where label(...)/page nodes are appropriate. Layout: root flex column with overflow hidden; border true/radius md/stripe true defaults; toolbar criteria row has padding 8px 12px and fuzzy input 50% width min 150px; content is an internal CSS grid from header widths with overflow-x auto, scrollHeight caps header plus body and sticks header; rowIndex column is minmax(40px,48px), nested operator column 32px; header cells are 44px only for single-row headers (32px for multi-row), semibold; body cells are min-height 32px, flex aligned center, horizontal indent 8px, no vertical padding (row grid lines add 1px); footer is grid auto 1fr auto min-height 44px paddingX 8px with pagination at end and buttons at start by default; width number becomes minmax(npx,auto), CSS function/fr/auto string as-is, other string minmax(width,auto); minWidth/maxWidth are not applied (use width); table width defaults to sum of column widths. Data: renderPrepare($model, criteria, context) receives the table\'s bound model object (the parent containing the $field row array, not the row array itself — read rows via $model.<field>) and returns full filtered/sorted rows (table slices by pagination), and may mutate data.pagination totals/pageNumber; client pagination needs pageNumber/pageSize/totalPages/totalItems; fuzzy change/enter debounce 200ms; overlapping criteria requests are rejected; do not attach ERO.on listeners to pagination fields.',
		examples: [
			'table({$model: pageModel, $field: \'rows\', headers: [{title: \'Name\'}, {title: \'Age\'}], columns: [{content: label({$field: \'name\'})}, {content: label({$field: \'age\'})}]})',
			'table({$model: pageModel, $field: \'rows\', rowIndex: true, border: true, stripeRow: true, headers: [{title: \'Name\', width: 160}], columns: [{content: label({$field: \'name\'})}], pagination: {$field: \'paging\', allowedPageSizes: [10, 20]}})',
			'table({$model: pageModel, $field: \'rows\', headers: [{title: \'Name\'}], columns: [{content: label({$field: \'name\'})}], sortColumns: [{key: \'name\', text: \'Name\'}], filterColumns: [{key: \'name\', type: \'words\', text: \'Name\'}], fuzzyFilter: \'change\', onCriteriaChanged: fetchRows})'
		]
	}
};

registerNodeSpec(tableSpec);
