import type {HxDirection} from '@hxbl/components';
import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderFlex} from './render';
import type {FlexConstructors, FlexFactory, FlexNode, FlexOptions} from './types';
import {validateFlex} from './validate';

const createFlex = (direction?: HxDirection): FlexFactory => {
	return (first: FlexOptions | readonly PageContentOrReactNode[], $children?: readonly PageContentOrReactNode[]): FlexNode => {
		const factoryFields = direction == null ? (void 0) : {direction};
		if (HxPageRuntime.isChildrenNodes(first)) {
			return HxPageRuntime.buildContentNode<FlexNode>('$hx-flex', {}, factoryFields, first);
		}
		return HxPageRuntime.buildContentNode<FlexNode>('$hx-flex', first, factoryFields, $children ?? []);
	};
};

/** Create a nested flex group; `flex.horizontal` and `flex.vertical` fix the direction. */
export const flex: FlexConstructors = Object.assign(createFlex(), {
	horizontal: createFlex('dir-x'),
	vertical: createFlex('dir-y')
});

HxPageRuntime.register('$hx-flex', renderFlex, validateFlex);
