import {HxPageRuntime, type PageContentOrReactNode} from '../../../runtime';
import {renderBadge} from './render';
import type {BadgeFactory, BadgeNode, BadgeOptions} from './types';
import {validateBadge} from './validate';

/** Create a badge; the text may be omitted when bound to the model. */
export const badge: BadgeFactory = (first?: PageContentOrReactNode | BadgeOptions, options: BadgeOptions = {}): BadgeNode => {
	const [text, props] = HxPageRuntime.isNodeOptions<BadgeOptions>(first) ? [(void 0), first] : [first, options];
	return HxPageRuntime.buildContentNode<BadgeNode>('$hx-badge', props, text == null ? (void 0) : {text});
};

HxPageRuntime.register('$hx-badge', renderBadge, validateBadge);
