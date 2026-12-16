import {HxPageRuntime} from '../../../runtime';
import {renderSelect} from './render';
import type {SelectFactory, SelectNode, SelectOptions} from './types';
import {validateSelect} from './validate';

/** Create a single-select control bound to the reactive model. */
export const select: SelectFactory = (options: SelectOptions): SelectNode => {
	return HxPageRuntime.buildContentNode<SelectNode>('$hx-select', options);
};

HxPageRuntime.register('$hx-select', renderSelect, validateSelect);
