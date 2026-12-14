import type {HTMLAttributes} from 'react';
import type {HxDirection, HxExtFlexProps, OmittedFlexHTMLProps} from '@hxbl/components';
import type {
	PageContainerNode,
	PageContentNode,
	PageContentNodeStdProps
} from '../../../runtime';

/** Component props, without the `data-*` values that belong to `attrs`. */
type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K]: T[K];
};

/** Flex component props; direction is decided by the flex constructor. */
export type FlexProps = StripDataAttrs<Omit<HxExtFlexProps<object>, 'direction' | 'tooltip'>>;

/** Everything accepted by a flex constructor; children stay outside it. */
export interface FlexOptions
	extends FlexProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedFlexHTMLProps> {
}

/** Flex container used for nested layout groups. Group boundaries stay in the node. */
export interface FlexNode extends FlexOptions, PageContainerNode {
	readonly type: '$hx-flex';
	/** Set by flex.horizontal / flex.vertical; the base flex constructor leaves it to HxFlex. */
	readonly direction?: HxDirection;
}

/**
 * Creates a flex node for one direction. Parent options come first, children
 * last; either part may be omitted.
 */
export interface FlexFactory {
	(options: FlexOptions): FlexNode;
	(options: FlexOptions, children: readonly PageContentNode[]): FlexNode;
	(children: readonly PageContentNode[]): FlexNode;
}

/** Callable flex constructor with direction variants. */
export interface FlexConstructors extends FlexFactory {
	readonly horizontal: FlexFactory;
	readonly vertical: FlexFactory;
}
