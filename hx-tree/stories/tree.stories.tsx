import type {Meta, StoryObj} from '@storybook/react-vite';
import {HxBadge} from '@hxbl/components';
import {ERO} from '@hxbl/data';
import {label, type PageContentOrReactNode} from '@hxbl/page';
// @ts-expect-error import React
import React, {useState} from 'react';
import {HxTree, type HxTreeNode} from '../src';
import {renderTree, tree} from '../src/page';

interface OrgNode extends HxTreeNode {
	id: string;
	name: string;
	children?: OrgNode[];
	disabled?: boolean;
	leaf?: boolean;
	open?: boolean;
	checked?: boolean;
}

interface MultilineNode extends OrgNode {
	children?: MultilineNode[];
	description?: string;
	badge?: string;
}

const getKey = (node: OrgNode): string => {
	return node.id;
};

const renderName = (node: OrgNode): string => {
	return node.name;
};

const baseProps = {
	getKey,
	leaf: (node: OrgNode): boolean => node.leaf === true,
	expanded: (node: OrgNode): boolean => node.open === true,
	disabled: (node: OrgNode): boolean => node.disabled === true
};

const createModel = <D extends OrgNode>(nodes: readonly D[]) => {
	return ERO.reactive({nodes: [...nodes]});
};

const createNodes = (): OrgNode[] => [
	{
		id: 'root-1',
		name: 'Engineering',
		children: [
			{id: 'a', name: 'Frontend'},
			{
				id: 'b',
				name: 'Backend',
				children: [
					{id: 'b-1', name: 'API'},
					{id: 'b-2', name: 'Database'}
				]
			}
		]
	},
	{
		id: 'root-2',
		name: 'Operations',
		children: [{id: 'c', name: 'Warehouse'}]
	},
	{id: 'root-3', name: 'Archived', disabled: true, leaf: true}
];

const createOpenNodes = (): OrgNode[] => {
	const nodes = createNodes();
	nodes[0].open = true;
	nodes[0].children![1].open = true;
	return nodes;
};

const createWideNodes = (): OrgNode[] => Array.from({length: 24}, (_, index) => {
	const id = `node-${index + 1}`;
	const name = `Organizational Unit ${index + 1} — Long Department Name That Exceeds The Viewport Width`;
	if (index % 4 !== 0) {
		return {id, name};
	}
	return {
		id,
		name,
		children: [
			{id: `${id}-1`, name: `Organizational Unit ${index + 1} / Child A`},
			{id: `${id}-2`, name: `Organizational Unit ${index + 1} / Child B`}
		]
	};
});

const createMultilineNodes = (): MultilineNode[] => [
	{
		id: 'eng',
		name: 'Engineering',
		description: '12 members · 3 teams · Europe / Asia',
		open: true,
		children: [
			{
				id: 'fe',
				name: 'Frontend',
				badge: 'new'
			}
		]
	},
	{
		id: 'ops',
		name: 'Operations',
		description: 'Warehouse, logistics and regional support'
	}
];

const createDisabledNodes = (): OrgNode[] => [
	{
		id: 'root-1',
		name: 'Engineering',
		disabled: true,
		children: [{id: 'a', name: 'Frontend'}]
	},
	{
		id: 'root-2',
		name: 'Operations',
		open: true,
		children: [{id: 'c', name: 'Warehouse'}]
	},
	{id: 'root-3', name: 'Archived', disabled: true, leaf: true}
];

const meta: Meta<typeof HxTree> = {
	title: 'Components/Tree/Tree',
	component: HxTree,
	tags: ['autodocs'],
	parameters: {
		layout: 'padded'
	},
	argTypes: {
		border: {control: 'boolean'},
		checkable: {control: 'boolean'},
		strictCheck: {control: 'boolean'},
		searchable: {control: 'boolean'},
		scrollHeight: {control: 'number'}
	}
};

export default meta;
type Story = StoryObj<typeof HxTree>;

export const Default: Story = {
	render: (args) => {
		const model = createModel(createNodes());
		return <div style={{width: 280}}>
			<HxTree {...baseProps}
			        render={renderName}
			        $model={model}
			        $field="nodes"
			        border={args.border}
			        checkable={args.checkable}
			        strictCheck={args.strictCheck}
			        searchable={args.searchable}
			        scrollHeight={args.scrollHeight}/>
		</div>;
	}
};

