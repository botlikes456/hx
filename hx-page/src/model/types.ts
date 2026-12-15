import type {ButtonNode, ComponentNode, FlexNode, GridNode, InputNode, LabelNode} from './components';

/**
 * A page is a plain data tree. Each component directory owns its own node
 * type; this module collects them into the content union.
 */
export type PredefinedPageContentNode = FlexNode | GridNode | ButtonNode | LabelNode | InputNode | ComponentNode;

export type NodeType = PredefinedPageContentNode['$nodeType'];
