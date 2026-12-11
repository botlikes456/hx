import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderGrid} from './render.ts';
import type {GridNode, GridOptions} from './types';
import {validateGrid} from './validate.ts';

/** Create a grid container. */
export const grid = (children: readonly PageContentNode[], options: GridOptions = {}): GridNode => {
	return {
		...options,
		type: '$hx-grid',
		children
	};
};

HxPageRuntime.register('$hx-grid', renderGrid, validateGrid);
