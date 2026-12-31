import {HxPageRuntime} from '@hxbl/page';
import type {HxTreeNode} from '../components/tree';
import {renderTree} from './render';
import type {TreeFactory, TreeNode, TreeOptions} from './types';
import {validateTree} from './validate';

/** Create a tree page node. */
export const tree: TreeFactory = <D extends HxTreeNode = HxTreeNode>(options: TreeOptions<D>): TreeNode<D> => {
	return HxPageRuntime.buildContentNode<TreeNode<D>>('$hx-tree', options);
};

HxPageRuntime.register('$hx-tree', renderTree, validateTree);
