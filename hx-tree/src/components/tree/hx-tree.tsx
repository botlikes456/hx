// @ts-expect-error import React
import React, {forwardRef, type ForwardedRef} from 'react';
import {HxTreeInner} from './hx-tree-inner';
import {HxTreeProvider} from './tree-provider';
import type {HxTreeNode, HxTreeProps, HxTreeType} from './types';

/**
 * Enterprise tree component: expand/collapse, checkboxes with cascade
 * intermediate state, lazy loading, search filtering, toolbar actions and
 * keyboard navigation. Tree data is pure data; rendering concerns are supplied
 * by the render props. Drag and drop sorting is intentionally not supported.
 */
export const HxTree = forwardRef(<T extends object = object, D extends HxTreeNode = HxTreeNode>(
	props: HxTreeProps<T, D>,
	ref: ForwardedRef<HTMLDivElement>
) => {
	return <HxTreeProvider>
		<HxTreeInner {...props} ref={ref}/>
	</HxTreeProvider>;
}) as unknown as HxTreeType;
// @ts-expect-error assign component name
HxTree.displayName = 'HxTree';
