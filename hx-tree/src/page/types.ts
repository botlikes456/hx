import type {HTMLAttributes} from 'react';
import type {HxObject, HxOmittedAtomicAttributes} from '@hxbl/components';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentOrReactNode
} from '@hxbl/page';
import type {HxExtTreeProps, HxTreeNode} from '../components/tree';

type HxCellPropMap = {
	readonly fGrow: 'flexGrow';
	readonly fAlignSelf: 'flexAlignSelf';
	readonly gRow: 'gridRow';
	readonly gRows: 'gridRowSpan';
	readonly gCol: 'gridColumn';
	readonly gCols: 'gridColumnSpan';
	readonly gJustifySelf: 'gridJustifySelf';
	readonly gAlignSelf: 'gridAlignSelf';
};

type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K extends keyof HxCellPropMap ? HxCellPropMap[K] : K]: T[K];
};

/** Renders page tree node content from page content values. */
export type PageTreeRender<D extends HxTreeNode = HxTreeNode> = (node: D) => PageContentOrReactNode;

type PageTreeOmittedPropNames = 'tooltip' | 'noDataKey' | 'searchPlaceholderKey' | '$model' | 'render';

/** Tree props bound to a page model field, with page content render and empty state. */
export type TreeProps<D extends HxTreeNode = HxTreeNode> = StripDataAttrs<Omit<
	HxExtTreeProps<object, D>,
	PageTreeOmittedPropNames
>> & {
	readonly $model?: HxObject<object>;
	readonly render: PageTreeRender<D>;
	readonly noDataKey?: PageContentOrReactNode;
	readonly searchPlaceholderKey?: string;
};

export type OmittedTreePageHTMLProps = HxOmittedAtomicAttributes;

/** Everything accepted by a tree constructor. */
export interface TreeOptions<D extends HxTreeNode = HxTreeNode>
	extends TreeProps<D>, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedTreePageHTMLProps> {
}

/** Tree element. */
export interface TreeNode<D extends HxTreeNode = HxTreeNode> extends TreeOptions<D>, PageContentNode {
	readonly $nodeType: '$hx-tree';
}

/** Creates a tree node. */
export interface TreeFactory {
	<D extends HxTreeNode = HxTreeNode>(options: TreeOptions<D>): TreeNode<D>;
}
