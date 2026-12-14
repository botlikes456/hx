import type {HxDirection, HxExtFlexProps} from '@hxbl/components';
import type {PageContainerNode, PageContentNode} from '../../../runtime';

/** Flex options; direction is decided by the flex constructor. */
export type FlexOptions = Omit<HxExtFlexProps<object>, 'direction'>;

/** Flex container used for nested layout groups. */
export type FlexNode = FlexOptions & PageContainerNode & {
	readonly type: '$hx-flex';
	readonly direction: HxDirection;
};

/** Creates a flex node for one direction. */
export type FlexFactory = (children: readonly PageContentNode[], options?: FlexOptions) => FlexNode;

export interface FlexConstructors {
	readonly horizontal: FlexFactory;
	readonly vertical: FlexFactory;
}
