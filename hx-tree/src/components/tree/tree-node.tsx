// @ts-expect-error import React
import React, {
	type CSSProperties,
	type KeyboardEvent,
	type MouseEvent,
	type ReactElement,
	type ReactNode
} from 'react';
import {ChevronRight, Update} from '@hxbl/components';
import {
	TREE_CHECKBOX_CHECKED,
	TREE_CHECKBOX_INTERMEDIATE,
	TREE_CHECKBOX_UNCHECKED
} from './tree-checkbox-values';
import {HxTreeNodeCheckbox} from './tree-node-checkbox';
import {useHxTree} from './tree-provider';
import type {HxTreeIndexEntry} from './tree-utils';
import type {HxTreeNode} from './types';

export interface HxTreeNodeRowProps<D extends HxTreeNode = HxTreeNode> {
	readonly entry: HxTreeIndexEntry<D>;
	readonly content: ReactNode;
	readonly expandable: boolean;
	readonly expanded: boolean;
	readonly checkable: boolean;
	readonly checked: boolean;
	readonly intermediate: boolean;
	readonly disabled: boolean;
	readonly loading: boolean;
	readonly focused: boolean;
	readonly tabbable: boolean;
}

/** One tree row; user interactions are sent to the controller through the tree event bus. */
export const HxTreeNodeRow = <D extends HxTreeNode = HxTreeNode>(props: HxTreeNodeRowProps<D>): ReactElement => {
	const {
		entry, content, expandable, expanded, checkable,
		checked, intermediate, disabled, loading, focused, tabbable
	} = props;
	const treeContext = useHxTree();
	const key = entry.key;
	const nodeStyle = {'--hx-tree-node-level': entry.level} as CSSProperties;

	const onNodeClick = (ev: MouseEvent<HTMLDivElement>): void => {
		if ((ev.target as Element | null)?.closest?.('[data-hx-triphase-checkbox]') != null) {
			return;
		}
		ev.currentTarget.focus();
		treeContext.nodeClick(key);
	};
	const onSwitcherClick = (ev: MouseEvent<HTMLSpanElement>): void => {
		ev.stopPropagation();
		treeContext.toggleExpand(key);
	};
	const onKeyDown = (ev: KeyboardEvent<HTMLDivElement>): void => {
		if (ev.target !== ev.currentTarget && (ev.key === ' ' || ev.key === 'Enter')) {
			return;
		}
		switch (ev.key) {
			case 'ArrowDown':
			case 'ArrowUp':
			case 'ArrowRight':
			case 'ArrowLeft':
			case 'Home':
			case 'End':
			case 'Enter':
			case ' ': {
				ev.preventDefault();
				treeContext.nodeKeyDown(key, ev.key);
				break;
			}
			default: {
				break;
			}
		}
	};
	const onFocus = (): void => {
		treeContext.nodeFocus(key);
	};
	const checkboxValue = intermediate
		? TREE_CHECKBOX_INTERMEDIATE
		: (checked ? TREE_CHECKBOX_CHECKED : TREE_CHECKBOX_UNCHECKED);

	return <div data-hx-tree-node=""
	            data-hx-tree-node-key={String(key)}
	            data-hx-tree-node-level={entry.level}
	            data-hx-tree-node-expanded={expandable && expanded ? '' : (void 0)}
	            data-hx-tree-node-checked={checked ? '' : (void 0)}
	            data-hx-tree-node-intermediate={intermediate ? '' : (void 0)}
	            data-hx-tree-node-disabled={disabled ? '' : (void 0)}
	            data-hx-tree-node-focus={focused ? '' : (void 0)}
	            role="treeitem"
	            tabIndex={tabbable ? 0 : -1}
	            style={nodeStyle}
	            onClick={onNodeClick}
	            onKeyDown={onKeyDown}
	            onFocus={onFocus}>
		<span data-hx-tree-switcher=""
		      data-hx-tree-switcher-expanded={expandable && expanded ? '' : (void 0)}
		      data-hx-tree-switcher-loading={loading ? '' : (void 0)}
		      onClick={onSwitcherClick}>
			{loading
				? <Update data-hx-svg-icon-animation="spin"/>
				: expandable
					? <ChevronRight data-hx-tree-switcher-icon=""/>
					: (void 0)}
		</span>
		{checkable
			? <HxTreeNodeCheckbox nodeKey={key} checked={checkboxValue} disabled={disabled}/>
			: (void 0)}
		<span data-hx-tree-node-content="">{content}</span>
	</div>;
};
