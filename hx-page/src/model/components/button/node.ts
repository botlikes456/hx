import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderButton} from './render';
import type {ButtonNode, ButtonOptions} from './types';
import {validateButton} from './validate';

/** Create a button. */
export const button = (text: PageContentNode | string, options: ButtonOptions = {}): ButtonNode => {
	const {attrs, style, events, ...props} = options;
	return {
		type: '$hx-button',
		text,
		...props,
		...(attrs ? {attrs} : {}),
		...(style ? {style} : {}),
		...(events ? {events} : {})
	};
};

HxPageRuntime.register('$hx-button', renderButton, validateButton);
