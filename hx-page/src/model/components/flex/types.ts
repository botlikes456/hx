import type {HxDirection, HxGap} from '@hxbl/components';
import type {PageContainerNode, PageContentNode} from '../../../runtime';
import type {Align} from '../../types';

export interface FlexOptions {
	readonly gapX?: HxGap;
	readonly gapY?: HxGap;
	readonly align?: Align;
	readonly wrap?: boolean;
}

/** Flex container used for nested layout groups. */
export interface FlexNode extends FlexOptions, PageContainerNode {
	readonly type: '$hx-flex';
	readonly direction: HxDirection;
}

/** Creates a flex node for one direction. */
export type FlexFactory = (children: readonly PageContentNode[], options?: FlexOptions) => FlexNode;

export interface FlexConstructors {
	readonly horizontal: FlexFactory;
	readonly vertical: FlexFactory;
}
