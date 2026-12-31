import {ERO, reactive} from '@hxbl/data';
import {label, page, renderRoot, validatePage, type PageContentOrReactNode} from '@hxbl/page';
import {act, cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import type {HxTreeNode} from '../src';
import {tree} from '../src/page';

afterEach(cleanup);

interface TestNode extends HxTreeNode {
	id: string;
	name: string;
	children?: TestNode[];
	disabled?: boolean;
	leaf?: boolean;
	open?: boolean;
	checkable?: boolean;
}

interface ContentNode extends HxTreeNode {
	id: string;
	name: PageContentOrReactNode;
	children?: ContentNode[];
	open?: boolean;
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

const sampleNodes: TestNode[] = [
	{
		id: 'root-1',
		name: 'Root 1',
		open: true,
		children: [
			{id: 'a', name: 'Alpha'},
			{id: 'b', name: 'Beta'}
		]
	},
	{id: 'root-2', name: 'Root 2'}
];

const createNodesModel = (nodes: TestNode[] = sampleNodes) => {
	return reactive({nodes});
};

describe('$hx-tree page node', () => {
	it('creates a $hx-tree node', () => {
		const model = createNodesModel();
		const node = tree({...baseTreeProps, $model: model, $field: 'nodes', checkable: true});
		expect(node.$nodeType).toBe('$hx-tree');
		expect(node.$field).toBe('nodes');
		expect(node.checkable).toBe(true);
	});

	it('validates a valid tree page', () => {
		const model = createNodesModel();
		const result = validatePage(page.flex.vertical({$model: model}, [
			tree({
				...baseTreeProps,
				$field: 'nodes',
				checkable: true,
				strictCheck: false,
				searchable: true,
				toolbar: ['expand-collapse-all'],
				scrollHeight: 200,
				searchPlaceholderKey: '~HxTree.SearchPlaceholder',
				filterTreeNode: () => {
					return true;
				},
				fromModel: () => {
					return [];
				},
				toModel: () => {
					return [];
				},
				onNodeClick: () => {
					return;
				},
				onCheck: () => {
					return;
				},
				noDataKey: 'No data'
			})
		])).result();
		expect(result.errors).toEqual([]);
		expect(result.valid).toBe(true);
	});

	it('requires model binding', () => {
		const result = validatePage(tree({...baseTreeProps, $field: 'nodes'})).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message)).toContain('Property[$model] is required.');
	});

	it('requires getKey and render', () => {
		const result = validatePage(tree({
			$model: reactive({nodes: []}),
			$field: 'nodes'
		} as never)).result();
		expect(result.valid).toBe(false);
		const messages = result.errors.map((error) => error.message);
		expect(messages).toContain('Property[getKey] is required.');
		expect(messages).toContain('Property[render] is required.');
	});

	it('reports invalid tree props', () => {
		const result = validatePage(tree({
			$model: 'model' as never,
			$field: 2 as never,
			checkable: 'yes' as never,
			strictCheck: 'yes' as never,
			searchable: 1 as never,
			toolbar: 'yes' as never,
			scrollHeight: -1,
			searchPlaceholderKey: '',
			getKey: 'nope' as never,
			render: 1 as never,
			leaf: 2 as never,
			expanded: 3 as never,
			disabled: 4 as never,
			loadData: 'nope' as never,
			fromModel: 'nope' as never,
			toModel: 1 as never,
			onCheck: 1 as never,
			onNodeClick: 2 as never,
			$visible: 'visible' as never,
			$change: 'change' as never,
			$events: {click: () => {
				return;
			}} as never
		} as never)).result();
		expect(result.valid).toBe(false);
		const messages = result.errors.map((error) => error.message);
		expect(messages).toContain('Property[$model] must be an object.');
		expect(messages).toContain('Property[$field] must be a string.');
		expect(messages).toContain('Property[checkable] must be a boolean or a function.');
		expect(messages).toContain('Property[strictCheck] must be a boolean.');
		expect(messages).toContain('Property[searchable] must be a boolean.');
		expect(messages).toContain('Property[toolbar] must be an array of toolbar actions.');
		expect(messages).toContain('Property[scrollHeight] must be a non-negative number.');
		expect(messages).toContain('Property[searchPlaceholderKey] must be a non-empty string.');
		expect(messages).toContain('Property[getKey] must be a function.');
		expect(messages).toContain('Property[render] must be a function.');
		expect(messages).toContain('Property[leaf] must be a function.');
		expect(messages).toContain('Property[expanded] must be a function.');
		expect(messages).toContain('Property[disabled] must be a function.');
		expect(messages).toContain('Property[loadData] must be a function.');
		expect(messages).toContain('Property[fromModel] must be a function.');
		expect(messages).toContain('Property[toModel] must be a function.');
		expect(messages).toContain('Property[onCheck] must be a function.');
		expect(messages).toContain('Property[onNodeClick] must be a function.');
		expect(messages).toContain('Property[$events.click] must be an "onXxx" function.');
	});

	it('reports invalid toolbar actions', () => {
		const result = validatePage(tree({
			...baseTreeProps,
			$model: reactive({nodes: []}),
			$field: 'nodes',
			toolbar: ['expand-collapse-all', 'unknown' as never]
		})).result();
		expect(result.valid).toBe(false);
		expect(result.errors.map((error) => error.message))
			.toContain('Property[toolbar[1]] must be one of expand-collapse-all, none.');
	});

	it('validates nested page content of empty text', () => {
		const result = validatePage(tree({
			...baseTreeProps,
			$model: reactive({nodes: []}),
			$field: 'nodes',
			noDataKey: '' as never
		})).result();
		expect(result.valid).toBe(false);
		const messages = result.errors.map((error) => error.message);
		expect(messages.filter((message) => message.includes('non-empty string, a page node or a React element'))).toHaveLength(1);
	});

	it('renders tree nodes with page content and DOM groups', () => {
		const model = reactive({
			nodes: [
				{
					id: 'root-1',
					name: label('Root 1'),
					open: true,
					children: [{id: 'a', name: 'Alpha'}]
				},
				{id: 'root-2', name: 'Root 2'}
			] as ContentNode[]
		});
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			tree<ContentNode>({
				$field: 'nodes',
				getKey: (node) => node.id,
				render: (node) => node.name,
				expanded: (node) => node.open === true,
				$attrs: {'data-testid': 'page-tree'}
			})
		])));
		expect(screen.getByRole('tree')).toBeTruthy();
		expect(screen.getByText('Alpha')).toBeTruthy();
		expect(container.querySelector('[data-testid="page-tree"]')).not.toBeNull();
		expect(container.querySelector('[data-hx-tree-node-key="a"]')).not.toBeNull();
	});

	it('passes callbacks with the bound model and data', () => {
		const onCheck = vi.fn();
		const model = createNodesModel([{id: 'n1', name: 'Model Node'}]);
		render(renderRoot(page.flex.vertical({$model: model}, [
			tree({
				...baseTreeProps,
				$field: 'nodes',
				checkable: true,
				onCheck
			})
		])));
		expect(screen.getByText('Model Node')).toBeTruthy();
		fireEvent.click(screen.getByRole('checkbox'));
		expect(onCheck).toHaveBeenCalledTimes(1);
		const [calledModel, data, context] = onCheck.mock.calls[0];
		expect(calledModel).toBe(model);
		expect(data).toMatchObject({
			checked: true,
			checkedKeys: ['n1'],
			halfCheckedKeys: [],
			node: {id: 'n1'}
		});
		expect(context).toBeDefined();
	});

	it('renders model bound tree data and reacts to model changes', async () => {
		const model = createNodesModel([{id: 'n1', name: 'First'}]);
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			tree({...baseTreeProps, $field: 'nodes', checkable: true})
		])));
		expect(screen.getByText('First')).toBeTruthy();
		expect(ERO.pathOf(model)).toBe('');

		await act(async () => {
			model.nodes = [{id: 'n2', name: 'Second'}];
		});
		await waitFor(() => {
			expect(container.querySelector('[data-hx-tree-node-key="n2"]')).not.toBeNull();
		});
	});

	it('renders the empty text content', () => {
		const model = createNodesModel([]);
		render(renderRoot(page.flex.vertical({$model: model}, [
			tree({...baseTreeProps, $field: 'nodes', noDataKey: label('Nothing')})
		])));
		expect(screen.getByText('Nothing')).toBeTruthy();
	});

	it('renders toolbar actions and node click callbacks', () => {
		const onNodeClick = vi.fn();
		const model = createNodesModel();
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			tree({...baseTreeProps, $field: 'nodes', toolbar: ['expand-collapse-all'], scrollHeight: 180, onNodeClick})
		])));
		const viewport = container.querySelector<HTMLElement>('[data-hx-tree-viewport]');
		expect(viewport?.style.maxHeight).toBe('180px');

		fireEvent.click(screen.getByTitle('Collapse all'));
		expect(container.querySelector('[data-hx-tree-node-key="a"]')).toBeNull();
		fireEvent.click(screen.getByTitle('Expand all'));
		expect(container.querySelector('[data-hx-tree-node-key="a"]')).not.toBeNull();

		const firstRow = container.querySelector<HTMLElement>('[data-hx-tree-node-key="root-1"]')!;
		fireEvent.click(firstRow);
		expect(onNodeClick).toHaveBeenCalledTimes(1);
		expect(onNodeClick.mock.calls[0][1]).toMatchObject({key: 'root-1', node: {id: 'root-1'}});
	});

	it('maps page tree render props for leaf and disabled', () => {
		const loadData = vi.fn(async (): Promise<readonly TestNode[]> => []);
		const model = createNodesModel([
			{id: 'lazy', name: 'Lazy'},
			{id: 'leaf', name: 'Leaf', leaf: true, disabled: true}
		]);
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			tree({...baseTreeProps, $field: 'nodes', loadData})
		])));
		const lazyRow = container.querySelector<HTMLElement>('[data-hx-tree-node-key="lazy"]')!;
		const leafRow = container.querySelector<HTMLElement>('[data-hx-tree-node-key="leaf"]')!;
		expect(lazyRow.querySelector('[data-hx-tree-switcher] svg')).not.toBeNull();
		expect(leafRow.querySelector('[data-hx-tree-switcher] svg')).toBeNull();
		expect(leafRow.hasAttribute('data-hx-tree-node-disabled')).toBe(true);
	});

	it('maps page tree checkable predicate and checked data to checkboxes', () => {
		const model = createNodesModel([
			{id: 'a', name: 'Alpha', checked: false},
			{id: 'b', name: 'Beta', checkable: true},
			{id: 'c', name: 'Gamma'}
		]);
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			tree({...baseTreeProps, $field: 'nodes', checkable: (node) => node.checkable})
		])));
		const checkboxOf = (key: string): HTMLElement | null => {
			return container.querySelector<HTMLElement>(`[data-hx-tree-node-key="${key}"] [role="checkbox"]`);
		};
		expect(checkboxOf('a')).not.toBeNull();
		expect(checkboxOf('b')).not.toBeNull();
		expect(checkboxOf('c')).toBeNull();
	});

	it('supports custom tree render props', () => {
		const model = createNodesModel([
			{id: 'root', name: 'Root', children: [{id: 'child', name: 'Child'}]}
		]);
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			tree<TestNode>({
				$field: 'nodes',
				getKey: (node) => `key-${node.id}`,
				render: (node) => `node-${node.id}`,
				expanded: (node) => node.id === 'root'
			})
		])));
		expect(screen.getByText('node-root')).toBeTruthy();
		expect(screen.getByText('node-child')).toBeTruthy();
		expect(container.querySelector('[data-hx-tree-node-key="key-child"]')).not.toBeNull();
	});
});
