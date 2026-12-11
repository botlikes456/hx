import type {HxDirection} from '@hxbl/components';
import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderFlex} from './render.ts';
import type {FlexConstructors, FlexFactory, FlexNode, FlexOptions} from './types';
import {validateFlex} from './validate.ts';

const createFlex = (direction: HxDirection): FlexFactory => {
	return (children: readonly PageContentNode[], options: FlexOptions = {}): FlexNode => ({
		...options,
		type: '$hx-flex',
		direction,
		children
	});
};

/** Create a nested flex group. */
export const flex: FlexConstructors = {
	horizontal: createFlex('dir-x'),
	vertical: createFlex('dir-y')
};

HxPageRuntime.register('$hx-flex', renderFlex, validateFlex);
