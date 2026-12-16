import {HxPagination} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {renderContentFields} from '../utils';
import type {PaginationNode} from './types';

export const renderPagination: PageContentNodeRenderer<PaginationNode> = (node): ReactElement => {
	return createElement(HxPagination, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(node),
		...renderContentFields(node, ['ofTotalPagesKey', 'perPageKey', 'totalItemsKey1', 'totalItemsKey2', 'totalCommaKey'])
	} as never);
};
