import {HxPageRuntime} from '../../../runtime';
import {renderMSelect} from './render';
import type {MSelectFactory, MSelectNode, MSelectOptions} from './types';
import {validateMSelect} from './validate';

/** Create a multi-select control bound to the reactive model. */
export const mSelect: MSelectFactory = (options: MSelectOptions): MSelectNode => {
	return HxPageRuntime.buildContentNode<MSelectNode>('$hx-m-select', options);
};

HxPageRuntime.register('$hx-m-select', renderMSelect, validateMSelect);
