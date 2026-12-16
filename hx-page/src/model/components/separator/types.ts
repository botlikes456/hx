import type {HxExtSeparatorProps, OmittedSeparatorHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContentNode, PageContentNodeStdProps} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Separator component props; the tooltip is lifted to the page `$tooltip` group. */
export type SeparatorProps = StripDataAttrs<Omit<HxExtSeparatorProps<object>, 'tooltip'>>;

/** Everything accepted by a separator constructor. */
export interface SeparatorOptions
	extends SeparatorProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedSeparatorHTMLProps> {
}

/** Separator element. */
export interface SeparatorNode extends SeparatorOptions, PageContentNode {
	readonly $nodeType: '$hx-separator';
}

/** Creates a separator node. */
export interface SeparatorFactory {
	(options?: SeparatorOptions): SeparatorNode;
}
