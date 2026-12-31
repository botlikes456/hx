import {ERO, reactive} from '@hxbl/data';
import {act, fireEvent, screen, waitFor} from '@testing-library/react';
import {createRef} from 'react';
import {describe, expect, it, vi} from 'vitest';
import {HxTree} from '../src';
import type {HxTreeNode} from '../src';
import {queryTreeNode, renderWithProvider} from './test-utils';

interface TestNode extends HxTreeNode {
	id: string;
	name: string;
	children?: TestNode[];
	disabled?: boolean;
	leaf?: boolean;
	open?: boolean;
	checkable?: boolean;
}

const getKey = (node: TestNode): string => {
	return node.id;
};

const renderNode = (node: TestNode): string => {
	return node.name;
};

const baseTreeProps = {
	getKey,
	render: renderNode,
	leaf: (node: TestNode): boolean => node.leaf === true,
	expanded: (node: TestNode): boolean => node.open === true,
	disabled: (node: TestNode): boolean => node.disabled === true
};

const createTreeData = (): TestNode[] => [
	{
		id: 'root-1',
		name: 'Root 1',
		children: [
			{id: 'a', name: 'Alpha'},
			{id: 'b', name: 'Beta', children: [{id: 'b-1', name: 'Beta Child'}]}
		]
	},
	{id: 'root-2', name: 'Root 2'},
	{id: 'root-3', name: 'Root 3', disabled: true, leaf: true}
];

const createExpandedTreeData = (): TestNode[] => {
	const nodes = createTreeData();
	nodes[0].open = true;
	nodes[0].children![1].open = true;
	return nodes;
};

const createModel = (nodes: TestNode[] = createTreeData()) => {
	return reactive<{nodes: TestNode[]}>({nodes});
};

const row = (container: HTMLElement, key: string): HTMLElement => {
	const element = queryTreeNode(container, key);
	if (element == null) {
		throw new Error(`Tree node[${key}] is not rendered.`);
	}
	return element;
};

const checkboxOf = (container: HTMLElement, key: string): HTMLElement => {
	const checkbox = row(container, key).querySelector<HTMLElement>('[role="checkbox"]');
	if (checkbox == null) {
		throw new Error(`Tree node[${key}] has no checkbox.`);
	}
	return checkbox;
};

const checkboxState = (container: HTMLElement, key: string): string | null => {
	const wrapper = row(container, key).querySelector<HTMLElement>('[data-hx-triphase-checkbox]');
	return wrapper?.getAttribute('data-hx-triphase-checkbox-state') ?? null;
};

const switcherOf = (container: HTMLElement, key: string): HTMLElement => {
	const switcher = row(container, key).querySelector<HTMLElement>('[data-hx-tree-switcher]');
	if (switcher == null) {
		throw new Error(`Tree node[${key}] has no switcher.`);
	}
	return switcher;
};

const searchInputOf = (container: HTMLElement): HTMLInputElement => {
	const input = container.querySelector<HTMLInputElement>('[data-hx-tree-search-input]');
	if (input == null) {
		throw new Error('Tree has no search input.');
	}
	return input;
};

const visibleKeys = (container: HTMLElement): string[] => {
	return [...container.querySelectorAll<HTMLElement>('[data-hx-tree-node]')]
		.map((element) => element.getAttribute('data-hx-tree-node-key') ?? '');
};

const deferred = <T,>() => {
	let resolve!: (value: T) => void;
	let reject!: (error: unknown) => void;
	const promise = new Promise<T>((resolvePromise, rejectPromise) => {
		resolve = resolvePromise;
		reject = rejectPromise;
	});
	return {promise, resolve, reject};
};

