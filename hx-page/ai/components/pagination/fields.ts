import {field} from '../../field';
import type {NodeFields} from '../../types';
import {STD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('allowedPageSizes', '[number, ...number[]]', 'Page sizes offered in the page size selector; defaults to [20].', {defaultConfig: 'configHxPagination.allowedPageSizes'}),
		field('showPageSize', 'boolean', 'Whether to show page size information when only one size is available.', {default: false, defaultConfig: 'configHxPagination.showPageSize'}),
		field('read', 'HxPaginationReadData', 'Convert the model value into HxPaginationData.'),
		field('write', 'HxPaginationWriteData', 'Persist HxPaginationData back to the model.'),
		field('onPageNumberChange', 'HxPaginationOnPageNumberChange', 'Async callback when the page number changes; rejection rolls back.'),
		field('onPageSizeChange', 'HxPaginationOnPageSizeChange', 'Async callback when the page size changes; rejection rolls back.'),
		field('onPageChanged', 'HxPaginationOnPageChanged', 'Async callback after a page number or size change succeeds.'),
		field('loading', 'HxPaginationLoadingPosition', 'Loading spinner position: none, start or end.', {default: 'none', defaultConfig: 'configHxPagination.loading'}),
		field('ofTotalPagesKey', 'PageContentOrReactNode', 'Content rendered between current page and total pages.', {default: '~HxCommon.OfTotalPages', defaultConfig: 'configHxPagination.ofTotalPagesKey'}),
		field('perPageKey', 'PageContentOrReactNode', 'Content rendered after the page size value.', {default: '~HxCommon.PerPage', defaultConfig: 'configHxPagination.perPageKey'}),
		field('totalItemsKey1', 'PageContentOrReactNode', 'Content rendered before the total item count.', {default: '~HxCommon.TotalItems1', defaultConfig: 'configHxPagination.totalItemsKey1'}),
		field('totalItemsKey2', 'PageContentOrReactNode', 'Content rendered after the total item count.', {default: '~HxCommon.TotalItems2', defaultConfig: 'configHxPagination.totalItemsKey2'}),
		field('totalCommaKey', 'PageContentOrReactNode', 'Content rendered between total items and page size.', {default: '~HxCommon.TotalComma', defaultConfig: 'configHxPagination.totalCommaKey'}),
		field('alignContent', 'HxFlexAlignContent', 'Cross-axis alignment of wrapped pagination content.'),
		field('gapX', 'HxGap', 'Horizontal gap between pagination elements.', {default: 'xs', defaultConfig: 'configHxPagination.gapX'}),
		field('gapY', 'HxGap', 'Vertical gap token of the pagination container.')
	],
	common: STD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
