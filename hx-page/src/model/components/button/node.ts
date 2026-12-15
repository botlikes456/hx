import {HxPageRuntime, type PageContentNode} from '../../../runtime';
import {renderButton} from './render';
import type {ButtonFactory, ButtonNode, ButtonOptions} from './types';
import {validateButton} from './validate';

/** Create a button. */
export const button: ButtonFactory = (text: PageContentNode | string, options: ButtonOptions = {}): ButtonNode => {
	const {attrs, style, events, ...props} = options;
	return {
		$nodeType: '$hx-button',
		text,
		...props,
		...(attrs ? {attrs} : {}),
		...(style ? {style} : {}),
		...(events ? {events} : {})
	};
};

HxPageRuntime.register('$hx-button', renderButton, validateButton);
