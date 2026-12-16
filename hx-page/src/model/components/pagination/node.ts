import {HxPageRuntime} from '../../../runtime';
import {renderPagination} from './render';
import type {PaginationFactory, PaginationNode, PaginationOptions} from './types';
import {validatePagination} from './validate';

/** Create a pagination control bound to the reactive model. */
export const pagination: PaginationFactory = (options: PaginationOptions): PaginationNode => {
	return HxPageRuntime.buildContentNode<PaginationNode>('$hx-pagination', options);
};

HxPageRuntime.register('$hx-pagination', renderPagination, validatePagination);
