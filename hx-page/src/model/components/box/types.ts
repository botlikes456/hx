import type {HxExtBoxProps, OmittedBoxHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {PageContainerNode, PageContentNodeStdProps, PageContentOrReactNode} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Box component props; the tooltip is lifted to the page `$tooltip` group. */
export type BoxProps = StripDataAttrs<Omit<HxExtBoxProps<object>, 'tooltip'>>;

/** Everything accepted by a box constructor; children stay outside it. */
export interface BoxOptions
	extends BoxProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedBoxHTMLProps> {
}

/** Box container used for grouping content with shared styling and model propagation. */
export interface BoxNode extends BoxOptions, PageContainerNode {
	readonly $nodeType: '$hx-box';
}

/** Creates a box node; parent options come first, children last. */
export interface BoxFactory {
	(): BoxNode;
	(options: BoxOptions): BoxNode;
	(options: BoxOptions, $children: readonly PageContentOrReactNode[]): BoxNode;
	($children: readonly PageContentOrReactNode[]): BoxNode;
}
