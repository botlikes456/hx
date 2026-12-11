import type {ButtonNode, ComponentNode, FlexNode, GridNode} from './components';

/** Cross-axis alignment shared by every layout node. */
export type Align = 'start' | 'center' | 'end' | 'stretch';

/**
 * A page is a plain data tree. Each component directory owns its own node
 * type; this module collects them into the content union.
 */
export type PredefinedPageContentNode = FlexNode | GridNode | ButtonNode | ComponentNode;

export type NodeType = PredefinedPageContentNode['type'];

export interface NodeFieldSpec {
	readonly name: string;
	readonly required: boolean;
	readonly type: string;
	readonly values?: readonly string[];
	readonly description: string;
}

export interface NodeSpec {
	readonly type: string;
	readonly description: string;
	readonly fields: readonly NodeFieldSpec[];
}
