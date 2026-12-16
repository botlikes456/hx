import {HxPageRuntime} from '../../../runtime';
import {renderTextarea} from './render';
import type {TextareaFactory, TextareaNode, TextareaOptions} from './types';
import {validateTextarea} from './validate';

/** Create a textarea bound to the reactive model. */
export const textarea: TextareaFactory = (options: TextareaOptions): TextareaNode => {
	return HxPageRuntime.buildContentNode<TextareaNode>('$hx-textarea', options);
};

HxPageRuntime.register('$hx-textarea', renderTextarea, validateTextarea);
