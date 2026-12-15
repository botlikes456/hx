import type {HxGridColumns} from '@hxbl/components';
import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderGrid} from './render';
import type {GridConstructors, GridFactory, GridNode, GridOptions} from './types';
import {validateGrid} from './validate';

const isChildren = (value: GridOptions | readonly PageContentNode[]): value is readonly PageContentNode[] => {
	return Array.isArray(value);
};

const createGrid = (columns?: HxGridColumns): GridFactory => {
	const build = (options: GridOptions, children: readonly PageContentNode[]): GridNode => {
		const {attrs, style, events, ...props} = options;
		return {
			$nodeType: '$hx-grid',
			...(columns == null ? {} : {columns}),
			...props,
			...(attrs ? {attrs} : {}),
			...(style ? {style} : {}),
			...(events ? {events} : {}),
			...(children.length === 0 ? {} : {children})
		};
	};
	return (first: GridOptions | readonly PageContentNode[], second?: readonly PageContentNode[]): GridNode => {
		if (isChildren(first)) {
			return build({}, first);
		}
		return build(first, second ?? []);
	};
};

/** Create a grid group; `grid.c12`, `grid.c15` and `grid.c16` also fix the column count. */
export const grid: GridConstructors = Object.assign(createGrid(), {
	c12: createGrid(12),
	c15: createGrid(15),
	c16: createGrid(16)
});

HxPageRuntime.register('$hx-grid', renderGrid, validateGrid);
