import type {HxExtGridProps, HxGridColumns, OmittedGridHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContainerNode,
	PageContentNode,
	PageContentNodeStdProps
} from '../../../runtime';

/** Component props, without the `data-*` values that belong to `attrs`. */
type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K]: T[K];
};

/** Grid component props; the column count is chosen by the constructor. */
export type GridProps = StripDataAttrs<Omit<HxExtGridProps<object>, 'columns' | 'tooltip'>>;

/** Everything accepted by a grid constructor; children stay outside it. */
export interface GridOptions
	extends GridProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedGridHTMLProps> {
}

/** Grid container. Group boundaries stay in the node. */
export interface GridNode extends GridOptions, PageContainerNode {
	readonly type: '$hx-grid';
	/** Set by grid.c12 / grid.c15 / grid.c16; the bare grid constructor leaves it to HxGrid. */
	readonly columns?: HxGridColumns;
}

/**
 * Creates a grid node. Parent options come first, children last; either part
 * may be omitted.
 */
export interface GridFactory {
	(options: GridOptions): GridNode;
	(options: GridOptions, children: readonly PageContentNode[]): GridNode;
	(children: readonly PageContentNode[]): GridNode;
}

/** Callable grid constructor with fixed-column variants. */
export interface GridConstructors extends GridFactory {
	readonly c12: GridFactory;
	readonly c15: GridFactory;
	readonly c16: GridFactory;
}
