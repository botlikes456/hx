import type {HxGridColumns} from '@hxbl/components';
import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderGrid} from './render';
import type {GridConstructors, GridFactory, GridNode, GridOptions} from './types';
import {validateGrid} from './validate';

const createGrid = (columns?: HxGridColumns): GridFactory => {
	return (children: readonly PageContentNode[], options: GridOptions = {}): GridNode => ({
		...options,
		type: '$hx-grid',
		...(columns == null ? {} : {columns}),
		children
	});
};

/** Create a grid group; `grid.c12`, `grid.c15` and `grid.c16` also fix the column count. */
export const grid: GridConstructors = Object.assign(createGrid(), {
	c12: createGrid(12),
	c15: createGrid(15),
	c16: createGrid(16)
});

HxPageRuntime.register('$hx-grid', renderGrid, validateGrid);
