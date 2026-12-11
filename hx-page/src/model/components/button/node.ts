import {HxPageRuntime} from '../../../runtime';
import {renderButton} from './render.ts';
import type {ButtonNode, ButtonOptions} from './types';
import {validateButton} from './validate.ts';

/** Create a button. */
export const button = (text: string, options: ButtonOptions = {}): ButtonNode => {
	return {
		...options,
		type: '$hx-button',
		text
	};
};

HxPageRuntime.register('$hx-button', renderButton, validateButton);
