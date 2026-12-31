import type {
	HxTreeCheckable,
	HxTreeFilter,
	HxTreeKey,
	HxTreeKeyGetter,
	HxTreeLeaf,
	HxTreeNode,
	HxTreeRender
} from './types';

/** Structural information of one node in a resolved tree. */
export interface HxTreeIndexEntry<D extends HxTreeNode = HxTreeNode> {
	/** Original data node; checked state is written back here. */
	readonly node: D;
	readonly key: HxTreeKey;
	readonly parentKey: HxTreeKey | undefined;
	readonly childrenKeys: readonly HxTreeKey[];
	readonly level: number;
	readonly hasChildren: boolean;
	/** True when the node has no children yet and may load them through loadData. */
	readonly lazy: boolean;
}

/** Options controlling how a tree index reads keys and leaves from data nodes. */
export interface HxTreeIndexOptions<D extends HxTreeNode = HxTreeNode> {
	readonly getKey: HxTreeKeyGetter<D>;
	readonly leaf?: HxTreeLeaf<D>;
}

/** Index of a resolved tree for lookups and traversals. */
export interface HxTreeIndex<D extends HxTreeNode = HxTreeNode> {
	readonly entries: ReadonlyMap<HxTreeKey, HxTreeIndexEntry<D>>;
	readonly rootKeys: readonly HxTreeKey[];
	/** All keys in depth-first pre-order. */
	readonly orderedKeys: readonly HxTreeKey[];
}

/** One visible node in the flattened render list. */
export interface HxTreeVisibleItem<D extends HxTreeNode = HxTreeNode> {
	readonly entry: HxTreeIndexEntry<D>;
	readonly posInSet: number;
	readonly setSize: number;
}

/** One node state in triphase checkbox mode. */
export type HxTreeCheckStatus = 'checked' | 'unchecked' | 'intermediate';

/** Options controlling how checkable nodes and checked states are derived. */
export interface HxTreeCheckOptions<D extends HxTreeNode = HxTreeNode> {
	/** Tree-level global checkable switch or per-node checkable predicate. */
	readonly checkable: HxTreeCheckable<D>;
	/** When true, checking a node does not cascade to parents or children. */
	readonly strictCheck: boolean;
}

/** Derived check state of every node in the tree. */
export interface HxTreeCheckState {
	readonly checkableKeys: ReadonlySet<HxTreeKey>;
	readonly statuses: ReadonlyMap<HxTreeKey, HxTreeCheckStatus>;
	readonly checkedKeys: readonly HxTreeKey[];
	readonly halfCheckedKeys: readonly HxTreeKey[];
}

/** Result of filtering a tree for a search keyword. */
export interface HxTreeFilterResult<D extends HxTreeNode = HxTreeNode> {
	readonly nodes: readonly D[];
	readonly matchedKeys: ReadonlySet<HxTreeKey>;
	/** Ancestors of matched nodes, expanded while the filter is active. */
	readonly forcedExpandedKeys: ReadonlySet<HxTreeKey>;
}

const childrenOf = <D extends HxTreeNode>(node: D): readonly D[] | undefined => {
	return node.children as readonly D[] | undefined;
};

/**
 * Merge lazily loaded children into the tree data. A node keeps its own
 * children when the children array is present, even when it is empty.
 */
export const resolveTreeNodes = <D extends HxTreeNode>(
	nodes: readonly D[],
	getKey: HxTreeKeyGetter<D>,
	loadedChildren: ReadonlyMap<HxTreeKey, readonly D[]> = new Map()
): readonly D[] => {
	return nodes.map((node) => {
		const children = childrenOf(node) ?? loadedChildren.get(getKey(node));
		if (children == null) {
			return node;
		}
		return {
			...node,
			children: resolveTreeNodes(children, getKey, loadedChildren)
		} as D;
	});
};

/**
 * Build lookup tables for a tree. Entry nodes reference the original data
 * nodes so checked changes are written back to the tree data; lazily loaded
 * children are resolved through the loadedChildren map.
 */
