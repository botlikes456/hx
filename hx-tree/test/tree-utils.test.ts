import {describe, expect, it} from 'vitest';
import {
	collectSubtreeKeys,
	computeTreeCheckState,
	createTreeIndex,
	defaultTreeFilter,
	filterTreeNodes,
	flattenVisibleItems,
	resolveTreeNodes,
	toggleTreeCheckNodes
} from '../src/components/tree/tree-utils';
import type {HxTreeKey, HxTreeNode} from '../src/components/tree/types';

interface TestNode extends HxTreeNode {
	id: string;
	name: string;
	children?: TestNode[];
	checkable?: boolean;
	leaf?: boolean;
}

const getKey = (node: TestNode): string => {
	return node.id;
};

const renderNode = (node: TestNode): string => {
	return node.name;
};

const checkableFromNode = (node: TestNode): boolean | undefined => {
	return node.checkable;
};

const createTree = (): TestNode[] => [
	{
		id: 'root-1',
		name: 'Root 1',
		children: [
			{id: 'a', name: 'Alpha'},
			{id: 'b', name: 'Beta', children: [{id: 'b-1', name: 'Beta Child'}]}
		]
	},
	{id: 'root-2', name: 'Root 2', leaf: true},
	{id: 'root-3', name: 'Root 3'}
];

const indexOptions = {getKey, leaf: (node: TestNode): boolean => node.leaf === true};

const buildIndex = (
	nodes: TestNode[] = createTree(),
	loaded: ReadonlyMap<HxTreeKey, readonly TestNode[]> = new Map()
) => {
	return createTreeIndex(nodes, indexOptions, loaded);
};

describe('createTreeIndex', () => {
	it('indexes keys, parents, levels and ordered keys', () => {
		const index = buildIndex();
		expect(index.rootKeys).toEqual(['root-1', 'root-2', 'root-3']);
		expect(index.orderedKeys).toEqual(['root-1', 'a', 'b', 'b-1', 'root-2', 'root-3']);
		expect(index.entries.get('a')).toMatchObject({parentKey: 'root-1', level: 2, hasChildren: false, lazy: true});
		expect(index.entries.get('b')).toMatchObject({parentKey: 'root-1', level: 2, hasChildren: true});
		expect(index.entries.get('b-1')).toMatchObject({parentKey: 'b', level: 3});
		expect(index.entries.get('root-2')).toMatchObject({lazy: false});
		expect(index.entries.get('root-3')).toMatchObject({lazy: true});
	});

	it('keeps the original node references', () => {
		const nodes = createTree();
		const index = createTreeIndex(nodes, indexOptions);
		expect(index.entries.get('root-1')?.node).toBe(nodes[0]);
	});

	it('resolves lazily loaded children through the loaded map', () => {
		const loaded = new Map([['root-3', [{id: 'root-3-1', name: 'Loaded'}]]]);
		const index = buildIndex(createTree(), loaded);
		expect(index.entries.get('root-3')).toMatchObject({hasChildren: true, lazy: false});
		expect(index.entries.get('root-3-1')).toMatchObject({parentKey: 'root-3', level: 2});
	});
});

describe('resolveTreeNodes', () => {
	it('replaces nodes without children with loaded children', () => {
		const loaded = new Map([['root-3', [{id: 'root-3-1', name: 'Loaded'}]]]);
		const resolved = resolveTreeNodes(createTree(), getKey, loaded);
		const node = resolved.find((item) => item.id === 'root-3');
		expect(node?.children?.map((child) => child.id)).toEqual(['root-3-1']);
	});

	it('keeps existing children over loaded children', () => {
		const loaded = new Map([['root-1', [{id: 'ignored', name: 'Ignored'}]]]);
		const resolved = resolveTreeNodes(createTree(), getKey, loaded);
		const node = resolved.find((item) => item.id === 'root-1');
		expect(node?.children?.map((child) => child.id)).toEqual(['a', 'b']);
	});
});

describe('flattenVisibleItems', () => {
	it('lists only top-level nodes when nothing is expanded', () => {
		const items = flattenVisibleItems(buildIndex(), new Set());
		expect(items.map((item) => item.entry.key)).toEqual(['root-1', 'root-2', 'root-3']);
	});

	it('includes children of expanded nodes in order', () => {
		const items = flattenVisibleItems(buildIndex(), new Set(['root-1', 'b']));
		expect(items.map((item) => item.entry.key)).toEqual(['root-1', 'a', 'b', 'b-1', 'root-2', 'root-3']);
	});
});

