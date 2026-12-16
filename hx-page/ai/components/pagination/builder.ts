import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const paginationSpec: NodeSpec = {
	type: '$hx-pagination',
	description: 'Pagination control with page navigation, page number select, page size select and total item display.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['pagination'],
		call: 'pagination({$model?, $field?, ...options}) — $model is required unless inherited from an ancestor container; $field is optional.',
		notes: 'The model (or $field sub-object) holds HxPaginationData fields pageNumber, pageSize, totalPages and totalItems. read/write customize storage; callbacks may reject to roll back. Does not support $disabled. ofTotalPagesKey, perPageKey, totalItemsKey1, totalItemsKey2 and totalCommaKey are rendered through HxLabel with adapted pagination label CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: controls are 32px high, gapX xs = 8px, embedded select icons are 24px, page-number slash spacing is 1ch, total comma renders only with page size; previous disabled on page 1, next omitted on last page; total items use nf0 format; loading overlay blocks all interactions regardless of loading mode; rejected change callbacks roll back, onPageChanged rejection does not; do not attach ERO.on listeners to pagination data fields.',
		examples: [
			'pagination({$model: viewModel})',
			'pagination({$model: viewModel, $field: \'paging\', allowedPageSizes: [10, 20, 50], showPageSize: true, loading: \'end\'})',
			'pagination({$model: viewModel, $field: \'paging\', read: readPaging, write: writePaging, onPageNumberChange: fetchPage, onPageChanged: logPage})'
		]
	}
};

registerNodeSpec(paginationSpec);
