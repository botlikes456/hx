import type {HxGridColumns} from '@hxbl/components';
import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderGrid} from './render';
import type {GridConstructors, GridFactory, GridNode, GridOptions} from './types';
import {validateGrid} from './validate';

const createGrid = (columns?: HxGridColumns): GridFactory => {
	return (first: GridOptions | readonly PageContentOrReactNode[], $children?: readonly PageContentOrReactNode[]): GridNode => {
		const factoryFields = columns == null ? (void 0) : {columns};
		if (HxPageRuntime.isChildrenNodes(first)) {
			return HxPageRuntime.buildContentNode<GridNode>('$hx-grid', {}, factoryFields, first);
		}
		return HxPageRuntime.buildContentNode<GridNode>('$hx-grid', first, factoryFields, $children ?? []);
	};
};

/** Create a grid group; `grid.c12`, `grid.c15` and `grid.c16` also fix the column count. */
export const grid: GridConstructors = Object.assign(createGrid(), {
	c12: createGrid(12),
	c15: createGrid(15),
	c16: createGrid(16)
});

HxPageRuntime.register('$hx-grid', renderGrid, validateGrid);
