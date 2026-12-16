import {HxPageRuntime} from '../../../runtime';
import {renderMCheckbox} from './render';
import type {MCheckboxFactory, MCheckboxNode, MCheckboxOptions} from './types';
import {validateMCheckbox} from './validate';

/** Create a multi-option checkbox group. */
export const mCheckbox: MCheckboxFactory = (options: MCheckboxOptions): MCheckboxNode => {
	return HxPageRuntime.buildContentNode<MCheckboxNode>('$hx-m-checkbox', options);
};

HxPageRuntime.register('$hx-m-checkbox', renderMCheckbox, validateMCheckbox);
