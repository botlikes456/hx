import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderButton} from './render';
import type {ButtonNode, ButtonOptions} from './types';
import {validateButton} from './validate';

/** Create a button. */
export const button = (text: PageContentNode | string, options: ButtonOptions = {}): ButtonNode => {
	return {
		...options,
		type: '$hx-button',
		text
	};
};

HxPageRuntime.register('$hx-button', renderButton, validateButton);
