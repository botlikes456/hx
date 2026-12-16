import {HxPageRuntime} from '../../../runtime';
import {renderMRadio} from './render';
import type {MRadioFactory, MRadioNode, MRadioOptions} from './types';
import {validateMRadio} from './validate';

/** Create a multi-option radio group. */
export const mRadio: MRadioFactory = (options: MRadioOptions): MRadioNode => {
	return HxPageRuntime.buildContentNode<MRadioNode>('$hx-m-radio', options);
};

HxPageRuntime.register('$hx-m-radio', renderMRadio, validateMRadio);
