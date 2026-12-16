import {HxPageRuntime} from '../../../runtime';
import {renderOptionsLabel} from './render';
import type {OptionsLabelFactory, OptionsLabelNode, OptionsLabelOptions} from './types';
import {validateOptionsLabel} from './validate';

/** Create an options label reading the display text from select options. */
export const optionsLabel: OptionsLabelFactory = (options: OptionsLabelOptions): OptionsLabelNode => {
	return HxPageRuntime.buildContentNode<OptionsLabelNode>('$hx-options-label', options);
};

HxPageRuntime.register('$hx-options-label', renderOptionsLabel, validateOptionsLabel);
