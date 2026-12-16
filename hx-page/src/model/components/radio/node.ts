import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderRadio} from './render';
import type {RadioFactory, RadioNode, RadioOptions} from './types';
import {validateRadio} from './validate';

/** Create a radio; the text may be supplied as the first argument. */
export const radio: RadioFactory = (
	first?: PageContentOrReactNode | RadioOptions,
	options?: RadioOptions
): RadioNode => {
	const [text, props] = HxPageRuntime.isNodeOptions<RadioOptions>(first)
		? [(void 0), first]
		: [first, options ?? ({} as RadioOptions)];
	return HxPageRuntime.buildContentNode<RadioNode>('$hx-radio', props, text == null ? (void 0) : {text});
};

HxPageRuntime.register('$hx-radio', renderRadio, validateRadio);