export const createTreeIndex = <D extends HxTreeNode>(
	nodes: readonly D[],
	options: HxTreeIndexOptions<D>,
	loadedChildren: ReadonlyMap<HxTreeKey, readonly D[]> = new Map()
): HxTreeIndex<D> => {
	const {getKey, leaf} = options;
	const entries = new Map<HxTreeKey, HxTreeIndexEntry<D>>();
	const orderedKeys: HxTreeKey[] = [];
	const rootKeys: HxTreeKey[] = [];

	const visit = (node: D, parentKey: HxTreeKey | undefined, level: number): void => {
		const key = getKey(node);
		orderedKeys.push(key);
		const ownChildren = childrenOf(node);
		const children = ownChildren ?? loadedChildren.get(key) ?? [];
		const entry: HxTreeIndexEntry<D> = {
			node,
			key,
			parentKey,
			childrenKeys: children.map((child) => getKey(child)),
			level,
			hasChildren: children.length > 0,
			lazy: ownChildren == null && leaf?.(node) !== true && !loadedChildren.has(key)
		};
		entries.set(key, entry);
		children.forEach((child) => visit(child, key, level + 1));
	};

	nodes.forEach((node) => {
		rootKeys.push(getKey(node));
		visit(node, (void 0), 1);
	});

	return {entries, rootKeys, orderedKeys};
};

/** Flatten the visible nodes of a tree: expanded nodes reveal their children. */
export const flattenVisibleItems = <D extends HxTreeNode>(
	index: HxTreeIndex<D>,
	expandedKeys: ReadonlySet<HxTreeKey>
): HxTreeVisibleItem<D>[] => {
	const items: HxTreeVisibleItem<D>[] = [];

	const walk = (keys: readonly HxTreeKey[]): void => {
		const setSize = keys.length;
		keys.forEach((key, position) => {
			const entry = index.entries.get(key);
			if (entry == null) {
				return;
			}
			items.push({entry, posInSet: position + 1, setSize});
			if (expandedKeys.has(key) && entry.childrenKeys.length > 0) {
				walk(entry.childrenKeys);
			}
		});
	};

	walk(index.rootKeys);
	return items;
};

/**
 * Derive the checkable nodes and checked/intermediate states of a tree from
 * checked data and the checkable option. Without strictCheck a node is
 * checkable when checked is defined, the checkable predicate enables it, or a
 * child is checkable, and its checked state is derived from its checkable
 * children.
 */
export const computeTreeCheckState = <D extends HxTreeNode>(
	index: HxTreeIndex<D>,
	options: HxTreeCheckOptions<D>
): HxTreeCheckState => {
	const checkableKeys = new Set<HxTreeKey>();
	const statuses = new Map<HxTreeKey, HxTreeCheckStatus>();

	const visit = (key: HxTreeKey): { checkable: boolean, status: HxTreeCheckStatus } => {
		const entry = index.entries.get(key);
		if (entry == null) {
			return {checkable: false, status: 'unchecked'};
		}
		const node = entry.node;
		const children = entry.childrenKeys.map(visit);
		const explicit = typeof options.checkable === 'function' ? options.checkable(node) : (void 0);
		let checkable: boolean;
		if (explicit === false) {
			checkable = false;
		} else {
			checkable = explicit === true
				|| options.checkable === true
				|| node.checked !== (void 0)
				|| (!options.strictCheck && children.some((child) => child.checkable));
		}

		let status: HxTreeCheckStatus = 'unchecked';
		if (checkable) {
			checkableKeys.add(key);
			if (options.strictCheck) {
				status = node.checked === true ? 'checked' : 'unchecked';
			} else if (node.checked === true) {
				status = 'checked';
			} else {
				const checkableChildren = children.filter((child) => child.checkable);
				if (checkableChildren.length === 0) {
					status = 'unchecked';
				} else if (checkableChildren.every((child) => child.status === 'checked')) {
					status = 'checked';
				} else if (checkableChildren.some((child) => child.status !== 'unchecked')) {
					status = 'intermediate';
				} else {
					status = 'unchecked';
				}
			}
		}
		statuses.set(key, status);
		return {checkable, status};
	};

	index.rootKeys.forEach(visit);

	const checkedKeys: HxTreeKey[] = [];
	const halfCheckedKeys: HxTreeKey[] = [];
	index.orderedKeys.forEach((key) => {
		const status = statuses.get(key) ?? 'unchecked';
		if (status === 'checked') {
			checkedKeys.push(key);
		} else if (status === 'intermediate') {
			halfCheckedKeys.push(key);
		}
	});

	return {checkableKeys, statuses, checkedKeys, halfCheckedKeys};
};

