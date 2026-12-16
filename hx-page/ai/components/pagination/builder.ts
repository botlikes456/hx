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
		notes: 'The model (or $field sub-object) holds HxPaginationData fields pageNumber, pageSize, totalPages and totalItems. read/write customize storage; callbacks may reject to roll back. Does not support $disabled.',
		examples: [
			'pagination({$model: viewModel})',
			'pagination({$model: viewModel, $field: \'paging\', allowedPageSizes: [10, 20, 50], showPageSize: true, loading: \'end\'})',
			'pagination({$model: viewModel, $field: \'paging\', read: readPaging, write: writePaging, onPageNumberChange: fetchPage, onPageChanged: logPage})'
		]
	}
};

registerNodeSpec(paginationSpec);
