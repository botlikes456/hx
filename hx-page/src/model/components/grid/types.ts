import type {HxExtGridProps, HxGridColumns} from '@hxbl/components';
import type {PageContainerNode, PageContentNode} from '../../../runtime';

/** Grid options; the column count is chosen by the constructor. */
export type GridOptions = Omit<HxExtGridProps<object>, 'columns'>;

/** Grid container. */
export type GridNode = GridOptions & PageContainerNode & {
	readonly type: '$hx-grid';
	readonly columns?: HxGridColumns;
};

/** Creates a grid node. */
export type GridFactory = (children: readonly PageContentNode[], options?: GridOptions) => GridNode;

/** Callable grid constructor with fixed-column variants. */
export type GridConstructors = GridFactory & {
	readonly c12: GridFactory;
	readonly c15: GridFactory;
	readonly c16: GridFactory;
}