export const Checkable: Story = {
	render: () => {
		const nodes = createOpenNodes();
		nodes[0].children![1].children![0].checked = true;
		const model = createModel(nodes);
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes" checkable/>
		</div>;
	}
};

export const StrictCheck: Story = {
	render: () => {
		const nodes = createOpenNodes();
		nodes[0].children![0].checked = true;
		const model = createModel(nodes);
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes" checkable strictCheck/>
		</div>;
	}
};

export const Searchable: Story = {
	render: () => {
		const model = createModel(createNodes());
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes" searchable searchPlaceholderKey="Search nodes"/>
		</div>;
	}
};

export const Toolbar: Story = {
	render: () => {
		const model = createModel(createNodes());
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes" searchable toolbar={['expand-collapse-all']} searchPlaceholderKey="Search nodes"/>
		</div>;
	}
};

export const NodeClick: Story = {
	render: () => {
		const [clicked, setClicked] = useState('none');
		const model = createModel(createNodes());
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes"
			        onNodeClick={(_model, data) => {
				        setClicked(String(data.key));
			        }}/>
			<div style={{marginTop: 8}}>Clicked: {clicked}</div>
		</div>;
	}
};

export const Scrollable: Story = {
	render: () => {
		const model = createModel(createWideNodes());
		return <div style={{width: 240}}>
			<HxTree {...baseProps}
			        render={(node: OrgNode) => <span style={{whiteSpace: 'nowrap'}}>{node.name}</span>}
			        $model={model}
			        $field="nodes"
			        scrollHeight={220}/>
		</div>;
	}
};

export const Multiline: Story = {
	render: () => {
		const model = createModel(createMultilineNodes());
		return <div style={{width: 280}}>
			<HxTree {...baseProps}
			        render={(node: MultilineNode) => {
				        if (node.description == null) {
					        return <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>
						        {node.name}
						        {node.badge == null ? (void 0) : <HxBadge text={node.badge} color="primary"/>}
					        </span>;
				        }
				        return <div>
					        <div>{node.name}</div>
					        <div style={{color: 'var(--hx-text-color-assistant)'}}>{node.description}</div>
				        </div>;
			        }}
			        $model={model}
			        $field="nodes"/>
		</div>;
	}
};

export const LazyLoading: Story = {
	render: () => {
		const lazyNodes: OrgNode[] = [
			{id: 'org', name: 'Organization'},
			{id: 'region', name: 'Regions'}
		];
		const model = createModel(lazyNodes);
		const loadData = (node: OrgNode): Promise<OrgNode[]> => {
			return new Promise((resolve) => {
				window.setTimeout(() => {
					resolve([
						{id: `${node.id}-1`, name: 'Loaded child 1'},
						{id: `${node.id}-2`, name: 'Loaded child 2'}
					]);
				}, 500);
			});
		};
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes" loadData={loadData}/>
		</div>;
	}
};

export const ModelBound: Story = {
	render: () => {
		const model = ERO.reactive({
			nodes: [
				{
					id: 'a',
					name: 'Model Root',
					open: true,
					children: [{id: 'a-1', name: 'Model Child'}]
				}
			] as OrgNode[]
		});
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes" checkable/>
		</div>;
	}
};

export const DisabledNodes: Story = {
	render: () => {
		const model = createModel(createDisabledNodes());
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes"/>
		</div>;
	}
};

export const Empty: Story = {
	render: () => {
		const model = createModel<OrgNode>([]);
		return <div style={{width: 280}}>
			<HxTree {...baseProps} render={renderName} $model={model} $field="nodes"/>
		</div>;
	}
};

interface PageStoryNode extends HxTreeNode {
	id: string;
	name: PageContentOrReactNode;
	children?: PageStoryNode[];
	open?: boolean;
}

export const PageDsl: Story = {
	render: () => {
		const model = ERO.reactive({
			nodes: [
				{
					id: 'root-1',
					name: label('Page Root'),
					open: true,
					children: [{id: 'a', name: label('Page Child')}]
				},
				{id: 'root-2', name: 'Plain Title'}
			] as PageStoryNode[]
		});
		return <div style={{width: 280}}>
			{renderTree(tree<PageStoryNode>({
				$model: model,
				$field: 'nodes',
				getKey: (node) => node.id,
				render: (node) => node.name,
				expanded: (node) => node.open === true,
				checkable: true,
				searchable: true,
				toolbar: ['expand-collapse-all']
			}))}
		</div>;
	}
};
