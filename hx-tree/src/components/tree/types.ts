import type {HTMLAttributes, ReactElement, ReactNode, RefAttributes} from 'react';
import type {
	HxCommonProps,
	HxContext,
	HxHtmlElementProps,
	HxObject,
	HxOmittedAtomicAttributes,
	HxOmittedDataAttributes,
	HxStdSingleFieldProps
} from '@hxbl/components';

/** Unique key of a tree node. */
export type HxTreeKey = string | number;

/** Pure tree data node; checked state is data and children carry the hierarchy. */
export interface HxTreeNode {
	/** Child nodes. Omitted or undefined marks the node as a lazy-loading candidate when loadData is provided. */
	children?: readonly HxTreeNode[];
	/** Checked state of the node; defining checked makes the node checkable. */
	checked?: boolean;
}

/** Returns the unique key of a data node. */
export type HxTreeKeyGetter<D extends HxTreeNode = HxTreeNode> = (node: D) => HxTreeKey;

/** Renders the content of a data node. A string result enables the default search filter. */
export type HxTreeRender<D extends HxTreeNode = HxTreeNode> = (node: D) => ReactNode;

/** Marks a data node without children as a leaf so no lazy loading is attempted. */
export type HxTreeLeaf<D extends HxTreeNode = HxTreeNode> = (node: D) => boolean;

/** Returns the expanded view state of a data node by default; toggles are kept as tree view state. */
export type HxTreeExpanded<D extends HxTreeNode = HxTreeNode> = (node: D) => boolean;

/** Tests whether a data node is disabled. */
export type HxTreeDisabled<D extends HxTreeNode = HxTreeNode> = (node: D) => boolean;

/**
 * Tree-level checkable switch, or a per-node checkable predicate.
 * A predicate returning undefined falls back to checked data and child derivation.
 */
export type HxTreeCheckable<D extends HxTreeNode = HxTreeNode> = boolean | ((node: D) => boolean | undefined);

/** Data passed to onCheck. */
export interface HxTreeCheckData<D extends HxTreeNode = HxTreeNode> {
	readonly checkedKeys: readonly HxTreeKey[];
	readonly halfCheckedKeys: readonly HxTreeKey[];
	readonly node: D;
	readonly checked: boolean;
}

/** Data passed to onNodeClick. */
export interface HxTreeNodeClickData<D extends HxTreeNode = HxTreeNode> {
	readonly node: D;
	readonly key: HxTreeKey;
}

export type HxTreeOnCheck<T extends object = object, D extends HxTreeNode = HxTreeNode> = (
	$model: HxObject<T> | undefined,
	data: HxTreeCheckData<D>,
	context: HxContext
) => void;

export type HxTreeOnNodeClick<T extends object = object, D extends HxTreeNode = HxTreeNode> = (
	$model: HxObject<T> | undefined,
	data: HxTreeNodeClickData<D>,
	context: HxContext
) => void;

/** Loads the children of a lazy node; return the children or void when the tree data was updated externally. */
export type HxTreeLoadData<D extends HxTreeNode = HxTreeNode> = (node: D) => Promise<readonly D[] | void>;

/** Tests whether a data node matches the search keyword. */
export type HxTreeFilter<D extends HxTreeNode = HxTreeNode> = (node: D, keyword: string) => boolean;

/** Convert the model field value into tree data. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model values can be any shape
export type HxTreeFromModelFunc<D extends HxTreeNode = HxTreeNode> = (value: any, context: HxContext) => readonly D[] | null | undefined;

/** Convert tree data back into the model field value on checked changes. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model values can be any shape
export type HxTreeToModelFunc<D extends HxTreeNode = HxTreeNode> = (value: readonly D[] | null | undefined, context: HxContext) => any | null | undefined;

/** One toolbar action of the tree header. */
export type HxTreeToolbarAction = 'expand-collapse-all' | 'none';

/** Toolbar actions rendered after the search box. */
export type HxTreeToolbar = readonly HxTreeToolbarAction[];

export type ExcludedTreeDataAttrNames =
	| HxOmittedDataAttributes
	| 'data-hx-tree'
	| 'data-hx-tree-checkable'
	| 'data-hx-tree-searchable';

/** Component props of HxTree. Tree data is bound through $model and $field. */
export interface HxExtTreeProps<T extends object = object, D extends HxTreeNode = HxTreeNode>
	extends HxStdSingleFieldProps<T>, HxCommonProps<ExcludedTreeDataAttrNames, T> {
	/** Returns the unique key of a data node. */
	getKey: HxTreeKeyGetter<D>;
	/** Renders the content of a data node. */
	render: HxTreeRender<D>;
	/** Marks a data node as a leaf so no lazy loading is attempted. */
	leaf?: HxTreeLeaf<D>;
	/** Returns whether a data node is expanded by default; toggles are kept as tree view state. */
	expanded?: HxTreeExpanded<D>;
	/** Marks a data node as disabled. */
	disabled?: HxTreeDisabled<D>;
	/** Tree-level checkable switch or per-node checkable predicate (default false). */
	checkable?: HxTreeCheckable<D>;
	/** When true, checking a node does not cascade to its parents or children (default false). */
	strictCheck?: boolean;
	/** Renders a search input above the tree (default false). */
	searchable?: boolean;
	/** Toolbar actions rendered in the header row (default []). */
	toolbar?: HxTreeToolbar;
	/** i18n key or text of the built-in search input placeholder. */
	searchPlaceholderKey?: ReactNode;
	/** Custom node filter; defaults to a case-insensitive match on string render content. */
	filterTreeNode?: HxTreeFilter<D>;
	/** Lazily loads children of a node that has no children and is not a leaf. */
	loadData?: HxTreeLoadData<D>;
	/** Maximum height in pixels of the scrollable node viewport. */
	scrollHeight?: number;
	/** i18n key or content shown when no node is visible (default ~HxTree.NoData). */
	noDataKey?: ReactNode;
	/** Converts the model field value into tree data when the data source is $model + $field. */
	fromModel?: HxTreeFromModelFunc<D>;
	/** Converts tree data back into the model field value after checked changes. */
	toModel?: HxTreeToModelFunc<D>;
	/** Called when a node row is clicked; clicks on the switcher or checkbox do not trigger it. */
	onNodeClick?: HxTreeOnNodeClick<T, D>;
	/** Called after a node is checked or unchecked. */
	onCheck?: HxTreeOnCheck<T, D>;
}

export type OmittedTreeHTMLProps = HxOmittedAtomicAttributes;

/** Complete props of the HxTree component. */
export type HxTreeProps<T extends object = object, D extends HxTreeNode = HxTreeNode> =
	& HxExtTreeProps<T, D>
	& HxHtmlElementProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, OmittedTreeHTMLProps, T>;

export type HxTreeType = <T extends object = object, D extends HxTreeNode = HxTreeNode>(
	props: HxTreeProps<T, D> & RefAttributes<HTMLDivElement>
) => ReactElement | null;