/** Collect a node and all of its descendants in depth-first pre-order. */
export const collectSubtreeKeys = <D extends HxTreeNode>(index: HxTreeIndex<D>, key: HxTreeKey): HxTreeKey[] => {
	const result: HxTreeKey[] = [];
	const visit = (currentKey: HxTreeKey): void => {
		const entry = index.entries.get(currentKey);
		if (entry == null) {
			return;
		}
		result.push(currentKey);
		entry.childrenKeys.forEach(visit);
	};
	visit(key);
	return result;
};

/**
 * Write a checked state back to the checked data field. In cascade mode the
 * whole checkable subtree is updated and ancestor checked flags are
 * reconciled; in strict mode only the node itself changes.
 */
export const toggleTreeCheckNodes = <D extends HxTreeNode>(
	index: HxTreeIndex<D>,
	options: HxTreeCheckOptions<D>,
	key: HxTreeKey,
	checked: boolean
): void => {
	const entry = index.entries.get(key);
	if (entry == null) {
		return;
	}
	if (options.strictCheck) {
		entry.node.checked = checked;
		return;
	}

	const current = computeTreeCheckState(index, options);
	const subtreeKeys = collectSubtreeKeys(index, key);
	subtreeKeys.forEach((subtreeKey) => {
		const subtreeEntry = index.entries.get(subtreeKey);
		if (subtreeEntry != null && (current.checkableKeys.has(subtreeKey) || subtreeKey === key)) {
			subtreeEntry.node.checked = checked;
		}
	});

	const ancestorKeys: HxTreeKey[] = [];
	let parentKey = entry.parentKey;
	while (parentKey != null) {
		const parent = index.entries.get(parentKey);
		if (parent == null) {
			break;
		}
		ancestorKeys.push(parentKey);
		parentKey = parent.parentKey;
	}
	ancestorKeys.forEach((ancestorKey) => {
		const ancestor = index.entries.get(ancestorKey);
		if (ancestor != null) {
			ancestor.node.checked = (void 0);
		}
	});
	const nextState = computeTreeCheckState(index, options);
	ancestorKeys.forEach((ancestorKey) => {
		const ancestor = index.entries.get(ancestorKey);
		if (ancestor != null) {
			ancestor.node.checked = nextState.statuses.get(ancestorKey) === 'checked';
		}
	});
};

/** Default filter: case-insensitive substring match on string render content. */
export const defaultTreeFilter = <D extends HxTreeNode>(
	node: D,
	keyword: string,
	render: HxTreeRender<D>
): boolean => {
	const content = render(node);
	if (typeof content !== 'string') {
		return false;
	}
	return content.toLowerCase().includes(keyword.toLowerCase());
};

/**
 * Filter a resolved tree. A matched node is kept with its whole subtree;
 * ancestors of matched nodes are kept and marked for forced expansion.
 */
export const filterTreeNodes = <D extends HxTreeNode>(
	nodes: readonly D[],
	keyword: string,
	getKey: HxTreeKeyGetter<D>,
	filter: HxTreeFilter<D>
): HxTreeFilterResult<D> => {
	const matchedKeys = new Set<HxTreeKey>();
	const forcedExpandedKeys = new Set<HxTreeKey>();

	const visit = (node: D): D | undefined => {
		if (filter(node, keyword)) {
			matchedKeys.add(getKey(node));
			return node;
		}
		const children = childrenOf(node) ?? [];
		if (children.length === 0) {
			return (void 0);
		}
		const keptChildren: D[] = [];
		children.forEach((child) => {
			const keptChild = visit(child);
			if (keptChild != null) {
				keptChildren.push(keptChild);
			}
		});
		if (keptChildren.length === 0) {
			return (void 0);
		}
		forcedExpandedKeys.add(getKey(node));
		return {...node, children: keptChildren} as D;
	};

	const keptNodes: D[] = [];
	nodes.forEach((node) => {
		const keptNode = visit(node);
		if (keptNode != null) {
			keptNodes.push(keptNode);
		}
	});
	return {nodes: keptNodes, matchedKeys, forcedExpandedKeys};
};
