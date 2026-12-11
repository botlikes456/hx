import type {HxGap, HxGridColumns} from '@hxbl/components';
import type {PageContainerNode} from '../../../runtime';
import type {Align} from '../../types';

export interface GridOptions {
	readonly columns?: HxGridColumns;
	readonly gapX?: HxGap;
	readonly gapY?: HxGap;
	readonly align?: Align;
}

/** Grid container. */
export interface GridNode extends GridOptions, PageContainerNode {
	readonly type: '$hx-grid';
}
