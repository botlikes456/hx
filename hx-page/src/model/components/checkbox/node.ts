import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderCheckbox} from './render';
import type {CheckboxFactory, CheckboxNode, CheckboxOptions} from './types';
import {validateCheckbox} from './validate';

/** Create a checkbox; the text may be supplied as the first argument. */
export const checkbox: CheckboxFactory = (
	first?: PageContentOrReactNode | CheckboxOptions,
	options?: CheckboxOptions
): CheckboxNode => {
	const [text, props] = HxPageRuntime.isNodeOptions<CheckboxOptions>(first)
		? [(void 0), first]
		: [first, options ?? ({} as CheckboxOptions)];
	return HxPageRuntime.buildContentNode<CheckboxNode>('$hx-checkbox', props, text == null ? (void 0) : {text});
};

HxPageRuntime.register('$hx-checkbox', renderCheckbox, validateCheckbox);
