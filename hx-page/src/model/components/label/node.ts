import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderLabel} from './render';
import type {LabelFactory, LabelNode, LabelOptions} from './types';
import {validateLabel} from './validate';

/** Create a label; the text may be omitted when it is bound to the model. */
export const label: LabelFactory = (first?: PageContentOrReactNode | LabelOptions, options: LabelOptions = {}): LabelNode => {
	const [text, props] = HxPageRuntime.isNodeOptions<LabelOptions>(first) ? [(void 0), first] : [first, options];
	return HxPageRuntime.buildContentNode<LabelNode>('$hx-label', props, text == null ? (void 0) : {text});
};

HxPageRuntime.register('$hx-label', renderLabel, validateLabel);
