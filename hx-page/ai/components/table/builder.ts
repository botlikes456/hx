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
		notes: 'The model value at $field is the row array; cell content page nodes receive each row as their $model. Headers/cells/options/keys accept page content. Client-side rendering combines renderPrepare with pagination; server-side swaps rows with onCriteriaChanged. Supports $check and $label.',
		examples: [
			'table({$model: pageModel, $field: \'rows\', headers: [{title: \'Name\'}, {title: \'Age\'}], columns: [{content: label({$field: \'name\'})}, {content: label({$field: \'age\'})}]})',
			'table({$model: pageModel, $field: \'rows\', rowIndex: true, border: true, stripeRow: true, headers: [{title: \'Name\', width: 160}], columns: [{content: label({$field: \'name\'})}], pagination: {$field: \'paging\', allowedPageSizes: [10, 20]}})',
			'table({$model: pageModel, $field: \'rows\', headers: [{title: \'Name\'}], columns: [{content: label({$field: \'name\'})}], sortColumns: [{key: \'name\', text: \'Name\'}], filterColumns: [{key: \'name\', type: \'words\', text: \'Name\'}], fuzzyFilter: \'change\', onCriteriaChanged: fetchRows})'
		]
	}
};

registerNodeSpec(tableSpec);