describe('computeTreeCheckState', () => {
	const options = {checkable: checkableFromNode, strictCheck: false};

	it('treats nodes with checked defined or checkable predicate true as checkable', () => {
		const nodes: TestNode[] = [
			{id: 'a', name: 'A', checked: true},
			{id: 'b', name: 'B', checkable: true},
			{id: 'c', name: 'C'}
		];
		const state = computeTreeCheckState(createTreeIndex(nodes, indexOptions), options);
		expect([...state.checkableKeys]).toEqual(['a', 'b']);
		expect(state.statuses.get('a')).toBe('checked');
		expect(state.statuses.get('b')).toBe('unchecked');
		expect(state.statuses.get('c')).toBe('unchecked');
	});

	it('makes a parent checkable from checked children when not strict', () => {
		const nodes: TestNode[] = [
			{
				id: 'root', name: 'Root', children: [
					{id: 'a', name: 'A', checked: true},
					{id: 'b', name: 'B', checkable: true}
				]
			}
		];
		const state = computeTreeCheckState(createTreeIndex(nodes, indexOptions), options);
		expect(state.checkableKeys.has('root')).toBe(true);
		expect(state.statuses.get('root')).toBe('intermediate');
		expect(state.checkedKeys).toEqual(['a']);
		expect(state.halfCheckedKeys).toEqual(['root']);
	});

	it('derives a fully checked parent when all checkable children are checked', () => {
		const nodes: TestNode[] = [
			{
				id: 'root', name: 'Root', children: [
					{id: 'a', name: 'A', checked: true},
					{id: 'b', name: 'B', checked: true}
				]
			}
		];
		const state = computeTreeCheckState(createTreeIndex(nodes, indexOptions), options);
		expect(state.statuses.get('root')).toBe('checked');
		expect(state.checkedKeys).toEqual(['root', 'a', 'b']);
	});

	it('does not make parents checkable from children in strict mode', () => {
		const nodes: TestNode[] = [
			{
				id: 'root', name: 'Root', children: [
					{id: 'a', name: 'A', checked: true}
				]
			}
		];
		const state = computeTreeCheckState(createTreeIndex(nodes, indexOptions), {checkable: false, strictCheck: true});
		expect(state.checkableKeys.has('root')).toBe(false);
		expect(state.statuses.get('a')).toBe('checked');
	});

	it('treats tree-level checkable as global', () => {
		const nodes: TestNode[] = [
			{id: 'a', name: 'A'},
			{id: 'b', name: 'B'}
		];
		const state = computeTreeCheckState(createTreeIndex(nodes, indexOptions), {checkable: true, strictCheck: false});
		expect([...state.checkableKeys]).toEqual(['a', 'b']);
	});

	it('treats checkable predicate false as an opt-out', () => {
		const nodes: TestNode[] = [
			{id: 'a', name: 'A'},
			{id: 'b', name: 'B', checkable: false}
		];
		const checkable = (node: TestNode): boolean => {
			return node.checkable !== false;
		};
		const state = computeTreeCheckState(createTreeIndex(nodes, indexOptions), {checkable, strictCheck: false});
		expect([...state.checkableKeys]).toEqual(['a']);
	});
});

describe('toggleTreeCheckNodes', () => {
	const options = {checkable: true, strictCheck: false};

	it('checks the whole checkable subtree and reconciles ancestors', () => {
		const nodes = createTree();
		const index = createTreeIndex(nodes, indexOptions);
		toggleTreeCheckNodes(index, options, 'root-1', true);
		const state = computeTreeCheckState(index, options);
		expect(state.checkedKeys).toEqual(['root-1', 'a', 'b', 'b-1']);
	});

	it('unchecks a leaf and turns the parent intermediate', () => {
		const nodes = createTree();
		const index = createTreeIndex(nodes, indexOptions);
		toggleTreeCheckNodes(index, options, 'root-1', true);
		toggleTreeCheckNodes(index, options, 'a', false);
		const state = computeTreeCheckState(index, options);
		expect(state.statuses.get('a')).toBe('unchecked');
		expect(state.statuses.get('root-1')).toBe('intermediate');
		expect(state.statuses.get('b')).toBe('checked');
	});

	it('only changes the node itself in strict mode', () => {
		const nodes = createTree();
		const index = createTreeIndex(nodes, indexOptions);
		toggleTreeCheckNodes(index, {checkable: true, strictCheck: true}, 'root-1', true);
		expect(nodes[0].checked).toBe(true);
		expect((nodes[0].children ?? []).every((child) => child.checked === (void 0))).toBe(true);
	});
});

describe('filterTreeNodes', () => {
	it('matches string render content case-insensitively by default', () => {
		const node: TestNode = {id: 'a', name: 'Alpha'};
		expect(defaultTreeFilter(node, 'ALP', renderNode)).toBe(true);
		expect(defaultTreeFilter(node, 'beta', renderNode)).toBe(false);
		expect(defaultTreeFilter(node, '1', () => {
			return 1;
		})).toBe(false);
	});

	it('keeps matched nodes and their ancestors, and forces ancestors expanded', () => {
		const resolved = resolveTreeNodes(createTree(), getKey);
		const result = filterTreeNodes(resolved, 'child', getKey, (node, keyword) => {
			return defaultTreeFilter(node, keyword, renderNode);
		});
		expect(result.nodes.map((node) => node.id)).toEqual(['root-1']);
		expect(result.nodes[0].children?.map((node) => node.id)).toEqual(['b']);
		expect(result.nodes[0].children?.[0].children?.map((node) => node.id)).toEqual(['b-1']);
		expect([...result.matchedKeys]).toEqual(['b-1']);
		expect([...result.forcedExpandedKeys].sort()).toEqual(['b', 'root-1']);
	});

	it('keeps the whole subtree of a matched node', () => {
		const resolved = resolveTreeNodes(createTree(), getKey);
		const result = filterTreeNodes(resolved, 'root 1', getKey, (node, keyword) => {
			return defaultTreeFilter(node, keyword, renderNode);
		});
		expect(result.nodes.map((node) => node.id)).toEqual(['root-1']);
		expect(result.nodes[0].children?.map((node) => node.id)).toEqual(['a', 'b']);
		expect([...result.matchedKeys]).toEqual(['root-1']);
	});

	it('supports a custom filter', () => {
		const resolved = resolveTreeNodes(createTree(), getKey);
		const result = filterTreeNodes(resolved, 'x', getKey, (node) => node.id === 'root-2');
		expect(result.nodes.map((node) => node.id)).toEqual(['root-2']);
	});
});

describe('collectSubtreeKeys', () => {
	it('returns the node itself and all descendants in pre-order', () => {
		const index = buildIndex();
		expect(collectSubtreeKeys(index, 'root-1')).toEqual(['root-1', 'a', 'b', 'b-1']);
		expect(collectSubtreeKeys(index, 'a')).toEqual(['a']);
		expect(collectSubtreeKeys(index, 'missing')).toEqual([]);
	});
});
