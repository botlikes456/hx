import type {ElementType} from 'react';
import type {PageContainerNode, PageContentOrReactNode} from '../../../runtime';

/** Advanced escape hatch for a standard React component or tag. */
export interface RcNode extends PageContainerNode {
	readonly $nodeType: 'rc';
	readonly component: ElementType;
	readonly props?: Readonly<Record<string, unknown>>;
}

/** Create a standard React component node. */
export type RcFactory = (
	component: ElementType,
	props?: Readonly<Record<string, unknown>>,
	$children?: readonly PageContentOrReactNode[]
) => RcNode;