describe('HxTree', () => {
	it('renders tree nodes with tree roles and state attributes', () => {
		const model = createModel();
		const {container} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		expect(screen.getByRole('tree')).toBeTruthy();
		expect(screen.getAllByRole('treeitem')).toHaveLength(3);
		expect(visibleKeys(container)).toEqual(['root-1', 'root-2', 'root-3']);
		expect(row(container, 'root-1').getAttribute('data-hx-tree-node-level')).toBe('1');
		expect(row(container, 'root-1').textContent).toContain('Root 1');
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-expanded')).toBe(false);
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-focus')).toBe(false);
		expect(row(container, 'root-1').getAttribute('tabindex')).toBe('0');
		expect(row(container, 'root-2').getAttribute('tabindex')).toBe('-1');
	});

	it('expands and collapses nodes as view state without writing it to data', () => {
		const model = createModel();
		const {container} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		fireEvent.click(switcherOf(container, 'root-1'));
		expect(visibleKeys(container)).toEqual(['root-1', 'a', 'b', 'root-2', 'root-3']);
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-expanded')).toBe(true);
		expect('expanded' in model.nodes[0]).toBe(false);

		fireEvent.click(switcherOf(container, 'root-1'));
		expect(visibleKeys(container)).toEqual(['root-1', 'root-2', 'root-3']);
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-expanded')).toBe(false);
	});

	it('reads initial expanded state from the expanded predicate', () => {
		const model = createModel(createExpandedTreeData());
		const {container} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		expect(visibleKeys(container)).toEqual(['root-1', 'a', 'b', 'b-1', 'root-2', 'root-3']);
	});

	it('does not expand nodes that are not expandable', () => {
		const model = createModel();
		const {container} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		fireEvent.click(switcherOf(container, 'root-2'));
		expect(visibleKeys(container)).toEqual(['root-1', 'root-2', 'root-3']);
	});

	it('fires onNodeClick with the data node and key', () => {
		const model = createModel();
		const onNodeClick = vi.fn();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" onNodeClick={onNodeClick}/>
		);
		fireEvent.click(row(container, 'root-1'));
		expect(onNodeClick).toHaveBeenCalledTimes(1);
		expect(onNodeClick.mock.calls[0][1]).toMatchObject({key: 'root-1', node: {id: 'root-1', name: 'Root 1'}});
		expect('selected' in model.nodes[0]).toBe(false);
	});

	it('does not check or click disabled nodes', () => {
		const model = createModel();
		const onCheck = vi.fn();
		const onNodeClick = vi.fn();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable onCheck={onCheck} onNodeClick={onNodeClick}/>
		);
		fireEvent.click(row(container, 'root-3'));
		fireEvent.click(checkboxOf(container, 'root-3'));
		expect(onCheck).not.toHaveBeenCalled();
		expect(onNodeClick).not.toHaveBeenCalled();
		expect(row(container, 'root-3').hasAttribute('data-hx-tree-node-disabled')).toBe(true);
	});

	it('keeps disabled nodes expandable for browsing', () => {
		const model = createModel([
			{id: 'parent', name: 'Parent', disabled: true, children: [{id: 'child', name: 'Child'}]}
		]);
		const {container} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		fireEvent.click(switcherOf(container, 'parent'));
		expect(queryTreeNode(container, 'child')).not.toBeNull();
		expect('expanded' in model.nodes[0]).toBe(false);

		fireEvent.click(switcherOf(container, 'parent'));
		expect(queryTreeNode(container, 'child')).toBeNull();
	});

	it('checks nodes with cascade and derives intermediate parents', () => {
		const model = createModel(createExpandedTreeData());
		const onCheck = vi.fn();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable onCheck={onCheck}/>
		);
		expect(checkboxState(container, 'root-1')).toBe('unchecked');

		fireEvent.click(checkboxOf(container, 'a'));
		expect(checkboxState(container, 'a')).toBe('checked');
		expect(checkboxState(container, 'root-1')).toBe('intermediate');
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-intermediate')).toBe(true);
		expect(model.nodes[0].checked).toBe(false);
		expect(model.nodes[0].children![0].checked).toBe(true);
		expect(onCheck.mock.calls[0][1]).toMatchObject({
			checked: true,
			checkedKeys: ['a'],
			halfCheckedKeys: ['root-1'],
			node: {id: 'a'}
		});

		fireEvent.click(checkboxOf(container, 'b'));
		expect(checkboxState(container, 'root-1')).toBe('checked');
		expect(checkboxState(container, 'b-1')).toBe('checked');
		expect(onCheck.mock.calls[1][1]).toMatchObject({
			checkedKeys: ['root-1', 'a', 'b', 'b-1'],
			halfCheckedKeys: []
		});
	});

	it('checks a whole subtree from a parent and unchecks it back', () => {
		const model = createModel(createExpandedTreeData());
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable/>
		);
		fireEvent.click(checkboxOf(container, 'root-1'));
		expect(checkboxState(container, 'root-1')).toBe('checked');
		expect(checkboxState(container, 'a')).toBe('checked');
		expect(checkboxState(container, 'b-1')).toBe('checked');

		fireEvent.click(checkboxOf(container, 'root-1'));
		expect(checkboxState(container, 'root-1')).toBe('unchecked');
		expect(checkboxState(container, 'a')).toBe('unchecked');
		expect(checkboxState(container, 'b')).toBe('unchecked');
		expect(model.nodes[0].checked).toBe(false);
	});

	it('toggles only the node itself in strictCheck mode', () => {
		const model = createModel(createExpandedTreeData());
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable strictCheck/>
		);
		fireEvent.click(checkboxOf(container, 'root-1'));
		expect(checkboxState(container, 'root-1')).toBe('checked');
		expect(checkboxState(container, 'a')).toBe('unchecked');
		expect(checkboxState(container, 'b')).toBe('unchecked');
	});

	it('derives checkable from checked data and the checkable predicate without tree checkable', () => {
		const model = createModel([
			{
				id: 'root',
				name: 'Root',
				open: true,
				children: [
					{id: 'a', name: 'Alpha', checked: true},
					{id: 'b', name: 'Beta', checkable: true},
					{id: 'c', name: 'Gamma'}
				]
			}
		]);
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable={(node) => node.checkable}/>
		);
		expect(row(container, 'root').querySelector('[role="checkbox"]')).not.toBeNull();
		expect(row(container, 'a').querySelector('[role="checkbox"]')).not.toBeNull();
		expect(row(container, 'b').querySelector('[role="checkbox"]')).not.toBeNull();
		expect(row(container, 'c').querySelector('[role="checkbox"]')).toBeNull();
		expect(checkboxState(container, 'root')).toBe('intermediate');
		expect(checkboxState(container, 'a')).toBe('checked');
	});

	it('does not make parents checkable from children in strictCheck mode', () => {
		const model = createModel([
			{
				id: 'root',
				name: 'Root',
				open: true,
				children: [{id: 'a', name: 'Alpha', checked: true}]
			}
		]);
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" strictCheck/>
		);
		expect(row(container, 'root').querySelector('[role="checkbox"]')).toBeNull();
		expect(row(container, 'a').querySelector('[role="checkbox"]')).not.toBeNull();
	});

	it('loads children lazily and marks the node as loading', async () => {
		const pending = deferred<readonly TestNode[]>();
		const loadData = vi.fn((node: TestNode): Promise<readonly TestNode[]> => {
			void node;
			return pending.promise;
		});
		const model = createModel();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" loadData={loadData}/>
		);
		expect(switcherOf(container, 'root-2').querySelector('svg')).not.toBeNull();
		expect(switcherOf(container, 'root-3').querySelector('svg')).toBeNull();

		fireEvent.click(switcherOf(container, 'root-2'));
		expect(loadData).toHaveBeenCalledTimes(1);
		expect(loadData.mock.calls[0][0]).toMatchObject({id: 'root-2'});
		expect(switcherOf(container, 'root-2').hasAttribute('data-hx-tree-switcher-loading')).toBe(true);

		await act(async () => {
			pending.resolve([{id: 'root-2-1', name: 'Loaded Child'}]);
			await pending.promise;
		});
		await waitFor(() => {
			expect(row(container, 'root-2-1')).not.toBeNull();
		});
		expect(switcherOf(container, 'root-2').hasAttribute('data-hx-tree-switcher-loading')).toBe(false);

		fireEvent.click(switcherOf(container, 'root-2'));
		fireEvent.click(switcherOf(container, 'root-2'));
		expect(loadData).toHaveBeenCalledTimes(1);
	});

	it('filters nodes with the built-in search input and expands matched ancestors', () => {
		const model = createModel();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" searchable/>
		);
		const input = searchInputOf(container);
		fireEvent.change(input, {target: {value: 'child'}});
		expect(visibleKeys(container)).toEqual(['root-1', 'b', 'b-1']);
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-expanded')).toBe(true);
		expect('expanded' in model.nodes[0]).toBe(false);

		fireEvent.change(input, {target: {value: 'nothing-matches'}});
		expect(container.querySelector('[data-hx-tree-empty]')).not.toBeNull();

		fireEvent.change(input, {target: {value: ''}});
		expect(visibleKeys(container)).toEqual(['root-1', 'root-2', 'root-3']);
	});

	it('supports a custom filter', () => {
		const filterTreeNode = vi.fn((node: TestNode, keyword: string) => node.id === keyword);
		const model = createModel();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" searchable filterTreeNode={filterTreeNode}/>
		);
		fireEvent.change(searchInputOf(container), {target: {value: 'root-2'}});
		expect(visibleKeys(container)).toEqual(['root-2']);
		expect(filterTreeNode).toHaveBeenCalled();
	});

	it('renders empty and custom render content', () => {
		const emptyModel = createModel([]);
		const {rerender} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={emptyModel} $field="nodes" noDataKey="Nothing here"/>
		);
		expect(screen.getByText('Nothing here')).toBeTruthy();

		const titleModel = createModel([{id: 'x', name: 'x'}]);
		rerender(
			<HxTree {...baseTreeProps} $model={titleModel} $field="nodes" render={() => <b>Custom Title</b>}/>
		);
		expect(screen.getByText('Custom Title').tagName).toBe('B');
	});

	it('navigates with the keyboard and checks with Space', () => {
		const model = createModel();
		const onNodeClick = vi.fn();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable onNodeClick={onNodeClick}/>
		);
		const first = row(container, 'root-1');
		act(() => {
			first.focus();
		});
		expect(document.activeElement).toBe(first);
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-focus')).toBe(true);

		fireEvent.keyDown(first, {key: 'ArrowDown'});
		expect(document.activeElement).toBe(row(container, 'root-2'));
		fireEvent.keyDown(row(container, 'root-2'), {key: 'ArrowUp'});
		expect(document.activeElement).toBe(first);

		fireEvent.keyDown(first, {key: 'ArrowRight'});
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-expanded')).toBe(true);
		fireEvent.keyDown(first, {key: 'ArrowRight'});
		expect(document.activeElement).toBe(row(container, 'a'));

		fireEvent.keyDown(row(container, 'a'), {key: 'ArrowLeft'});
		expect(document.activeElement).toBe(first);
		fireEvent.keyDown(first, {key: 'ArrowLeft'});
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-expanded')).toBe(false);

		fireEvent.keyDown(first, {key: 'End'});
		expect(document.activeElement).toBe(row(container, 'root-3'));
		fireEvent.keyDown(row(container, 'root-3'), {key: 'Home'});
		expect(document.activeElement).toBe(first);

		fireEvent.keyDown(first, {key: 'Enter'});
		expect(onNodeClick).toHaveBeenCalledTimes(1);

		fireEvent.keyDown(first, {key: ' '});
		expect(checkboxState(container, 'root-1')).toBe('checked');
		expect(model.nodes[0].checked).toBe(true);
	});

	it('clears the focused state when focus leaves the tree', () => {
		const model = createModel();
		const {container} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		const first = row(container, 'root-1');
		act(() => {
			first.focus();
		});
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-focus')).toBe(true);
		fireEvent.focusOut(first, {relatedTarget: document.body});
		expect(row(container, 'root-1').hasAttribute('data-hx-tree-node-focus')).toBe(false);
	});

	it('renders the header with search followed by expand/collapse all actions', () => {
		const model = createModel(createExpandedTreeData());
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" searchable toolbar={['expand-collapse-all']}/>
		);
		const header = container.querySelector('[data-hx-tree-header]')!;
		const headerChildren = [...header.children].map((element) => {
			return element.hasAttribute('data-hx-input-box') ? 'search' : element.getAttribute('title');
		});
		expect(headerChildren).toEqual(['search', 'Expand all', 'Collapse all']);

		fireEvent.click(screen.getByTitle('Collapse all'));
		expect(visibleKeys(container)).toEqual(['root-1', 'root-2', 'root-3']);
		fireEvent.click(screen.getByTitle('Expand all'));
		expect(visibleKeys(container)).toEqual(['root-1', 'a', 'b', 'b-1', 'root-2', 'root-3']);
	});

	it('scopes expand/collapse all to the focused branch node', () => {
		const nodes = createTreeData();
		nodes[0].open = true;
		nodes[1].children = [{id: 'c', name: 'Warehouse'}];
		const model = createModel(nodes);
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" toolbar={['expand-collapse-all']}/>
		);
		fireEvent.click(row(container, 'b'));
		fireEvent.click(screen.getByTitle('Expand all'));
		expect(visibleKeys(container)).toEqual(['root-1', 'a', 'b', 'b-1', 'root-2', 'root-3']);
		expect(queryTreeNode(container, 'c')).toBeNull();

		fireEvent.click(screen.getByTitle('Collapse all'));
		expect(visibleKeys(container)).toEqual(['root-1', 'a', 'b', 'root-2', 'root-3']);
		expect(model.nodes[0].open).toBe(true);

		fireEvent.focusOut(row(container, 'b'), {relatedTarget: document.body});
		fireEvent.click(screen.getByTitle('Expand all'));
		expect(visibleKeys(container)).toEqual(['root-1', 'a', 'b', 'b-1', 'root-2', 'c', 'root-3']);
	});

	it('reads tree data through the model and writes checked changes back', async () => {
		const model = createModel([
			{id: 'n1', name: 'Model Node', children: [{id: 'n1-1', name: 'Child'}]}
		]);
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" checkable/>
		);
		expect(visibleKeys(container)).toEqual(['n1']);
		expect(ERO.pathToRoot(model)).toBe('');

		fireEvent.click(switcherOf(container, 'n1'));
		expect(visibleKeys(container)).toEqual(['n1', 'n1-1']);
		expect('expanded' in model.nodes[0]).toBe(false);
		fireEvent.click(checkboxOf(container, 'n1-1'));
		expect(model.nodes[0].children![0].checked).toBe(true);

		await act(async () => {
			model.nodes = [{id: 'n2', name: 'Updated Node'}];
		});
		await waitFor(() => {
			expect(visibleKeys(container)).toEqual(['n2']);
		});
	});

	it('converts model data with fromModel and writes back with toModel', () => {
		interface RawNode {
			id: string;
			name: string;
			picked?: boolean;
			children?: RawNode[];
		}
		const convertFromRaw = (raw: RawNode): TestNode => ({
			id: raw.id,
			name: raw.name,
			checked: raw.picked,
			...(raw.children == null ? {} : {children: raw.children.map(convertFromRaw)})
		});
		const convertToRaw = (node: TestNode): RawNode => ({
			id: node.id,
			name: node.name,
			picked: node.checked,
			...(node.children == null ? {} : {children: node.children.map(convertToRaw)})
		});
		const model = reactive<{source: RawNode[]}>({
			source: [{id: '1', name: 'One', children: [{id: '1-1', name: 'One Child'}]}]
		});
		const fromModel = vi.fn((value: unknown) => (value as RawNode[]).map(convertFromRaw));
		const toModel = vi.fn((nodes: readonly TestNode[] | null | undefined) => (nodes ?? []).map(convertToRaw));
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="source" checkable fromModel={fromModel} toModel={toModel}/>
		);
		expect(visibleKeys(container)).toEqual(['1']);
		expect(fromModel).toHaveBeenCalled();

		fireEvent.click(switcherOf(container, '1'));
		expect(visibleKeys(container)).toEqual(['1', '1-1']);
		expect('expanded' in model.source[0]).toBe(false);

		fireEvent.click(checkboxOf(container, '1-1'));
		expect(model.source[0].children![0].picked).toBe(true);
		expect(toModel).toHaveBeenCalled();
		expect(checkboxState(container, '1-1')).toBe('checked');
	});

	it('forwards the ref and exposes common props to the DOM', () => {
		const ref = createRef<HTMLDivElement>();
		const model = createModel();
		const {container} = renderWithProvider(
			<HxTree {...baseTreeProps} ref={ref} $model={model} $field="nodes" paddingX="sm"/>
		);
		const root = container.querySelector<HTMLElement>('[data-hx-tree]');
		expect(root).not.toBeNull();
		expect(ref.current).toBe(root);
		expect(root?.getAttribute('data-hx-padding-x')).toBe('sm');
	});

	it('renders a border by default and allows disabling it', () => {
		const model = createModel();
		const {rerender} = renderWithProvider(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		expect(screen.getByRole('tree').hasAttribute('data-hx-border')).toBe(true);

		rerender(<HxTree {...baseTreeProps} $model={model} $field="nodes" border={false}/>);
		expect(screen.getByRole('tree').hasAttribute('data-hx-border')).toBe(false);
	});

	it('wraps rows in a scrollable viewport with optional scrollHeight', () => {
		const model = createModel();
		const {container, rerender} = renderWithProvider(
			<HxTree {...baseTreeProps} $model={model} $field="nodes" scrollHeight={200}/>
		);
		const viewport = container.querySelector<HTMLElement>('[data-hx-tree-viewport]');
		expect(viewport).not.toBeNull();
		expect(viewport?.style.maxHeight).toBe('200px');
		expect(viewport?.querySelector('[data-hx-tree-nodes] [data-hx-tree-node]')).not.toBeNull();

		rerender(<HxTree {...baseTreeProps} $model={model} $field="nodes"/>);
		expect(container.querySelector<HTMLElement>('[data-hx-tree-viewport]')?.style.maxHeight).toBe('');
	});
});
