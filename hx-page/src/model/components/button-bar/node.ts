import {HxPageRuntime} from '../../../runtime';
import {renderButtonBar} from './render';
import type {ButtonBarFactory, ButtonBarNode, ButtonBarOptions} from './types';
import {validateButtonBar} from './validate';

const createButtonBar = (compact: boolean) => {
	return (options: ButtonBarOptions = {}): ButtonBarNode => {
		return HxPageRuntime.buildContentNode<ButtonBarNode>('$hx-button-bar', options, compact ? {compact: true} : (void 0));
	};
};

/** Create a button bar; `buttonBar.compact` renders the compact variant. */
export const buttonBar: ButtonBarFactory = Object.assign(createButtonBar(false), {
	compact: createButtonBar(true)
});

HxPageRuntime.register('$hx-button-bar', renderButtonBar, validateButtonBar);
