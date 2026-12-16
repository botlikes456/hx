import type {HxExtBadgeProps, OmittedBadgeHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Badge component props; text is the constructor argument and tooltip is lifted to `$tooltip`. */
export type BadgeProps = StripDataAttrs<Omit<HxExtBadgeProps<object>, 'text' | 'tooltip'>>;

/** Everything accepted by a badge constructor. */
export interface BadgeOptions
	extends BadgeProps, PageContentNodeStdProps<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>, object, OmittedBadgeHTMLProps>, PageContentNodeWithLabelProps {
}

/** Badge element. */
export interface BadgeNode extends BadgeOptions, PageContentNode {
	readonly $nodeType: '$hx-badge';
	/** Badge text or a nested page node; omitted when bound to the model. */
	readonly text?: PageContentOrReactNode;
}

/** Creates a badge node; text may be omitted when bound to the model. */
export interface BadgeFactory {
	(first?: PageContentOrReactNode | BadgeOptions, options?: BadgeOptions): BadgeNode;
}

/** Runtime list of badge border-radius values. */
export const BADGE_BORDER_RADII: ReadonlySet<string> = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl', 'round']);
