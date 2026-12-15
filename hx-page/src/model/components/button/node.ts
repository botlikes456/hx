import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderButton} from './render';
import type {ButtonFactory, ButtonNode, ButtonOptions} from './types';
import {validateButton} from './validate';

/** Create a button. */
export const button: ButtonFactory = (text: PageContentOrReactNode, options: ButtonOptions = {}): ButtonNode => {
	return HxPageRuntime.buildContentNode<ButtonNode>('$hx-button', options, {text});
};

HxPageRuntime.register('$hx-button', renderButton, validateButton);
