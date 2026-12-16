import {HxPageRuntime} from '../../../runtime';
import {renderSeparator} from './render';
import type {SeparatorFactory, SeparatorNode, SeparatorOptions} from './types';
import {validateSeparator} from './validate';

/** Create a separator. */
export const separator: SeparatorFactory = (options: SeparatorOptions = {}): SeparatorNode => {
	return HxPageRuntime.buildContentNode<SeparatorNode>('$hx-separator', options);
};

HxPageRuntime.register('$hx-separator', renderSeparator, validateSeparator);
