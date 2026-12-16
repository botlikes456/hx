import type {HxObject, HxPaginationProps, OmittedFlexHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContentNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Pagination props with page content text keys and optional model. */
export type PaginationProps =
	& StripDataAttrs<Omit<HxPaginationProps<object>,
		| 'tooltip'
		| 'ofTotalPagesKey' | 'perPageKey'
		| 'totalItemsKey1' | 'totalItemsKey2' | 'totalCommaKey'
		| '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly ofTotalPagesKey?: PageContentOrReactNode;
	readonly perPageKey?: PageContentOrReactNode;
	readonly totalItemsKey1?: PageContentOrReactNode;
	readonly totalItemsKey2?: PageContentOrReactNode;
	readonly totalCommaKey?: PageContentOrReactNode;
};

/** Everything accepted by a pagination constructor. */
export interface PaginationOptions
	extends PaginationProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedFlexHTMLProps> {
}

/** Pagination element. */
export interface PaginationNode extends PaginationOptions, PageContentNode {
	readonly $nodeType: '$hx-pagination';
}

/** Creates a pagination node. */
export interface PaginationFactory {
	(options: PaginationOptions): PaginationNode;
}
