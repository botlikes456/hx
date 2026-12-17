import {HxPageRuntime, type PageContentOrReactNode} from '../../runtime';
import {
	flex,
	type FlexConstructors,
	type FlexFactory,
	type FlexNode,
	type FlexOptions,
	grid,
	type GridConstructors,
	type GridFactory,
	type GridNode,
	type GridOptions
} from '../components';

const markFlexPage = (node: FlexNode): FlexNode => ({
	...node,
	$attrs: {...HxPageRuntime.resolveAttrs(node.$attrs), 'data-hx-page': ''}
});

const markGridPage = (node: GridNode): GridNode => ({
	...node,
	$attrs: {...HxPageRuntime.resolveAttrs(node.$attrs), 'data-hx-page': ''}
});

const pageFlexFactory = (factory: FlexFactory): FlexFactory => {
	return (first: FlexOptions | readonly PageContentOrReactNode[], second?: readonly PageContentOrReactNode[]): FlexNode => {
		const call = factory as unknown as (
			value: FlexOptions | readonly PageContentOrReactNode[],
			$children?: readonly PageContentOrReactNode[]
		) => FlexNode;
		return markFlexPage(call(first, second));
	};
};

const pageGridFactory = (factory: GridFactory): GridFactory => {
	return (first: GridOptions | readonly PageContentOrReactNode[], second?: readonly PageContentOrReactNode[]): GridNode => {
		const call = factory as unknown as (
			value: GridOptions | readonly PageContentOrReactNode[],
			$children?: readonly PageContentOrReactNode[]
		) => GridNode;
		return markGridPage(call(first, second));
	};
};

/**
 * Page entry point. Choose the root layout: flex or grid.
 *
 * The root itself is a plain `$hx-flex` or `$hx-grid` node, marked with
 * `data-hx-page` in its `$attrs`. `page` does not introduce a separate node type.
 */
export const page: {
	readonly flex: FlexConstructors;
	readonly grid: GridConstructors;
} = {
	flex: Object.assign(pageFlexFactory(flex), {
		horizontal: pageFlexFactory(flex.horizontal),
		vertical: pageFlexFactory(flex.vertical)
	}),
	grid: Object.assign(pageGridFactory(grid), {
		c12: pageGridFactory(grid.c12),
		c15: pageGridFactory(grid.c15),
		c16: pageGridFactory(grid.c16)
	})
};
