import type {ButtonNode, ComponentNode, FlexNode, GridNode} from './components';

/**
 * A page is a plain data tree. Each component directory owns its own node
 * type; this module collects them into the content union.
 */
export type PredefinedPageContentNode = FlexNode | GridNode | ButtonNode | ComponentNode;

export type NodeType = PredefinedPageContentNode['type'];
