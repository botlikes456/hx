// @ts-expect-error import React
import React, {type ReactNode, useContext, useState} from 'react';
import {type HxContext, HxHierarchyProvider} from '@hxbl/components';
import {AbstractHxReactContext, createHxReactContext, type HxReactContext} from '@hxbl/components';
import type {HxTreeKey} from './types';

/**
 * Event bus context for the tree component. Child components request actions
 * (expand, check, search) and the tree controller reacts to them, so the
 * header, rows and checkbox stay decoupled from the tree state.
 */
export interface HxTreeContext extends HxReactContext {
	/** Request to expand or collapse a node. */
	toggleExpand(key: HxTreeKey): void;
	onToggleExpand(listener: (key: HxTreeKey) => void): void;
	offToggleExpand(listener: (key: HxTreeKey) => void): void;

	/** Request to expand all loaded branch nodes. */
	expandAll(): void;
	onExpandAll(listener: () => void): void;
	offExpandAll(listener: () => void): void;

	/** Request to collapse all nodes. */
	collapseAll(): void;
	onCollapseAll(listener: () => void): void;
	offCollapseAll(listener: () => void): void;

	/** Notify that a node row was clicked. */
	nodeClick(key: HxTreeKey): void;
	onNodeClick(listener: (key: HxTreeKey) => void): void;
	offNodeClick(listener: (key: HxTreeKey) => void): void;

	/** Notify that a node row received focus. */
	nodeFocus(key: HxTreeKey): void;
	onNodeFocus(listener: (key: HxTreeKey) => void): void;
	offNodeFocus(listener: (key: HxTreeKey) => void): void;

	/** Notify a navigation or activation key pressed on a node row. */
	nodeKeyDown(key: HxTreeKey, eventKey: string): void;
	onNodeKeyDown(listener: (key: HxTreeKey, eventKey: string) => void): void;
	offNodeKeyDown(listener: (key: HxTreeKey, eventKey: string) => void): void;

	/** Request to update the checked state of a node. */
	check(key: HxTreeKey, checked: boolean): void;
	onCheck(listener: (key: HxTreeKey, checked: boolean) => void): void;
	offCheck(listener: (key: HxTreeKey, checked: boolean) => void): void;

	/** Request to change the search keyword. */
	searchValueChange(value: string): void;
	onSearchValueChange(listener: (value: string) => void): void;
	offSearchValueChange(listener: (value: string) => void): void;
}

const Context = createHxReactContext<HxTreeContext>('HxTreeContext');

class HxTreeContextImpl extends AbstractHxReactContext implements HxTreeContext {
	/** @inheritdoc */
	toggleExpand(key: HxTreeKey): void {
		this.emit('toggle-expand', key);
	}

	/** @inheritdoc */
	onToggleExpand(listener: (key: HxTreeKey) => void): void {
		this.on('toggle-expand', listener);
	}

	/** @inheritdoc */
	offToggleExpand(listener: (key: HxTreeKey) => void): void {
		this.off('toggle-expand', listener);
	}

	/** @inheritdoc */
	expandAll(): void {
		this.emit('expand-all');
	}

	/** @inheritdoc */
	onExpandAll(listener: () => void): void {
		this.on('expand-all', listener);
	}

	/** @inheritdoc */
	offExpandAll(listener: () => void): void {
		this.off('expand-all', listener);
	}

	/** @inheritdoc */
	collapseAll(): void {
		this.emit('collapse-all');
	}

	/** @inheritdoc */
	onCollapseAll(listener: () => void): void {
		this.on('collapse-all', listener);
	}

	/** @inheritdoc */
	offCollapseAll(listener: () => void): void {
		this.off('collapse-all', listener);
	}

	/** @inheritdoc */
	nodeClick(key: HxTreeKey): void {
		this.emit('node-click', key);
	}

	/** @inheritdoc */
	onNodeClick(listener: (key: HxTreeKey) => void): void {
		this.on('node-click', listener);
	}

	/** @inheritdoc */
	offNodeClick(listener: (key: HxTreeKey) => void): void {
		this.off('node-click', listener);
	}

	/** @inheritdoc */
	nodeFocus(key: HxTreeKey): void {
		this.emit('node-focus', key);
	}

	/** @inheritdoc */
	onNodeFocus(listener: (key: HxTreeKey) => void): void {
		this.on('node-focus', listener);
	}

	/** @inheritdoc */
	offNodeFocus(listener: (key: HxTreeKey) => void): void {
		this.off('node-focus', listener);
	}

	/** @inheritdoc */
	nodeKeyDown(key: HxTreeKey, eventKey: string): void {
		this.emit('node-key-down', key, eventKey);
	}

	/** @inheritdoc */
	onNodeKeyDown(listener: (key: HxTreeKey, eventKey: string) => void): void {
		this.on('node-key-down', listener);
	}

	/** @inheritdoc */
	offNodeKeyDown(listener: (key: HxTreeKey, eventKey: string) => void): void {
		this.off('node-key-down', listener);
	}

	/** @inheritdoc */
	check(key: HxTreeKey, checked: boolean): void {
		this.emit('check', key, checked);
	}

	/** @inheritdoc */
	onCheck(listener: (key: HxTreeKey, checked: boolean) => void): void {
		this.on('check', listener);
	}

	/** @inheritdoc */
	offCheck(listener: (key: HxTreeKey, checked: boolean) => void): void {
		this.off('check', listener);
	}

	/** @inheritdoc */
	searchValueChange(value: string): void {
		this.emit('search-value-change', value);
	}

	/** @inheritdoc */
	onSearchValueChange(listener: (value: string) => void): void {
		this.on('search-value-change', listener);
	}

	/** @inheritdoc */
	offSearchValueChange(listener: (value: string) => void): void {
		this.off('search-value-change', listener);
	}
}

/** Provides the tree event bus to the tree header, rows and checkbox components. */
export const HxTreeProvider = (props: { children: ReactNode }) => {
	const {children} = props;
	const [treeContext] = useState<HxTreeContext>(() => new HxTreeContextImpl());

	return <Context.Provider value={treeContext}>
		<HxHierarchyProvider context={treeContext} contextDisplayName="HxTreeContext">
			{children}
		</HxHierarchyProvider>
	</Context.Provider>;
};

/** Returns the tree event bus context; must be used inside HxTreeProvider. */
// eslint-disable-next-line react-refresh/only-export-components
export const useHxTree = () => useContext(Context);

// eslint-disable-next-line react-refresh/only-export-components
export const findClosestHxTree = (context: HxContext): HxTreeContext | undefined => {
	// noinspection CssInvalidHtmlTagReference
	return context.hierarchy?.closest<HxTreeContext>('HxTreeContext') ?? (void 0);
};
